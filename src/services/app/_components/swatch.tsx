"use client";
import type { Shade } from "@/lib/commerce";

/** 동그란 발색. 사진이 없으면 견본색으로 채운다. */
export function Swatch({ shade }: { shade: Shade }) {
  return (
    <span className="rt-swatch" style={{ background: shade.hex }}>
      {shade.swatch && (
        <img
          src={shade.swatch.thumb ?? shade.swatch.url}
          width={shade.swatch.width}
          height={shade.swatch.height}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
    </span>
  );
}

/** `01 마른 장미` 를 번호와 이름으로 나눈다. */
export function ShadeName({ name }: { name: string }) {
  const [, no, rest] = /^(\d+)\s+(.+)$/.exec(name) ?? [];
  return no ? (
    <>
      <b className="rt-no">{no}</b> {rest}
    </>
  ) : (
    name
  );
}
