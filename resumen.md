# Resumen del Proyecto

## Descripción General

Este proyecto es una aplicación web desarrollada con **Next.js 16**, **React 19**, **Stripe** y **Supabase** que implementa un flujo básico de comercio electrónico con pagos online.

La aplicación permite:

* Iniciar una compra desde una tienda simple.
* Crear una sesión de pago en Stripe.
* Procesar pagos mediante Checkout de Stripe.
* Registrar y consultar pedidos almacenados en Supabase.
* Actualizar automáticamente el estado de los pedidos mediante webhooks de Stripe.

---

# Arquitectura

## Frontend

Tecnologías principales:

* Next.js 16 (App Router)
* React 19
* Tailwind CSS 4

### Página principal

**Ruta:** `/`

Muestra una tienda mínima con un botón **Comprar**.

Al pulsarlo:

1. Se realiza una petición POST a `/api/checkout`.
2. Se crea una sesión de Stripe.
3. El usuario es redirigido al Checkout de Stripe.

---

## Backend

### API de Checkout

**Ruta:** `src/app/api/checkout/route.js`

Responsabilidades:

* Verificar que Stripe esté configurado.
* Crear una sesión de Checkout.
* Configurar:

  * Producto de prueba.
  * Precio: 20€ (2000 céntimos).
  * URLs de éxito y cancelación.
* Devolver la URL de Stripe al frontend.

---

# Integración con Stripe

## Configuración

Archivo:

```js
src/lib/stripe.js
```

Se crea una instancia de Stripe usando:

```env
STRIPE_SECRET_KEY
```

---

## Flujo de Pago

### 1. Creación del Checkout

El frontend solicita:

```http
POST /api/checkout
```

Stripe genera una sesión y devuelve:

```json
{
  "url": "https://checkout.stripe.com/..."
}
```

---

### 2. Pago Exitoso

Ruta:

```txt
/pago/exito
```

La página:

* Obtiene el `session_id`.
* Busca el pedido asociado en Supabase.
* Muestra el estado actual del pedido.

Estados posibles:

* pendiente
* completado

---

### 3. Pago Cancelado

Ruta:

```txt
/pago/cancel
```

Muestra un mensaje indicando que el pago no se completó.

---

# Integración con Supabase

## Cliente Supabase

Archivo:

```js
src/lib/supabase.js
```

Variables necesarias:

```env
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
```

La aplicación valida que ambas existan al arrancar.

---

## Base de Datos

Tabla principal:

```sql
pedidos
```

Campos:

| Campo             | Tipo        | Descripción            |
| ----------------- | ----------- | ---------------------- |
| id                | uuid        | Identificador único    |
| user_id           | uuid        | Usuario propietario    |
| stripe_session_id | text        | ID de la sesión Stripe |
| estado            | text        | Estado del pedido      |
| importe           | integer     | Importe en céntimos    |
| created_at        | timestamptz | Fecha de creación      |

---

## Seguridad (RLS)

Se habilita:

```sql
alter table pedidos enable row level security;
```

Política:

```sql
auth.uid() = user_id
```

Cada usuario solo puede consultar sus propios pedidos.

---

# Gestión de Pedidos

## Mis Pedidos

Ruta:

```txt
/mis-pedidos
```

Funcionalidades:

1. Obtiene el usuario autenticado.
2. Consulta los pedidos asociados.
3. Los ordena por fecha descendente.
4. Muestra:

* Importe
* Estado

Indicadores visuales:

* Verde → completado
* Rojo → pendiente

---

# Webhook de Stripe

Ubicación:

```txt
src/supabase/functions/stripe-webhook
```

Función Edge ejecutada en Supabase.

## Responsabilidades

### Validar firma del webhook

Utiliza:

```env
STRIPE_WEBHOOK_SECRET
```

---

### Procesar eventos

Evento soportado:

```txt
checkout.session.completed
```

Cuando se recibe:

```sql
UPDATE pedidos
SET estado = 'completado'
```

De esta forma el pedido queda sincronizado automáticamente con el pago real realizado en Stripe.

---

# Estructura Principal

```txt
src/
├── app/
│   ├── api/checkout/
│   ├── mis-pedidos/
│   ├── pago/
│   │   ├── exito/
│   │   └── cancel/
│   └── page.js
│
├── lib/
│   ├── stripe.js
│   └── supabase.js
│
└── supabase/
    └── functions/
        └── stripe-webhook/
```

---

# Variables de Entorno Requeridas

```env
STRIPE_SECRET_KEY=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

STRIPE_WEBHOOK_SECRET=
```

---

# Flujo Completo

```text
Usuario
   │
   ▼
Tienda (/)
   │
   ▼
POST /api/checkout
   │
   ▼
Stripe Checkout
   │
   ├── Pago correcto
   │      │
   │      ▼
   │  Webhook Stripe
   │      │
   │      ▼
   │  Supabase
   │      │
   │      ▼
   │ Estado = completado
   │
   ▼
Página de éxito
   │
   ▼
Consulta pedido
   │
   ▼
Muestra estado final
```

---

# Estado Actual del Proyecto

### Implementado

* Integración Stripe Checkout.
* Integración Supabase.
* Consulta de pedidos por usuario.
* Seguridad RLS.
* Webhook de actualización de pedidos.
* Página de éxito y cancelación.

### Mejoras Recomendadas

* Crear pedidos automáticamente antes de redirigir a Stripe.
* Asociar productos reales en lugar de un producto de prueba.
* Añadir autenticación completa.
* Gestionar errores y reintentos de webhook.
* Utilizar URLs de producción configurables mediante variables de entorno.
* Añadir panel de administración y gestión de pedidos.
* Implementar pruebas automáticas.
* Mejorar la experiencia visual con Tailwind CSS.

```
```
