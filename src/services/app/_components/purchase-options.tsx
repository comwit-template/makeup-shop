"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import {
  formatMoney,
  type ProductView,
  type Shade,
  type SkuView,
} from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import { toast } from "@/lib/components/ui/toast";
import { shopText as t } from "@/lib/ui-text";
import { SaveButton } from "@/services/app/_components/product-card";
import { Stepper } from "@/services/app/_components/stepper";
import { ShadeName, Swatch } from "@/services/app/_components/swatch";
import { shadeOf, useBag } from "@/services/app/state/shop";

/** 호수를 여러 개 골라 한 번에 담는다. 상품 상세와 이벤트·매거진의 「담기」 창이 함께 쓴다. */
export function PurchaseOptions({
  product,
  shade,
  onShade,
  onAdded,
  onLeave,
}: {
  product: ProductView;
  shade: Shade | undefined;
  onShade(name: string): void;
  /** 담은 뒤에 부른다. 창을 닫을 때 쓴다. */
  onAdded?(): void;
  /** 뒤로가기로 닫히는 창 안에서만 넘긴다. 장바구니로 떠나기 전에 부른다. */
  onLeave?(): void;
}) {
  const router = useRouter();
  const { busy, add } = useBag();
  // 보고 있던 호수를 골라 둔 채로 시작한다.
  const [counts, setCounts] = useState<Record<string, number>>(() => {
    const [first] = product.skus;
    const start =
      product.skus.find((sku) => shade && shadeOf(product, sku) === shade) ??
      first;
    return start && buyable(start) ? { [start.id]: 1 } : {};
  });
  const chosen = product.skus.filter((sku) => counts[sku.id] > 0);
  const total = chosen.reduce(
    (sum, sku) => sum + sku.price * counts[sku.id],
    0,
  );
  const set = (sku: SkuView, count: number) =>
    setCounts({ ...counts, [sku.id]: count });

  async function submit(buy: boolean) {
    for (const sku of chosen)
      if (!(await add(product, sku, counts[sku.id]))) {
        toast.error("장바구니에 담긴 수량과 재고를 확인해 주세요.");
        return;
      }
    setCounts({});
    if (buy) {
      onLeave?.();
      // 구매 창이 쌓은 기록을 장바구니로 바꿔 뒤로가기가 보던 화면으로 돌아오게 한다.
      if (onLeave) router.replace("/cart");
      else router.push("/cart");
      return;
    }
    onAdded?.();
    toast.success("장바구니에 담았습니다", {
      action: { label: "장바구니 보기", onClick: () => router.push("/cart") },
    });
  }

  return (
    <div className="rt-options">
      <p className="mb-3 text-sm font-medium">
        {product.detail.shades.length ? "담을 호수" : "담을 옵션"}
        {product.skus.length > 1 && " (여러 개 선택 가능)"}
      </p>
      <div className="rt-shade-list" role="group" aria-label="호수 선택">
        {product.skus.map((sku) => {
          const item = shadeOf(product, sku);
          const picked = counts[sku.id] > 0;
          return (
            <Button
              key={sku.id}
              variant="plain"
              size="none"
              disabled={busy || !buyable(sku)}
              aria-pressed={picked}
              data-shown={(item && item === shade) || undefined}
              onClick={() => {
                if (item) onShade(item.name);
                set(sku, picked ? 0 : 1);
              }}
            >
              {item && <Swatch shade={item} />}
              <span>
                <ShadeName name={item?.name ?? sku.optionLabel} />
              </span>
              {!buyable(sku) && <small>{t.soldOut}</small>}
            </Button>
          );
        })}
      </div>
      {chosen.length > 0 && (
        <ul className="rt-chosen">
          {chosen.map((sku) => (
            <li key={sku.id}>
              <span>
                <ShadeName
                  name={shadeOf(product, sku)?.name ?? sku.optionLabel}
                />
              </span>
              <Stepper
                count={counts[sku.id]}
                max={sku.available}
                onChange={(count) => set(sku, count)}
              />
              <b>{formatMoney(sku.price * counts[sku.id])}</b>
              <Button
                variant="plain"
                size="none"
                aria-label="빼기"
                onClick={() => set(sku, 0)}
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <p className="rt-total">
        총 상품금액 <strong>{formatMoney(total)}</strong>
      </p>
      <div className="rt-purchase">
        <SaveButton id={product.id} name={product.name} />
        <Button
          variant="plain"
          size="none"
          className="rt-outline"
          disabled={busy || !chosen.length}
          onClick={() => void submit(false)}
        >
          {t.add}
        </Button>
        <Button
          variant="plain"
          size="none"
          className="rt-primary"
          disabled={busy || !chosen.length}
          onClick={() => void submit(true)}
        >
          {t.buy}
        </Button>
      </div>
    </div>
  );
}

const buyable = (sku: SkuView) => sku.active && sku.available > 0;
