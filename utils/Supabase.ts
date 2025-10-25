import { createClient } from "@supabase/supabase-js";
import {NEXT_PUBLIC_SUPABASE_URL , NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY} from "@env"
const url = NEXT_PUBLIC_SUPABASE_URL;
const key =  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!url || !key) {
  console.error("Missing Supabase environment variables!");
}

export const Supabase = createClient(url, key);
