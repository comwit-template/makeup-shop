"use client";

import { useState } from "react";
import { useMobile } from "@comwit/ui";
import { JsonLd } from "@/lib/seo";
import { sampleShop } from "@/lib/shop-mode";
import { keepPreviousKey } from "@/lib/state";
import { shopText as t } from "@/lib/ui-text";
import type { ProductView } from "@/lib/commerce";
import { useCatalog } from "@/services/app/state/catalog";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { Gallery } from "./gallery";
import { ProductNotFound } from "./not-found";
import { Purchase } from "./purchase";
import { ShadePicker } from "./shade-picker";
import { Story } from "./story";

export { ProductDetailSkeleton } from "./skeleton";
export { ProductNotFound } from "./not-found";

type Start = {
  /** 처음 고를 호수 이름. */
  shade?: string;
  /** 구매 창을 연 채로 시작한다. */
  options?: boolean;
};

// 진입 셋이 같은 `.suspend(id)` 한 줄을 탄다(state.ai.md → Detail seed).
//   - 직접 진입·새로고침·공유·봇: suspend → 같은 요청에서 SSR(SEO), 결과는 클라 캐시로 스트리밍.
//   - 목록에서 소프트 내비: detail 모델의 `seed` 가 list 캐시의 항목을 찾아 바로 그린다(`isPartial: true`, 스켈레톤 없음).
//   - 목록 캐시가 없는 소프트 내비(장바구니 → 상품): 클라에서 기다리는 동안 스켈레톤.
export default function ProductDetail({
  productId,
  ...start
}: { productId: string | undefined } & Start) {
  // 뒤로 가는 동안 라우터에서 ID가 사라져도 이 화면의 마지막 조회를 유지한다.
  const catalog = useCatalog((state) => ({
    detail: state.detail.suspend(productId ?? keepPreviousKey),
  }));
  const product = catalog.detail.data;
  if (productId == null && !product && !catalog.detail.isSuccess) return null;
  // 없는 상품은 queryFn 이 null 을 돌려준다. seed 위에서 재조회가 실패하면 목록 항목이 그대로 남는다.
  if (!product) return <ProductNotFound />;
  return (
    <Detail
      key={product.id}
      product={product}
      busy={catalog.detail.isPartial}
      {...start}
    />
  );
}

function Detail({
  product,
  busy,
  shade: startShade,
  options,
}: { product: ProductView; busy: boolean } & Start) {
  const { isMobile } = useMobile();
  const { shades, facts } = product.detail;
  const [picked, setPicked] = useState(startShade);
  const shade = shades.find((item) => item.name === picked) ?? shades[0];
  const purchase = (
    <Purchase
      product={product}
      mobile={isMobile}
      shade={shade}
      onShade={setPicked}
      startOpen={options}
    />
  );
  return (
    <main
      aria-busy={busy}
      className="shop-detail"
      data-mobile={isMobile || undefined}
    >
      {/* 견본은 실제로 파는 상품이 아니라서 검색엔진에 판매 정보를 주지 않는다. */}
      {!sampleShop && !busy && <ProductJsonLd product={product} />}
      <div className="rt-detail">
        <Gallery product={product} shade={shade} />
        <section>
          <h1>{product.name}</h1>
          {product.description && <p>{product.description}</p>}
          <strong>{product.priceLabel}</strong>
          {isMobile && (
            <ShadePicker product={product} shade={shade} onPick={setPicked} />
          )}
          {!isMobile && purchase}
          {facts.length > 0 && (
            <dl className="rt-facts">
              {facts.map(({ name, value }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="rt-ship">{t.shipping}</p>
        </section>
      </div>
      <Story product={product} shade={shade} />
      <ShopFooter />
      {isMobile && purchase}
    </main>
  );
}

function ProductJsonLd({ product }: { product: ProductView }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.images.map((image) => image.url),
        offers: product.skus.map((sku) => ({
          "@type": "Offer",
          sku: sku.code,
          price: sku.price,
          priceCurrency: "KRW",
          availability:
            sku.available > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
        })),
      }}
    />
  );
}
