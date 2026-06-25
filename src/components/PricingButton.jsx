"use client";

import { useState } from "react";

export default function PricingButton({ priceId, label, userId }) {
    const [loading, setLoading] = useState(false);

    // En tu PricingButton.jsx
    const handleSubscribe = async () => {
        setLoading(true);
        try {
            // APUNTAMOS A LA RUTA LOCAL DE TU NEXT.JS
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    priceId,
                    userId,
                    successUrl: `${window.location.origin}/dashboard`
                }),
            });

            const { url } = await response.json();
            if (url) window.location.href = url;
        } catch (err) {
            console.error(err);
            alert("Error al suscribirse");
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleSubscribe}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
        >
            {loading ? "Cargando..." : label}
        </button>
    );
}