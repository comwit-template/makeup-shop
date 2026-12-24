import { z } from "zod";

const image = z.object({
  url: z.string().url(),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().url().optional(),
});
const fact = z.object({
  name: z.string().trim().min(1).max(30),
  value: z.string().trim().min(1).max(200),
});

/** 컬러로 고르기와 목록의 색 계열. 화면에는 상품이 있는 계열만 나온다. */
export const colorFamilies = [
  "로즈",
  "코랄",
  "레드",
  "플럼",
  "베이지",
  "브라운",
  "골드",
  "블랙",
] as const;
export type ColorFamily = (typeof colorFamilies)[number];

/** 상품 상세페이지의 본문. 상품마다 `products.detail` 에 JSON 으로 저장하고 관리자에서 고친다. */
export const productDetailSchema = z.object({
  /** 용량, 제형, 마무리감. `마무리감` 은 목록 필터에도 쓴다. */
  facts: z.array(fact).max(8).default([]),
  /** 호수. 이름은 `호수` 옵션 값과 같게 쓴다. */
  shades: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(60),
        hex: z.string().regex(/^#[0-9a-f]{6}$/i),
        family: z.enum(colorFamilies).optional(),
        /** 바른 모습. 이 상품 사진 중 하나의 주소이며, 호수를 고르면 그 사진이 나온다. */
        image: z.string().optional(),
        /** 질감이 보이는 정사각형 발색 사진. 없으면 `hex` 색으로 그린다. */
        swatch: image.optional(),
      }),
    )
    .max(10)
    .default([]),
  /** 제형처럼 크게 보여 줄 사진과 짧은 글. */
  scenes: z
    .array(
      z.object({
        image,
        title: z.string().trim().max(60).default(""),
        text: z.string().trim().max(300).default(""),
      }),
    )
    .max(8)
    .default([]),
  /** 바르는 순서. 세 칸으로 나뉜 가로 사진 한 장과 칸마다 붙는 글. */
  steps: z
    .object({ image, items: z.array(z.string().trim().max(60)).length(3) })
    .nullable()
    .default(null),
  /** 실제로 산 손님의 후기. 비어 있으면 후기 자리가 나오지 않는다. */
  reviews: z
    .array(
      z.object({
        shade: z.string().trim().max(60).default(""),
        text: z.string().trim().min(1).max(500),
        date: z.string().trim().max(20).default(""),
      }),
    )
    .max(50)
    .default([]),
  /** 전성분, 책임판매업자처럼 판매할 때 꼭 적어야 하는 정보. */
  legal: z.array(fact).max(12).default([]),
  notice: z.string().trim().max(200).default(""),
});
export type ProductDetail = z.infer<typeof productDetailSchema>;
export type Shade = ProductDetail["shades"][number];
export const emptyProductDetail = (): ProductDetail =>
  productDetailSchema.parse({});

/** 상세페이지에만 쓰는 사진. 저장할 때 업로드한 파일인지 확인한다. */
export const detailImages = (detail: ProductDetail) => [
  ...detail.shades.flatMap((shade) => shade.swatch ?? []),
  ...detail.scenes.map((scene) => scene.image),
  ...(detail.steps ? [detail.steps.image] : []),
];
