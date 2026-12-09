import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import pigeon from "@/assets/pomba-halftone.jpg.asset.json";
import fabric from "@/assets/process-fabric.jpg.asset.json";
import silk from "@/assets/process-silk.jpg.asset.json";
import stickers from "@/assets/process-stickers.jpg.asset.json";
import { Button } from "@/components/ui/button";

export function ManifestoSection({ full = false }: { full?: boolean }) {
  return (
    <section className="mt-24 border-y-2 border-border bg-concrete">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="relative min-w-0">
            <p className="font-mono text-xs tracking-[.3em] text-primary">[03] / O MANIFESTO</p>
            <h2 className="mt-5 font-display text-5xl leading-tight sm:text-7xl">
              POR QUE
              <br />A POMBA?
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed">
              Invasão silenciosa. Onipresente. O asfalto é nosso território. Nascida no frio e no
              concreto de Curitiba. A DRIL não pede licença; ela marca território.
            </p>
            <p className="mt-6 font-tag text-2xl text-primary">não é só roupa. é presença.</p>
            {!full && (
              <Button variant="outline" asChild className="mt-8 font-mono">
                <Link to="/manifesto">
                  LER O MANIFESTO <ArrowUpRight />
                </Link>
              </Button>
            )}
          </div>
          <div className="relative">
            <img
              src={pigeon.url}
              alt="Pomba Marrenta em retícula com tinta escorrendo"
              width={1024}
              height={1024}
              loading="lazy"
              className="aspect-square max-h-[520px] w-full object-contain"
            />
            <span className="absolute bottom-4 right-4 rotate-[-7deg] bg-primary px-3 py-2 font-mono text-xs font-bold text-primary-foreground">
              POMBA MARRENTA / CWB
            </span>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-6">
          {[
            { img: fabric, label: "01 / ALGODÃO CRU 260G" },
            { img: silk, label: "02 / SILK SCREEN" },
            { img: stickers, label: "03 / GUERRILHA ADESIVA" },
          ].map((item, i) => (
            <figure
              key={item.label}
              className={`polaroid ${i === 0 ? "rotate-[-2deg]" : i === 2 ? "rotate-[2deg]" : ""}`}
            >
              <img
                src={item.img.url}
                alt={item.label}
                width={1024}
                height={1024}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="py-3 font-mono text-[9px] font-bold sm:text-xs">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
