import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/info")({
  head: () =>
    pageHead(
      "Regras & Contato — DRIL",
      "Termos, envio, trocas e contato da DRIL. Streetwear produzido em Curitiba.",
    ),
  component: Info,
});
function Info() {
  return (
    <main className="mx-auto max-w-4xl px-4 pt-16 sm:px-6">
      <p className="font-mono text-xs text-primary">DRIL / SEM LETRA MIÚDA</p>
      <h1 className="mt-4 font-display text-6xl">REGRAS DO ASFALTO.</h1>
      {[
        {
          id: "termos",
          title: "TERMOS",
          text: "Esta loja está em demonstração. O checkout é simulado: não há cobrança nem confirmação de pedido real.",
        },
        {
          id: "envio",
          title: "ENVIO & ENTREGAS",
          text: "Envio para todo o Brasil. Frete e prazo serão informados quando as vendas reais estiverem disponíveis. Todo pedido inclui um pack de stickers de brinde.",
        },
        {
          id: "trocas",
          title: "POLÍTICA DE TROCAS",
          text: "A política final de trocas será disponibilizada antes da abertura das vendas. Confira as medidas da peça e fale com a DRIL se tiver dúvidas.",
        },
        {
          id: "contato",
          title: "CONTATO",
          text: "Fale com a DRIL pelo Instagram @dril.clothing. O número de WhatsApp ainda não está disponível.",
        },
      ].map((s) => (
        <section id={s.id} key={s.id} className="mt-10 border-t-2 border-border py-8">
          <h2 className="font-display text-3xl">{s.title}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          {s.id === "contato" && (
            <a
              href="https://instagram.com/dril.clothing"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block font-mono text-sm text-primary underline"
            >
              @dril.clothing ↗
            </a>
          )}
        </section>
      ))}
    </main>
  );
}
