"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Button } from "@/lib/components/ui/button";
import { sampleShop } from "@/lib/shop-mode";
import { shopText as t } from "@/lib/ui-text";
import { useUser } from "@/services/app/state/user";

const LINKS = [
  [t.saved, "/saved"],
  [t.cart, "/cart"],
  [t.orders, "/account/orders"],
  [t.lookbook, "/looks"],
];

export default function Account() {
  const user = useUser((s) => ({
    me: s.me.data,
    busy: s.isLoading,
    actions: s.actions,
  }));
  return (
    <AppScreen>
      <main className="rt-panel">
        <h1>{user.me ? user.me.name + " 님" : t.account}</h1>
        {user.me && <p>{user.me.email}</p>}
        {!user.me && !sampleShop && (
          <div className="flex gap-2">
            <Link href="/login" className="rt-primary">
              로그인
            </Link>
            <Link href="/signup" className="rt-outline">
              회원가입
            </Link>
          </div>
        )}
        <div>
          {LINKS.map(([name, href]) => (
            <Link key={href} className="rt-row" href={href}>
              {name}
              <ChevronRight size={20} />
            </Link>
          ))}
        </div>
        {user.me && (
          <Button
            variant="outline"
            disabled={user.busy}
            onClick={() => void user.actions.signOut()}
          >
            로그아웃
          </Button>
        )}
      </main>
    </AppScreen>
  );
}
