import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import Stripe from "https://esm.sh/stripe?target=deno";

const stripe = new Stripe(
  Deno.env.get("STRIPE_SECRET_KEY"),
  {
    apiVersion: "2023-10-16"
  }
);

const supabase = createClient(
  Deno.env.get("SUPABASE_URL"),
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") // Cambiado a Service Role
);

serve(async (req) => {
  const signature = req.headers.get("stripe-signature");
  const body = await req.text();
  let event;

  try {
    event = await stripe.webhooks.constructEvent(body, signature, Deno.env.get('STRIPE_WEBHOOK_SECRET'));
  } catch (err) {
    return new Response("Firma inválida", { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    await supabase.from('pedidos')
      .update({ estado: 'completado' })
      .eq('stripe_session_id', event.data.object.id);
  }

  return new Response("OK", { status: 200 });
});