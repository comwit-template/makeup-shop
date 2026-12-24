"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { shopText as t } from "@/lib/ui-text";
import { LookArticle } from "@/services/app/_components/look-article";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useCatalog } from "@/services/app/state/catalog";

export default function Looks() {
  return (
    <AppScreen>
      <main className="rt-list">
        <h1>{t.lookbook}</h1>
        <Suspense fallback={<Skeleton className="mt-8 aspect-[5/4] w-full" />}>
          <LookList />
        </Suspense>
        <ShopFooter />
      </main>
    </AppScreen>
  );
}

function LookList() {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home?.looks.length)
    return <p className="rt-empty">아직 올린 룩이 없어요.</p>;
  return (
    <div className="rt-looks">
      {home.looks.map((look, index) => (
        <LookArticle key={look.title + index} look={look} />
      ))}
    </div>
  );
}
