import { createClient } from "@supabase/supabase-js";

import { config } from "../config.js";
import type { Database } from "./database.types.js";

const key = config.supabaseKey;

export const supabase = createClient<Database>(config.supabaseUrl, key, {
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
