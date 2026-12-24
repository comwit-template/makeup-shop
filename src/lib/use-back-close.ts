"use client";
import { useEffect, useState } from "react";

/**
 * 메뉴와 구매 창을 휴대폰 뒤로가기로 닫는다. 열 때 같은 주소의 기록을 하나 쌓고, 뒤로 가면 그 기록만 사라진다.
 * 창 안의 링크는 `replace` 로 이동해 쌓은 기록을 남기지 않는다. 그때는 `leave` 로 닫는다.
 */
export function useBackClose(key: string) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sync = () => setOpen(history.state?.panel === key);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [key]);
  return {
    open,
    show() {
      if (history.state?.panel !== key)
        history.pushState({ panel: key }, "", location.href);
      setOpen(true);
    },
    close() {
      if (history.state?.panel === key) history.back();
      setOpen(false);
    },
    leave: () => setOpen(false),
  };
}
