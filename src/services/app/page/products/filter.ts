import type { CategoryView, ProductView } from "@/lib/commerce";
import { inStock } from "@/services/app/state/shop";

export type Conditions = {
  category: CategoryView | undefined;
  search: string;
  color: string;
  finish: string;
  price: string;
  stock: string;
};

const compact = (text: string) =>
  text.normalize("NFC").replaceAll(/\s/g, "").toLowerCase();

export const finishOf = (product: ProductView) =>
  product.detail.facts.find((fact) => fact.name === "마무리감")?.value ?? "";

/** 상품 이름, 호수 이름, 색 계열, 정보로 찾는다. 띄어쓰기는 상관없다. */
export function matches(
  product: ProductView,
  { category, search, color, finish, price, stock }: Conditions,
) {
  const { shades, facts } = product.detail;
  const words = compact(
    [
      product.name,
      product.description,
      ...shades.flatMap((shade) => [shade.name, shade.family ?? ""]),
      ...facts.map((fact) => fact.value),
    ].join(" "),
  );
  const cost = product.skus[0]?.price ?? 0;
  return (
    (!category || product.categoryId === category.id) &&
    (!color || shades.some((shade) => shade.family === color)) &&
    (!finish || finishOf(product) === finish) &&
    (!price || (price === "under" ? cost < 15000 : cost >= 15000)) &&
    (!stock || inStock(product)) &&
    words.includes(compact(search))
  );
}
