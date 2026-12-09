import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Check } from "lucide-react";
import { joinDropList } from "@/lib/signup.functions";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const submit = useServerFn(joinDropList);
  const mutation = useMutation({ mutationFn: submit });
  const result = mutation.data;
  const success = result?.ok === true;
  return (
    <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
      <div className="border-y-2 border-primary py-10 sm:flex sm:items-center sm:gap-10">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs tracking-[.25em] text-primary">
            DROP 02 / ACESSO ANTECIPADO
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            ENTRE PARA O<br />
            SUBTERRÂNEO.
          </h2>
        </div>
        <form
          className="mt-6 flex-1 sm:mt-0"
          onSubmit={(e) => {
            e.preventDefault();
            mutation.mutate({ data: { email, source: "site" } });
          }}
        >
          <label htmlFor="drop-email" className="font-mono text-xs text-muted-foreground">
            SEU E-MAIL. ANTES DE TODO MUNDO.
          </label>
          <div className="mt-3 flex">
            <input
              id="drop-email"
              type="email"
              required
              maxLength={254}
              value={email}
              disabled={success}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@subterraneo.com"
              className="h-12 min-w-0 flex-1 border-2 border-border bg-concrete px-3 font-mono text-sm"
            />
            <Button
              type="submit"
              disabled={mutation.isPending || success}
              className="h-12 px-4 font-mono"
            >
              {success ? <Check /> : <ArrowRight />}
              <span className="sr-only">Entrar para a lista</span>
            </Button>
          </div>
          {success && (
            <p role="status" className="mt-3 font-mono text-xs text-primary">
              {result?.ok && result.already
                ? "VOCÊ JÁ ESTÁ NA LISTA."
                : "VOCÊ ESTÁ NA LISTA. O SUBTERRÂNEO TE ESPERA."}
            </p>
          )}
          {(mutation.isError || mutation.data?.ok === false) && (
            <p role="alert" className="mt-3 font-mono text-xs text-destructive">
              Não foi possível cadastrar. Tente novamente.
            </p>
          )}
          <p className="mt-3 font-mono text-[10px] text-muted-foreground">
            SEM RUÍDO. SÓ O PRÓXIMO DROP.
          </p>
        </form>
      </div>
    </section>
  );
}
