import "server-only";

import { createClient } from "@supabase/supabase-js";
import { getSupabaseAnonKey, getSupabaseUrl } from "@/lib/supabase/env";

export function getSupabaseServerClient() {
  return createClient(getSupabaseUrl(), getSupabaseAnonKey());
}
