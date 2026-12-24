/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Products from "@/services/app/page/products";
import { filledShop, product } from "../fixtures";

const first = {
  id: "0195aa00-aaaa-7000-8000-000000000001",
  name: "상의",
  slug: "tops",
};
const second = {
  id: "0195aa00-aaaa-7000-8000-000000000002",
  name: "하의",
  slug: "bottoms",
};
const pants = {
  ...product,
  id: "0195aa00-aaaa-7000-8000-000000000003",
  name: "코튼 팬츠",
  slug: "cotton-pants",
  categoryId: second.id,
};
const data = {
  categories: [first, second],
  products: [{ ...product, categoryId: first.id }, pants],
};

// Feed the real list the next page's searchParams when its category link is clicked.
function FilterRoute() {
  const [params, setParams] = useState(() =>
    Promise.resolve({ category: first.slug, search: "코튼" }),
  );
  return (
    <TopLevelLayout>
      <div
        onClickCapture={(e) => {
          const link = (e.target as HTMLElement).closest<HTMLAnchorElement>(
            ".rt-list .rt-pills a",
          );
          if (!link) return;
          e.preventDefault();
          const next = new URL(link.href).searchParams;
          setParams(
            Promise.resolve({
              category: next.get("category") ?? "",
              search: next.get("search") ?? "",
            }),
          );
        }}
      >
        <Products searchParams={params} />
      </div>
    </TopLevelLayout>
  );
}
const meta = {
  id: "shop-products",
  title: "쇼핑몰/상품 목록",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/products" } },
    apiMock: { data },
  },
  render: () => <FilterRoute />,
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Categories: Story = {
  name: "검색 조건을 유지한 카테고리 변경",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvas.findByText(product.name);
    const row = within(
      canvas.getByRole("navigation", { name: "상품 카테고리" }),
    );
    const next = row.getByRole("link", { name: second.name });
    await expect(next).toHaveAttribute(
      "href",
      "/products?category=" +
        second.slug +
        "&search=" +
        encodeURIComponent("코튼"),
    );
    await userEvent.click(next);
    await expect(await canvas.findByText(pants.name)).toBeVisible();
    await expect(canvas.getByRole("textbox")).toHaveValue("코튼");
    await expect(canvas.queryByText(product.name)).toBeNull();
  },
};
const [colored] = filledShop.products;
const lastShade = colored.detail.shades.at(-1)!;
export const ColorFamily: Story = {
  name: "고른 색 계열로 바른 사진",
  parameters: { apiMock: { data: filledShop } },
  render: () => (
    <TopLevelLayout>
      <Products searchParams={Promise.resolve({ color: lastShade.family })} />
    </TopLevelLayout>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [link] = await canvas.findAllByRole("link", {
      name: new RegExp(colored.name),
    });
    const shade = colored.detail.shades.find(
      (item) => item.family === lastShade.family,
    )!;
    await expect(link).toHaveAttribute(
      "href",
      `/products/${colored.id}?shade=` + encodeURIComponent(shade.name),
    );
  },
};
