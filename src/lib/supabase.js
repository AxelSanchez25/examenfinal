import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

// Depuración: Si esto imprime "undefined" en tu terminal, ahí está el problema
if (!supabaseUrl || !supabaseKey) {
  console.error("ERROR: Variables de entorno de Supabase no encontradas.");
  console.error("URL:", supabaseUrl);
  console.error("KEY:", supabaseKey);
  throw new Error("Faltan las variables de entorno de Supabase en .env.local");
}

export const supabase = createClient(supabaseUrl, supabaseKey)