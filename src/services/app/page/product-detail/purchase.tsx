"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import {
  formatMoney,
  type ProductView,
  type Shade,
  type SkuView,
} from "@/lib/commerce";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import { toast } from "@/lib/components/ui/toast";
import { shopText as t } from "@/lib/ui-text";
import { useBackClose } from "@/lib/use-back-close";
import { SaveButton } from "@/services/app/_components/product-card";
import { Stepper } from "@/services/app/_components/stepper";
import { ShadeName, Swatch } from "@/services/app/_components/swatch";
import { inStock, shadeOf, useBag } from "@/services/app/state/shop";

type Props = {
  product: ProductView;
  mobile: boolean;
  shade: Shade | undefined;
  onShade(name: string): void;
  startOpen?: boolean;
};

export function Purchase(props: Props) {
  const { product, mobile, startOpen } = props;
  const panel = useBackClose("options-" + product.id);
  const opened = useRef(false);
  useEffect(() => {
    if (!mobile || !startOpen || opened.current) return;
    opened.current = true;
    // 새로고침하거나 뒤로 왔을 때 다시 열리지 않게 주소에서 지운다.
    const url = new URL(location.href);
    url.searchParams.delete("options");
    history.replaceState(null, "", url);
    panel.show();
  }, [mobile, startOpen, panel]);

  if (!mobile) return <Options {...props} />;
  const onSale = inStock(product);
  return (
    <>
      <div className="shop-buy-bar">
        <SaveButton id={product.id} name={product.name} />
        <Button
          variant="plain"
          size="none"
          className="rt-outline"
          disabled={!onSale}
          onClick={panel.show}
        >
          {t.add}
        </Button>
        <Button
          variant="plain"
          size="none"
          className="rt-primary"
          disabled={!onSale}
          onClick={panel.show}
        >
          {onSale ? t.buy : t.soldOut}
        </Button>
      </div>
      <BottomSheet
        open={panel.open}
        onOpenChange={(open) => !open && panel.close()}
      >
        <BottomSheetContent
          showCloseButton
          aria-describedby={undefined}
          className="rt-solid rt-sheet"
        >
          <BottomSheetTitle>{product.name}</BottomSheetTitle>
          <Options {...props} onAdded={panel.close} onLeave={panel.leave} />
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
}

/** 호수를 여러 개 골라 한 번에 담는다. */
function Options({
  product,
  mobile,
  shade,
  onShade,
  onAdded,
  onLeave,
}: Props & { onAdded?(): void; onLeave?(): void }) {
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
      // 구매 창이 쌓은 기록을 장바구니로 바꿔 뒤로가기가 상세로 돌아오게 한다.
      if (mobile) router.replace("/cart");
      else router.push("/cart");
      return;
    }
    onAdded?.();
    toast.success("장바구니에 담았어요", {
      action: { label: "보기", onClick: () => router.push("/cart") },
    });
  }

  return (
    <div className="rt-options">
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
