"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { ShoppingCart } from "lucide-react";
import { BottomNav, BottomNavItem } from "@/lib/components/ui/bottom-nav";
import { renderTabIcon, TabBarPlaceholder } from "@/lib/components/ui/tab-bar";
import { shopText as t } from "@/lib/ui-text";
import { useBagCount } from "@/services/app/_components/shop-tools";
import { APP_TABS } from "./app-tabs";
import { openShopMenu } from "./shop-menu";

/** 떠 있는 하단 바: 홈, 메뉴(전체 메뉴 열기), 찜, 마이, 장바구니. */
export function ShopTabBar() {
  return (
    <Suspense fallback={<TabBarPlaceholder className="mt-auto" />}>
      <Bar />
    </Suspense>
  );
}

function Bar() {
  const path = usePathname();
  const count = useBagCount();
  return (
    <BottomNav value={path} showLabels className="rt-tabbar mt-auto">
      {APP_TABS.filter((tab) => tab.href !== "/looks").map((tab) =>
        tab.href === "/products" ? (
          <BottomNavItem
            key={tab.href}
            value={tab.href}
            label={tab.label}
            icon={renderTabIcon(tab.icon)}
            aria-haspopup="dialog"
            onClick={openShopMenu}
          />
        ) : (
          <BottomNavItem
            key={tab.href}
            value={tab.href}
            label={tab.label}
            icon={renderTabIcon(tab.icon)}
            asChild
          >
            <Link href={tab.href} />
          </BottomNavItem>
        ),
      )}
      <BottomNavItem
        value="/cart"
        label={t.cart}
        icon={
          <span className="relative">
            <ShoppingCart />
            {count > 0 && <b className="rt-badge">{count}</b>}
          </span>
        }
        asChild
      >
        <Link href="/cart" />
      </BottomNavItem>
    </BottomNav>
  );
}
