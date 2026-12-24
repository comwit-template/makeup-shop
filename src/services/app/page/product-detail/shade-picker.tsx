"use client";
import type { ProductView, Shade } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import { ShadeName, Swatch } from "@/services/app/_components/swatch";
import { shadeOf } from "@/services/app/state/shop";

/** 호수를 동그란 발색으로 고른다. 품절된 호수도 색은 볼 수 있다. */
export function ShadePicker({
  product,
  shade,
  onPick,
}: {
  product: ProductView;
  shade: Shade | undefined;
  onPick(name: string): void;
}) {
  const { shades } = product.detail;
  if (!shade) return null;
  const soldOut = (item: Shade) =>
    !product.skus.some(
      (sku) =>
        sku.active && sku.available > 0 && shadeOf(product, sku) === item,
    );
  return (
    <div className="rt-picker" role="group" aria-label="호수">
      <p aria-live="polite">
        <ShadeName name={shade.name} />
        {soldOut(shade) && <small>품절</small>}
      </p>
      <div>
        {shades.map((item) => (
          <Button
            key={item.name}
            variant="plain"
            size="none"
            aria-label={item.name + (soldOut(item) ? " 품절" : "")}
            aria-pressed={item === shade}
            data-out={soldOut(item) || undefined}
            onClick={() => onPick(item.name)}
          >
            <Swatch shade={item} />
          </Button>
        ))}
      </div>
    </div>
  );
}
