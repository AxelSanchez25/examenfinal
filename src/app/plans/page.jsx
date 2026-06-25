import PricingButton from "@/components/PricingButton";
import Stripe from "stripe";


async function loadPrices() {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    // Añadimos expand para obtener el nombre del producto
    const prices = await stripe.prices.list({
        active: true,
        expand: ['data.product'] 
    });
    return prices.data;
}

async function PricingPage() {
    const prices = await loadPrices()
    console.log(prices)
    

  return (
        <div className="grid md:grid-cols-3 gap-8 p-10">
            {prices.map((price) => (
                <div key={price.id} className="border p-8 rounded-2xl bg-gray-900 shadow-xl">
                    {/* Ahora esto mostrará el nombre real que pusiste en Stripe */}
                    <h2 className="text-2xl font-semibold mb-4">
                        {price.product.name}
                    </h2>
                    
                    <p className="text-4xl font-bold mb-6">
                        {price.unit_amount / 100}€
                    </p>
                    
                    <PricingButton 
                        priceId={price.id} 
                        label="Suscribirse" 
                    />
                </div>
            ))}
        </div>
    );
}

export default PricingPage