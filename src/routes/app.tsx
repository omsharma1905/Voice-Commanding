import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/pages/Dashboard";

const title = "ShopVoice Assistant — speak your shopping list";
const description =
  "The ShopVoice assistant: speak in English, Hindi or Spanish to add items, search products by price and get restock suggestions.";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Dashboard,
});