"use client";
import Link from "next/link";
import {
  colorFamilies,
  type ColorFamily,
  type ProductView,
  type Shade,
} from "@/lib/commerce";
import { useCatalog } from "@/services/app/state/catalog";
import { Swatch } from "./swatch";

/** 색 계열, 호수 이름, 마무리감으로 거르려면 상품이 모두 있어야 한다. 한 번에 100개까지 받는다. */
export function useProductList() {
  return useCatalog((s) =>
    s.list.suspend({
      filter: { search: "", status: "" },
      pageable: { page: 1, limit: 100 },
    }),
  );
}
export const useAllProducts = (): ProductView[] => useProductList().data.items;

/** 상품이 있는 색 계열과 그 계열을 보여 줄 호수. */
export function familiesOf(products: ProductView[]) {
  const shades = products.flatMap((product) => product.detail.shades);
  return colorFamilies.flatMap((family): [ColorFamily, Shade][] => {
    const shade = shades.find((item) => item.family === family);
    return shade ? [[family, shade]] : [];
  });
}

export function FamilyLinks({ replace }: { replace?: boolean }) {
  return (
    <div className="rt-families">
      {familiesOf(useAllProducts()).map(([family, shade]) => (
        <Link
          key={family}
          replace={replace}
          href={"/products?color=" + encodeURIComponent(family)}
        >
          <Swatch shade={shade} />
          {family}
        </Link>
      ))}
    </div>
  );
}
