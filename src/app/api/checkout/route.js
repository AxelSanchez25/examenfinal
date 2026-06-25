import { stripe } from '../../../lib/stripe';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    console.log("Iniciando creación de sesión...");
    
    // Verificación de Stripe
    if (!stripe) {
      console.error("Stripe no está inicializado");
      return NextResponse.json({ error: "Stripe no inicializado" }, { status: 500 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: { name: 'Pedido de prueba' },
          unit_amount: 2000
        },
        quantity: 1
      }],
      success_url: 'http://localhost:3000/pago/exito',
      cancel_url: 'http://localhost:3000/pago/cancel',
    });

    console.log("Sesión creada exitosamente:", session.id);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("ERROR DETALLADO EN API:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}