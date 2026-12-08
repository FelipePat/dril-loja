import { useState } from "react";
import { Pause, Play } from "lucide-react";

const MESSAGES = [
  "DROP 01: ONIPRESENTE",
  "LIMITED TO 30 UNITS PER PIECE",
  "FREE STICKER PACK IN EVERY ORDER",
  "SHIPPING BRAZIL-WIDE",
];

export function Ticker() {
  const [paused, setPaused] = useState(false);
  const run = [...MESSAGES, ...MESSAGES];

  return (
    <div className="relative flex items-stretch border-b-2 border-background bg-primary text-primary-foreground">
      <div className="min-w-0 flex-1 overflow-hidden py-1.5" aria-label={MESSAGES.join(" • ")}>
        <div
          aria-hidden="true"
          className={`marquee flex w-max whitespace-nowrap font-mono text-[11px] font-bold tracking-[0.2em] hover:marquee-paused ${paused ? "marquee-paused" : ""}`}
        >
          {[0, 1].map((half) => (
            <span key={half} className="flex shrink-0">
              {run.map((m, i) => (
                <span key={i} className="flex items-center">
                  <span className="px-5">{m}</span>
                  <span>•</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Retomar letreiro" : "Pausar letreiro"}
        className="flex shrink-0 cursor-pointer items-center border-l-2 border-background px-2.5 hover:bg-background hover:text-primary"
      >
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
      </button>
    </div>
  );
}
