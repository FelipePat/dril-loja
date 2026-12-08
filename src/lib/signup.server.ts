import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type SignupResult = { ok: true; already: boolean } | { ok: false };

export async function insertDropSignup(email: string, source: string): Promise<SignupResult> {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });

  const { error } = await supabasePublic.from("drop_signups").insert({ email, source });
  if (!error) return { ok: true, already: false };
  if (error.code === "23505") return { ok: true, already: true };
  console.error("drop_signups insert failed", error.code, error.message);
  return { ok: false };
}
