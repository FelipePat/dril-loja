import { createFileRoute } from "@tanstack/react-router";
import { StickerMap } from "@/components/sections/StickerMap";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/sticker-map")({
  head: () =>
    pageHead(
      "Sticker Map — DRIL / Território Marcado",
      "A pomba passou aqui. Explore os spots de sticker bombing DRIL em Curitiba.",
    ),
  component: MapPage,
});
function MapPage() {
  return (
    <main>
      <StickerMap full />
    </main>
  );
}
