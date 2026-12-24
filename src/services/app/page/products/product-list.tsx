"use client";

import Link from "next/link";
import { useCatalog } from "@/services/app/state/catalog";
import { colorFamilies, type ProductView } from "@/lib/commerce";
import { storefrontText } from "@/lib/ui-text";
import { Pager } from "@/lib/components/ui/pager";
import { ProductGrid } from "@/services/app/_components/product-card";

const PAGE = 24;

/** 거른 상품을 쪽으로 나눠 보여 준다. 색 계열을 골랐으면 카드도 그 색으로 바른 사진을 쓴다. */
export function ProductList({
  products,
  color,
  params,
}: {
  products: ProductView[];
  color: string;
  params: URLSearchParams;
}) {
  const actions = useCatalog((state) => state.actions);
  if (products.length === 0)
    return (
      <div className="rt-empty">
        <p>{storefrontText.empty}</p>
        <Link className="rt-outline" href="/products">
          조건 모두 지우기
        </Link>
      </div>
    );
  const totalPages = Math.ceil(products.length / PAGE);
  const page = Math.min(
    totalPages,
    Math.max(1, Math.floor(Number(params.get("page"))) || 1),
  );
  return (
    <>
      <ProductGrid
        // 색을 바꾸면 카드에서 미리 눌러 본 호수도 처음으로 돌린다.
        key={color}
        products={products.slice((page - 1) * PAGE, page * PAGE)}
        family={colorFamilies.find((family) => family === color)}
      />
      {totalPages > 1 && (
        <Pager
          className="mt-10"
          page={page}
          totalPages={totalPages}
          onChange={(next) => actions.navigatePage(next, params.toString())}
        />
      )}
    </>
  );
}
