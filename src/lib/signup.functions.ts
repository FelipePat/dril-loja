import { createServerFn } from "@tanstack/react-start";
import { signupSchema } from "./signup.schema";
import { insertDropSignup } from "./signup.server";

export const joinDropList = createServerFn({ method: "POST" })
  .inputValidator((d) => signupSchema.parse(d))
  .handler(async ({ data }) =>
    insertDropSignup(
      data.email,
      data.source,
      process.env["SUPABASE_URL"]!,
      process.env["SUPABASE_PUBLISHABLE_KEY"]!,
    ),
  );
