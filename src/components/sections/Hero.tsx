import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate mt-[-78px] min-h-[680px] overflow-hidden border-b-2 border-foreground bg-concrete pt-36 sm:min-h-[780px] sm:pt-40">
      <img
        src={hero.url}
        alt="Lookbook DRIL: camiseta Pomba Gasmask no concreto de Curitiba"
        width={1152}
        height={1440}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[center_42%] sm:object-[center_38%]"
      />
      <div className="hero-shade absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <div className="flex items-center gap-3 font-mono text-[10px] font-bold tracking-[0.2em] text-primary sm:text-xs">
          <span className="size-2 bg-primary" /> CURITIBA / SUBTERRÂNEO{" "}
          <span className="ml-auto hidden text-foreground sm:block">25°25′ S / 49°16′ W</span>
        </div>
        <div className="mt-10 flex items-start gap-5">
          <h1 className="font-display text-7xl leading-[.9] sm:text-9xl">
            DRIL<span className="block mt-3 text-4xl sm:text-6xl">DROP 01:</span>
            <span className="block mt-2 text-primary text-5xl sm:text-8xl">ONIPRESENTE</span>
          </h1>
          <span className="mt-4 hidden rotate-[-10deg] border-2 border-background bg-primary px-4 py-3 font-tag text-xl leading-tight text-primary-foreground md:block">
            exclusivo
            <br />
            30 unidades.
          </span>
        </div>
        <p className="mt-7 max-w-sm font-mono text-xs leading-relaxed text-foreground/85">
          NASCIDA NO FRIO. CRIADA NO CONCRETO.
          <br />A DRIL NÃO PEDE LICENÇA. MARCA TERRITÓRIO.
        </p>
        <div className="mt-8 flex flex-wrap gap-5">
          <Button variant="brutal" size="lg" asChild>
            <Link to="/" hash="drop-01">
              EXPLORAR DROP 01 <ArrowDownRight />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/manifesto">
              VER MANIFESTO <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-widest">
          <span className="border-l-2 border-primary pl-3">
            APENAS 30 PEÇAS
            <br />
            NUMERADAS POR MODELO
          </span>
          <span className="text-muted-foreground">260G / BOXY FIT / SILK SCREEN</span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 border-t border-foreground/30 bg-background/70 px-4 py-2 text-center font-mono text-[10px] tracking-[.25em] backdrop-blur-sm">
        ONIPRESENTE NO ASFALTO. INVISÍVEL PRA QUEM NÃO VÊ.
      </div>
    </section>
  );
}
