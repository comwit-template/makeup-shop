"use server";
import { z } from "zod";
import { createAction } from "@/lib/utils";
import { entityId } from "@/lib/commerce";
import { requireAdmin } from "@/server/auth";
import { commerceAction, presentProduct } from "@/server/commerce";
import { catalogRepository } from "@/server/repository";
import type { PickedProduct } from "../types";
async function _picked(ids: string[]): Promise<PickedProduct[]> {
  return commerceAction(async () => {
    await requireAdmin();
    const rows = await catalogRepository.findByIds(
      z.array(entityId).max(500).parse(ids),
    );
    return rows
      .map(presentProduct)
      .map(({ id, name, images, statusLabel, detail }) => ({
        id,
        name,
        image: images[0] ?? null,
        statusLabel,
        shades: detail.shades.map((shade) => shade.name),
      }));
  });
}
export const picked = createAction(_picked);
