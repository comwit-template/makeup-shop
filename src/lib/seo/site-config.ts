/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "로지톤",
  /** Default title. */
  title: "로지톤 ROSYTONE | 발색으로 고르는 색조 화장품",
  /** Default description for search results and OG. */
  description:
    "같은 얼굴에 바른 사진으로 호수를 나란히 비교해 보세요. 틴트, 섀도, 글리터, 블러셔까지 색 계열로 골라 담는 로지톤.",
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
