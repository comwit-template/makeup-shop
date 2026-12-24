"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { storefrontText as text } from "@/lib/ui-text";
import type { StorefrontView } from "@/lib/storefront";

type Banner = StorefrontView["banners"][number];

export function BannerRail({ banners }: { banners: Banner[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = banners.length;
  const current = Math.min(index, count - 1);
  function show(next: number) {
    const el = rail.current;
    if (!el) return;
    el.scrollTo({
      left: ((next + count) % count) * el.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section className="rt-hero" aria-label={text.banners}>
      <div
        ref={rail}
        onScroll={({ currentTarget: el }) => {
          if (el.clientWidth)
            setIndex(Math.round(el.scrollLeft / el.clientWidth));
        }}
      >
        {banners.map((banner, i) => (
          <Slide key={banner.image.url + i} banner={banner} first={i === 0} />
        ))}
      </div>
      {count > 1 && (
        <>
          <div className="rt-hero-count">
            <Button
              variant="plain"
              size="none"
              className="rt-desktop"
              aria-label={text.previousBanner}
              onClick={() => show(current - 1)}
            >
              <ChevronLeft />
            </Button>
            <span aria-live="polite">
              {current + 1} / {count}
            </span>
            <Button
              variant="plain"
              size="none"
              className="rt-desktop"
              aria-label={text.nextBanner}
              onClick={() => show(current + 1)}
            >
              <ChevronRight />
            </Button>
          </div>
          <div className="rt-hero-dots">
            {banners.map((banner, i) => (
              <Button
                key={banner.image.url + i}
                variant="plain"
                size="none"
                aria-label={`${i + 1}번째 배너`}
                aria-pressed={i === current}
                onClick={() => show(i)}
              >
                <i />
              </Button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

/** 문구가 없는 배너는 사진 전체가 링크다. */
function Slide({ banner, first }: { banner: Banner; first: boolean }) {
  const { image, circle } = banner;
  return (
    <Link href={banner.href} aria-label={banner.title ? undefined : banner.alt}>
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt={banner.alt}
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
      />
      {circle && (
        <img
          className="rt-hero-circle"
          src={circle.url}
          width={circle.width}
          height={circle.height}
          alt=""
        />
      )}
      {banner.title && (
        <div className="rt-hero-copy" data-dark={banner.darkText || undefined}>
          <h2>{banner.title}</h2>
          {banner.text && <p>{banner.text}</p>}
          <span>
            {banner.action || "보러 가기"}
            <ArrowRight />
          </span>
        </div>
      )}
    </Link>
  );
}
