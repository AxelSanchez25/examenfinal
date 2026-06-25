
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';

export default function ExitoPage({ searchParams }) {
  const [estado, setEstado] = useState('Procesando...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargarPedido() {
      const params = new URLSearchParams(window.location.search);
      const session_id = params.get('session_id');

      if (!session_id) {
        setEstado('completado');
        setLoading(false);
        return;
      }

      const { data: pedido } = await supabase
        .from('pedidos')
        .select('*')
        .eq('stripe_session_id', session_id)
        .single();

      if (pedido) {
        setEstado(pedido.estado);
      }

      setLoading(false);

      // Suscripción Realtime
      const channel = supabase
        .channel('pedidos-realtime')
        .on(
          'postgres_changes',
          {
            event: 'UPDATE',
            schema: 'public',
            table: 'pedidos',
          },
          (payload) => {
            if (
              payload.new.stripe_session_id === session_id
            ) {
              setEstado(payload.new.estado);
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }

    cargarPedido();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8 text-center">

        <h1 className="text-xs tracking-[0.4em] uppercase text-gray-500 font-light">
          Estado del Pedido
        </h1>

        <div className="py-8 border-t border-b border-white/10">
          {loading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-4 w-24 bg-white/10 mx-auto rounded"></div>
            </div>
          ) : (
            <p className="text-xl font-light tracking-wide text-gray-300">
              Tu pago ha sido <span className="text-white font-semibold block mt-2 text-2xl">{estado}</span>
            </p>
          )}
        </div>

        {/* Indicador de estado visual (opcional) */}
        {!loading && (
          <div className="flex justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-widest text-gray-600">Conectado</span>
          </div>
        )}
      </div>
    </div>
  );
}

