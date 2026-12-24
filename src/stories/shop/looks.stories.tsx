/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Looks from "@/services/app/page/looks";
import { filledShop } from "../fixtures";

const meta = {
  id: "shop-looks",
  title: "쇼핑몰/메이크업 룩",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/looks" } },
    apiMock: { data: filledShop },
  },
  render: () => (
    <TopLevelLayout>
      <Looks />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "메이크업 룩" };
export const Empty: Story = {
  name: "룩 없음",
  parameters: { apiMock: { mode: "empty" } },
};
