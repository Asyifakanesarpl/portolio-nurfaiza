
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

console.log("URL:", url);
console.log("KEY:", key ? "TERBACA" : "KOSONG");

if (!url || !key) {
    console.error("SUPABASE URL ATAU KEY KOSONG");
} else {
    console.log("KONEKSI SUPABASE SIAP");
}

export const supabase = url && key
    ? createClient(url, key)
    : null;
