"use client";
import Link from "next/link";
import type { CategoryView } from "@/lib/commerce";
import type { StorefrontView } from "@/lib/storefront";
import { ProductCard } from "@/services/app/_components/product-card";

type Props = {
  collection: StorefrontView["collections"][number];
  categories: CategoryView[];
};

/** 홈 맨 위 진열은 옆으로 넘기고, 다음 진열은 첫 상품을 크게 보여 준다. */
export function Collection({
  collection: { title, products },
  categories,
  rail,
}: Props & { rail?: boolean }) {
  const lead = categories.find((item) => item.id === products[0].categoryId);
  return (
    <section className="rt-section rt-wrap">
      <h2>{title}</h2>
      <ul className={rail ? "rt-rail" : "rt-grid rt-grid-lead"}>
        {products.map((product, index) => (
          <li key={product.id}>
            <ProductCard product={product} lead={!rail && index === 0} />
          </li>
        ))}
      </ul>
      <Link
        className="rt-outline"
        href={rail || !lead ? "/products" : "/products?category=" + lead.slug}
      >
        {rail || !lead ? "전체 상품 보기" : lead.name + " 더 보기"}
      </Link>
    </section>
  );
}
