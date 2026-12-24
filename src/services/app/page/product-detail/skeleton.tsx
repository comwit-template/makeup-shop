"use client";

import { Skeleton } from "@/lib/components/ui/skeleton";

/**
 * 상세 라우트 `products/[id]` 의 Suspense fallback. 사진 비율과 2단 구성을 실제 화면과 맞춰
 * 내용이 들어올 때 레이아웃이 흔들리지 않는다. state·캐시를 읽지 않는 순수 UI(page.ai.md).
 */
export function ProductDetailSkeleton() {
  return (
    <main aria-busy="true" className="rt-detail">
      <Skeleton className="aspect-[4/5] w-full rounded-none" />
      <section className="space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-9 w-32" />
        <Skeleton className="h-14 w-full" />
      </section>
    </main>
  );
}
