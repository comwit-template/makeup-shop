"use client";
import { useEffect, useRef } from "react";
import type { ProductView, Shade } from "@/lib/commerce";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import { shopText as t } from "@/lib/ui-text";
import { useBackClose } from "@/lib/use-back-close";
import { SaveButton } from "@/services/app/_components/product-card";
import { PurchaseOptions } from "@/services/app/_components/purchase-options";
import { inStock } from "@/services/app/state/shop";

type Props = {
  product: ProductView;
  mobile: boolean;
  shade: Shade | undefined;
  onShade(name: string): void;
  startOpen?: boolean;
};

export function Purchase({ mobile, startOpen, ...choice }: Props) {
  const { product } = choice;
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

  if (!mobile) return <PurchaseOptions {...choice} />;
  const onSale = inStock(product);
  return (
    <>
      <div className="shop-buy-bar">
        <SaveButton id={product.id} name={product.name} />
        {product.detail.shades.length > 1 && (
          <Button
            variant="plain"
            size="none"
            className="rt-outline"
            onClick={() => document.getElementById("compare")?.scrollIntoView()}
          >
            색 비교
          </Button>
        )}
        <Button
          variant="plain"
          size="none"
          className="rt-primary"
          disabled={!onSale}
          onClick={panel.show}
        >
          {!onSale
            ? t.soldOut
            : product.detail.shades.length
              ? "호수 선택"
              : "옵션 선택"}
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
          <PurchaseOptions
            {...choice}
            onAdded={panel.close}
            onLeave={panel.leave}
          />
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
}
