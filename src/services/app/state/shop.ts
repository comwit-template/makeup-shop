"use client";
import { useMemo, useSyncExternalStore } from "react";
import { useUser } from "@/services/app/state/user";
import { useCart } from "@/services/app/state/cart";
import {
  formatMoney,
  type CartView,
  type ProductView,
  type Shade,
  type SkuView,
} from "@/lib/commerce";
import { sampleShop } from "@/lib/shop-mode";

type Line = CartView["items"][number];
/** 견본 주문. 결제 없이 이 브라우저에만 남는다. */
export type SampleOrder = {
  id: string;
  orderedLabel: string;
  items: Pick<Line, "skuId" | "name" | "optionLabel" | "quantity" | "image">[];
  totalLabel: string;
};
type Saved = {
  likes: string[];
  bag: Line[];
  orders: SampleOrder[];
};

/** 이 브라우저에 남기는 값: 찜, 로그인 전 장바구니, 견본 주문. 견본과 실제 상점은 따로 둔다. */
const KEY = sampleShop ? "rosytone:sample:1" : "rosytone:shop:1";
const SHIPPING_FEE = 3000;
export const FREE_SHIPPING_FROM = 50000;
const initial: Saved = { likes: [], bag: [], orders: [] };

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(KEY, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(KEY, onChange);
  };
}
/** 저장을 막은 브라우저나 미리보기 창에서는 이 탭이 열려 있는 동안만 기억한다. */
let unsaved: string | null = null;
function raw() {
  try {
    return localStorage.getItem(KEY) ?? unsaved;
  } catch {
    return unsaved;
  }
}
function read(value: string | null): Saved {
  try {
    const data = value ? JSON.parse(value) : null;
    if (Array.isArray(data?.likes) && Array.isArray(data?.bag))
      return { ...initial, ...data };
  } catch {
    // 깨진 값은 빈 상태로 시작한다.
  }
  return initial;
}
function save(change: Partial<Saved>) {
  const next = JSON.stringify({ ...read(raw()), ...change });
  try {
    localStorage.setItem(KEY, next);
    unsaved = null;
  } catch {
    unsaved = next;
  }
  window.dispatchEvent(new Event(KEY));
}

export function useShop() {
  const value = useSyncExternalStore(subscribe, raw, () => null);
  const data = useMemo(() => read(value), [value]);
  return {
    ...data,
    toggle: (id: string) =>
      save({
        likes: data.likes.includes(id)
          ? data.likes.filter((liked) => liked !== id)
          : [id, ...data.likes],
      }),
  };
}

/** 로그인 전에는 이 브라우저, 로그인 뒤에는 서버 장바구니를 쓴다. */
export function useBag() {
  const { bag } = useShop();
  const member = useUser((s) => s.me.data);
  const { cart, actions, busy } = useCart((s) => ({
    cart: member ? s.cart.load(member.id) : s.cart,
    actions: s.actions,
    busy: s.isSaving,
  }));
  const items = member ? (cart.data?.items ?? []) : bag;
  const subtotal = items.reduce(
    (sum, line) => sum + line.quantity * line.unitPrice,
    0,
  );
  const shipping = member
    ? (cart.data?.shippingFee ?? 0)
    : subtotal > 0 && subtotal < FREE_SHIPPING_FROM
      ? SHIPPING_FEE
      : 0;
  async function change(line: Line, quantity: number) {
    if (member) return actions.setQuantity(line.skuId, quantity);
    const current = read(raw()).bag;
    const next = current.some((item) => item.skuId === line.skuId)
      ? current.map((item) =>
          item.skuId === line.skuId ? { ...line, quantity } : item,
        )
      : [...current, { ...line, quantity }];
    save({ bag: next.filter((item) => item.quantity > 0) });
    return true;
  }
  async function add(product: ProductView, sku: SkuView, quantity: number) {
    const total =
      quantity + (items.find((line) => line.skuId === sku.id)?.quantity ?? 0);
    if (total > Math.min(99, sku.available)) return false;
    return change(
      {
        skuId: sku.id,
        productId: product.id,
        image: shadePhoto(product, shadeOf(product, sku)) ?? null,
        name: product.name,
        quantity,
        unitPrice: sku.price,
        priceLabel: formatMoney(sku.price),
        available: sku.available,
        purchasable: true,
        optionLabel: sku.optionLabel,
      },
      total,
    );
  }
  function placeSampleOrder() {
    const order: SampleOrder = {
      id: String(Date.now()),
      orderedLabel: new Date().toLocaleDateString("ko-KR", {
        month: "long",
        day: "numeric",
      }),
      items: items.map(({ skuId, name, optionLabel, quantity, image }) => ({
        skuId,
        name,
        optionLabel,
        quantity,
        image,
      })),
      totalLabel: formatMoney(subtotal + shipping),
    };
    save({ bag: [], orders: [order, ...read(raw()).orders].slice(0, 10) });
    return order;
  }
  return {
    items,
    member,
    subtotal,
    shipping,
    total: subtotal + shipping,
    busy: busy || Boolean(member && cart.isLoading),
    error: member ? cart.error : null,
    change,
    add,
    placeSampleOrder,
    guest: bag,
    discardGuest: (skuId: string) =>
      save({ bag: read(raw()).bag.filter((line) => line.skuId !== skuId) }),
  };
}

/** SKU 의 호수. 관리자가 호수를 등록하지 않은 상품은 undefined. */
export const shadeOf = (product: ProductView, sku: SkuView) =>
  product.detail.shades.find((shade) =>
    sku.options.some((option) => option.value === shade.name),
  );
/** 호수를 바른 사진. 연결이 없으면 첫 사진. */
export const shadePhoto = (product: ProductView, shade: Shade | undefined) =>
  product.images.find((image) => image.url === shade?.image) ??
  product.images[0];
/** 호수로 바로 가는 상세 주소. */
export const shadeHref = (id: string, shade?: string) =>
  `/products/${id}${shade ? "?shade=" + encodeURIComponent(shade) : ""}`;
export const inStock = (product: ProductView) =>
  product.skus.some((sku) => sku.active && sku.available > 0);
