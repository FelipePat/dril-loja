import { useRef, useState, useEffect } from "react";
import { MapPin, Plus, Minus, Upload, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import spot1 from "@/assets/spot-1.jpg.asset.json";
import spot2 from "@/assets/spot-2.jpg.asset.json";
import spot3 from "@/assets/spot-3.jpg.asset.json";
import spot4 from "@/assets/spot-4.jpg.asset.json";

const SPOTS = [
  { name: "Centro", image: spot1.url, tag: "RUA XV / 001" },
  { name: "São Francisco", image: spot3.url, tag: "SÃO FRANCISCO / 002" },
  { name: "Largo da Ordem", image: spot2.url, tag: "LARGO / 003" },
  { name: "Batel", image: spot4.url, tag: "BATEL / 004" },
];
export function StickerMap({ full = false }: { full?: boolean }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [photo, setPhoto] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo);
    },
    [photo],
  );
  const current = SPOTS[active] ?? SPOTS[0];
  return (
    <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-mono text-xs tracking-[.25em] text-primary">
            [02] / TERRITÓRIO MARCADO
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl">BOMBING / STICKER MAP</h2>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">
          CURITIBA, PR / MAPA SIMULADO
        </span>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="relative min-h-[370px] overflow-hidden border-2 border-border bg-concrete">
          <div
            className={`map-grid absolute inset-0 transition-transform ${zoom === 2 ? "scale-150" : "scale-100"}`}
          >
            <div className="map-road map-road-one" />
            <div className="map-road map-road-two" />
            <div className="map-road map-road-three" />
            <p className="absolute left-[42%] top-[46%] font-display text-3xl text-foreground/15">
              CURITIBA
            </p>
            {SPOTS.map((s, i) => (
              <Button
                key={s.name}
                variant="ghost"
                onClick={() => setActive(i)}
                aria-label={`Ver spot ${s.name}`}
                className={`map-pin map-pin-${i} absolute h-auto flex-col gap-1 p-1 ${active === i ? "text-primary" : "text-foreground"}`}
              >
                <MapPin className="size-7" />
                <span className="bg-background px-2 py-1 font-mono text-[10px]">
                  {s.name.toUpperCase()}
                </span>
              </Button>
            ))}
          </div>
          <div className="absolute bottom-3 left-3 font-mono text-[10px] tracking-widest text-muted-foreground">
            25°25′ S / 49°16′ W
          </div>
          <div className="absolute bottom-3 right-3 flex gap-2">
            <Button
              size="icon"
              variant="outline"
              aria-label="Reduzir mapa"
              disabled={zoom === 1}
              onClick={() => setZoom(1)}
            >
              <Minus />
            </Button>
            <Button
              size="icon"
              variant="outline"
              aria-label="Ampliar mapa"
              disabled={zoom === 2}
              onClick={() => setZoom(2)}
            >
              <Plus />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 sm:gap-5">
          <figure className="polaroid rotate-[-3deg] self-center">
            <img
              src={current?.image}
              alt={`Sticker DRIL em ${current?.name}`}
              width={1024}
              height={1024}
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="py-3 font-mono text-[10px] font-bold">
              {current?.tag}
              <br />
              <span className="font-tag text-base">a pomba passou aqui.</span>
            </figcaption>
          </figure>
          <div className="flex flex-col justify-center">
            <p className="font-tag text-2xl text-primary">
              Flagrou a pomba
              <br />
              na rua?
            </p>
            <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
              Mande sua foto.
              <br />
              Marque @dril.clothing.
            </p>
            <input
              ref={input}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
                  setNotice("Escolha uma imagem de até 10 MB.");
                  return;
                }
                setPhoto(URL.createObjectURL(file));
                setNotice("Prévia local — envio simulado, não publicado.");
              }}
            />
            <Button
              variant="outline"
              className="mt-5 whitespace-normal font-mono text-[10px]"
              onClick={() => input.current?.click()}
            >
              <Upload /> MANDAR FOTO
            </Button>
            <p className="mt-2 font-mono text-[9px] text-muted-foreground">UPLOAD SIMULADO</p>
            {notice && (
              <p role="status" className="mt-3 font-mono text-[10px] text-primary">
                {notice}
              </p>
            )}
          </div>
        </div>
      </div>
      {photo && (
        <figure className="polaroid mt-8 w-52 rotate-[3deg]">
          <img
            src={photo}
            alt="Sua foto do sticker"
            className="aspect-square w-full object-cover"
          />
          <figcaption className="py-3 font-tag">sua pomba na rua.</figcaption>
        </figure>
      )}
      {full && (
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {SPOTS.map((s, i) => (
            <button
              key={s.name}
              onClick={() => setActive(i)}
              className={`polaroid cursor-pointer text-left ${active === i ? "outline-2 outline-primary" : ""}`}
            >
              <img
                src={s.image}
                alt={`Sticker em ${s.name}`}
                width={1024}
                height={1024}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
              <span className="block py-3 font-mono text-xs font-bold">{s.tag}</span>
            </button>
          ))}
        </div>
      )}
      {!full && (
        <Button variant="ghost" asChild className="mt-6 font-mono text-xs">
          <Link to="/sticker-map">
            VER TODOS OS SPOTS <ArrowUpRight />
          </Link>
        </Button>
      )}
    </section>
  );
}
