import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { understand } from "./nlp.server";
import { searchProducts, detectBrand } from "./search";
import { buildSuggestions, findSubstitutes } from "./suggestions";
import { PRODUCTS, SEED_HISTORY } from "./catalog";

const commandInput = z.object({
  transcript: z.string().min(1).max(300),
  language: z.string().max(10).default("en-US"),
});

const searchInput = z.object({
  query: z.string().max(200).default(""),
  filters: z
    .object({
      brand: z.string().max(60).optional(),
      minPrice: z.number().nonnegative().optional(),
      maxPrice: z.number().nonnegative().optional(),
      size: z.string().max(40).optional(),
      tags: z.array(z.string().max(30)).max(5).optional(),
    })
    .default({}),
});

const suggestionInput = z.object({
  items: z.array(z.string().max(60)).max(50).default([]),
  history: z
    .array(
      z.object({
        item: z.string().max(60),
        quantity: z.number(),
        category: z.string().max(30),
        purchasedAt: z.string(),
      }),
    )
    .max(200)
    .optional(),
});

export const parseVoiceCommand = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => commandInput.parse(data))
  .handler(async ({ data }) => understand(data.transcript, data.language));

export const searchCatalog = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => searchInput.parse(data))
  .handler(async ({ data }) => {
    const brand = data.filters.brand ?? detectBrand(data.query);
    const results = searchProducts(data.query, { ...data.filters, brand });
    return { results, appliedFilters: { ...data.filters, brand } };
  });

export const getSuggestions = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => suggestionInput.parse(data))
  .handler(async ({ data }) => {
    const history = (data.history ?? SEED_HISTORY) as typeof SEED_HISTORY;
    return buildSuggestions(history, data.items);
  });

export const getSubstitutes = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ item: z.string().max(60) }).parse(data))
  .handler(async ({ data }) => findSubstitutes(data.item));

export const listProducts = createServerFn({ method: "GET" }).handler(async () => PRODUCTS);