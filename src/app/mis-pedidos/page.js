import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export default async function MisPedidos() {
  // 1. Obtener cookies de forma asíncrona
  const cookieStore = await cookies()

  // 2. Crear el cliente SSR
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
      },
    }
  )

  // 3. Obtener el usuario
  const {
    data: { user }
  } = await supabase.auth.getUser()

  // Manejo de caso en que no haya usuario (opcional pero recomendado)
  if (!user) {
    return <div>No has iniciado sesión.</div>
  }

  // 4. Consulta a la base de datos
  const { data: pedidos } = await supabase
    .from('pedidos')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', {
      ascending: false
    })

  return (
    <div>
      {pedidos?.map(p => (
        <div key={p.id} style={{ color: p.estado === 'completado' ? 'green' : 'red' }}>
          Importe: {p.importe / 100} € - Estado: {p.estado}
        </div>
      ))}
    </div>
  )
}