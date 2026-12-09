import { Link } from "@tanstack/react-router";

const linkClass =
  "font-mono text-xs font-bold tracking-widest text-foreground/80 underline-offset-4 hover:text-primary hover:underline";

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-foreground bg-concrete">
      <div className="hazard h-3" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <p className="font-tag text-2xl text-primary">onipresente no asfalto</p>
            <p className="mt-3 max-w-sm font-mono text-xs leading-relaxed text-muted-foreground">
              DRIL — streetwear cru nascido no frio e no concreto de Curitiba. Graffiti, sticker
              bombing, pichação e caos urbano.
            </p>
          </div>
          <nav className="flex flex-col gap-3" aria-label="Regras">
            <p className="font-mono text-[11px] tracking-[0.3em] text-muted-foreground">REGRAS</p>
            <Link to="/info" hash="termos" className={linkClass}>
              TERMOS
            </Link>
            <Link to="/info" hash="envio" className={linkClass}>
              ENVIO &amp; ENTREGAS
            </Link>
            <Link to="/info" hash="trocas" className={linkClass}>
              POLÍTICA DE TROCAS
            </Link>
          </nav>
          <nav className="flex flex-col gap-3" aria-label="Contato">
            <p className="font-mono text-[11px] tracking-[0.3em] text-muted-foreground">CONTATO</p>
            <a
              href="https://instagram.com/dril.clothing"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              INSTAGRAM
            </a>
            <Link to="/info" hash="contato" className={linkClass}>
              WHATSAPP
            </Link>
            <Link to="/info" hash="contato" className={linkClass}>
              CONTATO
            </Link>
          </nav>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="mt-8 select-none overflow-hidden text-center font-display text-[150px] sm:text-[270px] lg:text-[420px] leading-[0.78] tracking-normal text-background"
      >
        DRIL
      </p>
      <div className="border-t-2 border-foreground bg-background px-4 py-3 text-center font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
        DRIL © 2026 • PRODUZIDO EM CURITIBA • FEITO PARA O ASFALTO
      </div>
    </footer>
  );
}
