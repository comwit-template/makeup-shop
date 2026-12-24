"use client";
import { Suspense } from "react";
import type { ProductView, Shade } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import { LookArticle } from "@/services/app/_components/look-article";
import { useCatalog } from "@/services/app/state/catalog";
import { Compare } from "./compare";

/** 구매 정보 아래로 이어지는 상세페이지. 호수 비교, 제형, 바르는 순서, 패키지, 함께 쓸 색 순서다. */
export function Story({
  product,
  shade,
}: {
  product: ProductView;
  shade: Shade | undefined;
}) {
  const { scenes, steps, reviews, legal, notice } = product.detail;
  const [first, ...rest] = scenes;
  return (
    <div className="rt-story">
      <Jump product={product} />
      <Compare product={product} shade={shade} />
      {first && <Scene scene={first} />}
      {steps && (
        <section className="rt-steps rt-wrap" id="steps">
          <h2>바르는 순서</h2>
          {/* 세 칸짜리 사진 한 장을 단계마다 한 칸씩 잘라 보여 준다. */}
          <ol>
            {steps.items.map((text, index) => (
              <li key={index}>
                <div>
                  <img
                    src={steps.image.url}
                    width={steps.image.width}
                    height={steps.image.height}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: `${index * 50}% 50%` }}
                  />
                </div>
                {text}
              </li>
            ))}
          </ol>
        </section>
      )}
      {rest.map((scene, index) => (
        <Scene key={scene.image.url} scene={scene} flip={index % 2 === 0} />
      ))}
      <Suspense>
        <WornWith id={product.id} />
      </Suspense>
      {reviews.length > 0 && <Reviews reviews={reviews} />}
      {legal.length > 0 && (
        <section className="rt-legal rt-wrap" id="info">
          <h2>상품 정보</h2>
          <dl>
            {legal.map(({ name, value }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {notice && <p>{notice}</p>}
        </section>
      )}
    </div>
  );
}

/** 상세 안에서 바로 가는 탭. 내용이 있는 것만 나온다. */
function Jump({ product: { detail } }: { product: ProductView }) {
  const tabs = [
    ["compare", "색 비교", detail.shades.length > 1],
    ["steps", "바르는 법", Boolean(detail.steps)],
    ["review", "후기", detail.reviews.length > 0],
    ["info", "상품 정보", detail.legal.length > 0],
  ] as const;
  return (
    <nav className="rt-jump" aria-label="상세 내용">
      {tabs
        .filter(([, , shown]) => shown)
        .map(([id, name]) => (
          <Button
            key={id}
            variant="plain"
            size="none"
            onClick={() =>
              document.getElementById(id)?.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            {name}
          </Button>
        ))}
    </nav>
  );
}

function Scene({
  scene: { image, title, text },
  flip,
}: {
  scene: ProductView["detail"]["scenes"][number];
  flip?: boolean;
}) {
  return (
    <section className="rt-scene rt-wrap" data-flip={flip || undefined}>
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt={title}
        loading="lazy"
      />
      {(title || text) && (
        <div>
          {title && <h2>{title}</h2>}
          {text && <p>{text}</p>}
        </div>
      )}
    </section>
  );
}

function Reviews({ reviews }: Pick<ProductView["detail"], "reviews">) {
  return (
    <section className="rt-reviews rt-wrap" id="review">
      <h2>
        후기 <small>{reviews.length}</small>
      </h2>
      <ul>
        {reviews.map((review, index) => (
          <li key={index}>
            <p>{review.text}</p>
            <small>
              {[review.shade, review.date].filter(Boolean).join(" · ")}
            </small>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 이 상품이 들어간 메이크업 룩. */
function WornWith({ id }: { id: string }) {
  const home = useCatalog((s) => s.home.suspend()).data;
  const looks = (home?.looks ?? [])
    .filter((look) => look.products.some((product) => product.id === id))
    .slice(0, 2);
  if (!looks.length) return null;
  return (
    <section className="rt-worn rt-wrap">
      <h2>함께 쓰면 좋은 색</h2>
      <div data-count={looks.length}>
        {looks.map((look, index) => (
          <LookArticle key={look.title + index} look={look} hideId={id} />
        ))}
      </div>
    </section>
  );
}
