"use client";

import { ProductGridBones } from "@/services/app/_components/product-card";

/** 배너가 오기 전 첫 화면. 배너와 같은 높이를 잡아 둔다. */
export function HomeSkeleton() {
  return (
    <div role="status" aria-label="불러오는 중">
      <div className="rt-hero" data-empty />
      <div className="rt-section rt-wrap">
        <ProductGridBones />
      </div>
    </div>
  );
}
