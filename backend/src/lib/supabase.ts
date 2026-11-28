import { createClient } from "@supabase/supabase-js";

import { config } from "../config";
import type { Database } from "./database.types";

function createSupabase(key: string) {
  return createClient<Database>(config.supabaseUrl, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      // New Supabase API keys (sb_...) are opaque strings, not bearer JWTs.
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

/** Public client: can only add contact submissions (enforced by database rules). */
export const supabase = createSupabase(config.supabaseKey);

/** Admin client (service role key): full access. Server-side only, used behind the admin login. */
export const supabaseAdmin = config.supabaseServiceKey ? createSupabase(config.supabaseServiceKey) : null;
