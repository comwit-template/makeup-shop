"use client";
import Link from "next/link";
import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { shopText as t } from "@/lib/ui-text";
import {
  inStock,
  shadeHref,
  shadePhoto,
  useShop,
} from "@/services/app/state/shop";
import type { ColorFamily, ProductView } from "@/lib/commerce";
import { Swatch } from "./swatch";

export function SaveButton({ id, name }: { id: string; name: string }) {
  const { likes, toggle } = useShop();
  const liked = likes.includes(id);
  return (
    <Button
      variant="plain"
      size="none"
      className="rt-save"
      aria-pressed={liked}
      aria-label={`${name} ${liked ? t.unlike : t.like}`}
      onClick={() => toggle(id)}
    >
      <span>
        <Heart fill={liked ? "currentColor" : "none"} />
      </span>
    </Button>
  );
}

/** 정식 상세 주소로 가는 평범한 링크. 상세는 이 항목을 목록 캐시에서 찾아 바로 그린다(state.ai.md → Detail seed). */
export function ProductCard({
  product,
  family,
  lead,
}: {
  product: ProductView;
  /** 목록에서 고른 색 계열. 그 색으로 바른 사진을 먼저 보여 준다. */
  family?: ColorFamily;
  /** 진열의 첫 상품을 크게 보여 준다. */
  lead?: boolean;
}) {
  const { shades } = product.detail;
  const [picked, setPicked] = useState<string>();
  const shade =
    shades.find((item) => item.name === picked) ??
    shades.find((item) => family && item.family === family) ??
    shades[0];
  // 호수나 색을 고르기 전에는 제품 사진을 먼저 보여 준다.
  const { cover } = product.detail;
  const plain = !picked && !family && cover;
  const image = plain ? cover : shadePhoto(product, shade);
  const href = shadeHref(product.id, shade?.name);
  return (
    <article className="rt-card" data-lead={lead || undefined}>
      <Link href={href}>
        <div className="rt-photo">
          {image && (
            <img
              src={lead ? image.url : (image.thumb ?? image.url)}
              alt=""
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
            />
          )}
          {shade && !plain && <Swatch shade={shade} />}
          {!inStock(product) && <em>{t.soldOut}</em>}
        </div>
        <h3>{product.name}</h3>
        <strong>{product.priceLabel}</strong>
      </Link>
      {shades.length > 1 && (
        <div className="rt-dots" role="group" aria-label="호수 미리 보기">
          {shades.map((item) => (
            <Button
              key={item.name}
              variant="plain"
              size="none"
              aria-label={item.name}
              aria-pressed={!plain && item === shade}
              onClick={() => setPicked(item.name)}
            >
              <i style={{ background: item.hex }} />
            </Button>
          ))}
        </div>
      )}
      <SaveButton id={product.id} name={product.name} />
      <Link
        className="rt-quick"
        aria-label={product.name + " 호수 고르기"}
        href={href + (shade ? "&" : "?") + "options=1"}
      >
        <ShoppingCart />
      </Link>
    </article>
  );
}

export function ProductGrid({
  products,
  family,
  busy,
}: {
  products: ProductView[];
  family?: ColorFamily;
  busy?: boolean;
}) {
  return (
    <ul className="rt-grid" aria-busy={busy}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} family={family} />
        </li>
      ))}
    </ul>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductGridBones({ count = 8 }: { count?: number }) {
  return (
    <ul className="rt-grid" aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} aria-hidden>
          <Skeleton className="aspect-square w-full rounded-[18px]" />
          <Skeleton className="mt-3 h-5 w-3/4" />
          <Skeleton className="mt-1 h-5 w-1/3" />
        </li>
      ))}
    </ul>
  );
}
