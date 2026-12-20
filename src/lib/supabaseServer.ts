import { createClient, SupabaseClient } from "@supabase/supabase-js";

export interface SupabaseServerResult {
  client: SupabaseClient | null;
  missing: string[];
  reason?: string;
}

/**
 * Server-only Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 * Must NEVER be imported in any client component.
 */
export function getSupabaseServerClient(): SupabaseServerResult {
  if (typeof window !== "undefined") {
    throw new Error("supabaseServer must only be used on the server.");
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";

  const missing: string[] = [];
  if (!url) missing.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!serviceRoleKey) missing.push("SUPABASE_SERVICE_ROLE_KEY");

  if (missing.length > 0) {
    return {
      client: null,
      missing,
      reason: `Missing required server environment variable(s): ${missing.join(", ")}`,
    };
  }

  if (!/^https:\/\/[a-zA-Z0-9-]+\.supabase\.co\/?$/.test(url)) {
    return {
      client: null,
      missing: ["NEXT_PUBLIC_SUPABASE_URL"],
      reason:
        "NEXT_PUBLIC_SUPABASE_URL does not look like a valid https://<project-ref>.supabase.co URL.",
    };
  }

  const client = createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return { client, missing: [] };
}
