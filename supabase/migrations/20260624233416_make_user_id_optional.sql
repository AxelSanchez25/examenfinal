CREATE TABLE public.pedidos (id uuid DEFAULT extensions.uuid_generate_v4() NOT NULL, user_id uuid, stripe_session_id text NOT NULL, estado text DEFAULT 'pendiente'::text, importe integer NOT NULL, created_at timestamp with time zone DEFAULT now());
ALTER TABLE public.pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pedidos ADD CONSTRAINT pedidos_pkey PRIMARY KEY (id);
ALTER TABLE public.pedidos ADD CONSTRAINT pedidos_stripe_session_id_key UNIQUE (stripe_session_id);
ALTER TABLE public.pedidos ADD CONSTRAINT pedidos_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id);
GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON public.pedidos TO anon;
GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON public.pedidos TO authenticated;
GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON public.pedidos TO service_role;
CREATE POLICY "Usuarios ven sus propios pedidos" ON public.pedidos FOR SELECT USING ((auth.uid() = user_id));
