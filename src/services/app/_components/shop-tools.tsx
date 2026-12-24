"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Heart,
  Search,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/lib/components/ui/dialog";
import { Input } from "@/lib/components/ui/input";
import { shopText as t } from "@/lib/ui-text";
import { useBag } from "@/services/app/state/shop";

export function Wordmark() {
  return (
    <Link className="rt-logo" href="/" aria-label={t.home}>
      <img src="/rosytone/wordmark.svg" alt="" width="152" height="24" />
    </Link>
  );
}

export function SearchButton() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      <Button
        variant="plain"
        size="none"
        aria-label={t.search}
        onClick={() => setOpen(true)}
      >
        <Search />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined} className="rt-solid">
          <DialogTitle>{t.search}</DialogTitle>
          <form
            className="rt-find"
            onSubmit={(event) => {
              event.preventDefault();
              const query = new FormData(event.currentTarget).get("search");
              setOpen(false);
              router.push(
                "/products?search=" +
                  encodeURIComponent(String(query ?? "").trim()),
              );
            }}
          >
            <Input
              bare
              name="search"
              aria-label={t.search}
              placeholder={t.placeholder}
              maxLength={120}
              autoFocus
            />
            <Button
              variant="plain"
              size="none"
              type="submit"
              aria-label={t.search}
            >
              <ArrowRight />
            </Button>
          </form>
          <div className="rt-pills">
            {t.keywords.map((word) => (
              <Link
                key={word}
                href={"/products?search=" + encodeURIComponent(word)}
                onClick={() => setOpen(false)}
              >
                {word}
              </Link>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function useBagCount() {
  return useBag().items.reduce((sum, line) => sum + line.quantity, 0);
}

export function CartLink() {
  const count = useBagCount();
  return (
    <Link
      href="/cart"
      aria-label={count ? `${t.cart} ${count}개` : t.cart}
      className="relative"
    >
      <ShoppingCart />
      {count > 0 && <b className="rt-badge">{count}</b>}
    </Link>
  );
}

/** 검색과 장바구니. 데스크톱 머리글에서는 찜과 마이페이지도 나온다. */
export function ShopActions({ children }: { children?: React.ReactNode }) {
  return (
    <div className="rt-tools">
      <SearchButton />
      <Link href="/saved" aria-label={t.saved} className="rt-desktop">
        <Heart />
      </Link>
      <Link href="/account" aria-label={t.account} className="rt-desktop">
        <UserRound />
      </Link>
      <CartLink />
      {children}
    </div>
  );
}
