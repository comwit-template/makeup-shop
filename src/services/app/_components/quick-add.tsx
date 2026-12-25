"use client";
import { useState } from "react";
import { useMobile } from "@comwit/ui";
import type { ProductView } from "@/lib/commerce";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/lib/components/ui/dialog";
import { shopText as t } from "@/lib/ui-text";
import { useBackClose } from "@/lib/use-back-close";
import { inStock } from "@/services/app/state/shop";
import { ProductCard } from "./product-card";
import { PurchaseOptions } from "./purchase-options";

/** 보던 글을 떠나지 않고 호수를 골라 담는 창. */
function QuickAdd({ product }: { product: ProductView }) {
  const { isMobile } = useMobile();
  const panel = useBackClose("add-" + product.id);
  const [picked, setPicked] = useState<string>();
  const { shades } = product.detail;
  const onSale = inStock(product);
  const toggle = (open: boolean) => !open && panel.close();
  const options = (
    <PurchaseOptions
      product={product}
      shade={shades.find((shade) => shade.name === picked) ?? shades[0]}
      onShade={setPicked}
      onAdded={panel.close}
      onLeave={panel.leave}
    />
  );
  return (
    <>
      <Button
        variant="plain"
        size="none"
        className="rt-add"
        aria-label={`${product.name} 담기`}
        disabled={!onSale}
        onClick={panel.show}
      >
        {onSale ? "담기" : t.soldOut}
      </Button>
      {isMobile ? (
        <BottomSheet open={panel.open} onOpenChange={toggle}>
          <BottomSheetContent
            showCloseButton
            aria-describedby={undefined}
            className="rt-solid rt-sheet"
          >
            <BottomSheetTitle>{product.name}</BottomSheetTitle>
            {options}
          </BottomSheetContent>
        </BottomSheet>
      ) : (
        <Dialog open={panel.open} onOpenChange={toggle}>
          <DialogContent
            aria-describedby={undefined}
            className="rt-solid max-h-[90dvh] overflow-y-auto"
          >
            <DialogTitle>{product.name}</DialogTitle>
            {options}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

/** 글 속 상품. 그 자리에서 담는다. */
export function AddableGrid({ products }: { products: ProductView[] }) {
  return (
    <ul className="rt-grid" data-count={products.length}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
          <QuickAdd product={product} />
        </li>
      ))}
    </ul>
  );
}
