"use client";
import { useParams } from "next/navigation";
import { AppBarTitle } from "@/lib/components/ui/app-bar";
import { useCatalog } from "@/services/app/state/catalog";

/** 휴대폰 상세의 뒤로가기 바에 상품 이름을 적는다. 본문과 같은 조회를 읽기만 한다. */
export function ProductBarTitle() {
  const { id } = useParams<{ id?: string }>();
  const product = useCatalog((s) => s.detail.data);
  return (
    <AppBarTitle>{product?.id === id ? product?.name : "상품"}</AppBarTitle>
  );
}
