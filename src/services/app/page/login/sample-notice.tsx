"use client";
import Link from "next/link";
import { shopText as t } from "@/lib/ui-text";

/** 견본 상점에는 계정이 없다. 로그인 주소를 직접 열었을 때 나온다. */
export function SampleNotice() {
  return (
    <main className="rt-panel rt-auth">
      <h1>로그인 없이 둘러보기</h1>
      <p>
        상품을 장바구니에 담고 테스트 주문서를 작성할 수 있습니다.{" "}
        {t.sampleOrder}
      </p>
      <Link className="rt-primary" href="/products">
        {t.shop}
      </Link>
    </main>
  );
}
