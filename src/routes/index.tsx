import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/pages/Landing";

const title = "ShopVoice — Your shopping list, without the typing";
const description =
  "Say what you need and ShopVoice turns your words into a smarter shopping list. Voice-first, multilingual, with suggestions and voice search.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Landing,
});