import { buildMetadata } from "@/lib/seo";
import Looks from "@/services/app/page/looks";

export const metadata = buildMetadata({ title: "메이크업 룩", path: "/looks" });

export default function Page() {
  return <Looks />;
}
