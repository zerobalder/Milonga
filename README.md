# Milonga — web de pedidos

Sitio de venta de milanesas y sánguches con carrito y cierre de pedido por WhatsApp.
Next.js 16 (App Router) + TypeScript + Tailwind v4. Sin backend ni base de datos.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:3000
```

## Desplegar en Vercel

1. Subir el repo a GitHub.
2. En Vercel: *Add New → Project* → importar el repo.
3. No hay variables de entorno. Deploy y listo.

## Qué editar (todo sin tocar componentes)

| Archivo | Qué contiene |
|---|---|
| `src/lib/config.ts` | Número de WhatsApp, dirección, horarios, costo y mínimo de delivery, zonas, medios de pago |
| `src/lib/menu.ts` | Categorías, productos, precios y grupos de opciones (guarnición, pan, adicionales, salsas) |
| `src/app/globals.css` | Paleta de colores y tipografías (bloque `@theme`) |

### El número de WhatsApp

En `src/lib/config.ts`, formato internacional **sin `+` ni espacios**:

```ts
whatsapp: "56912345678",
```

### Agregar un producto

```ts
{
  id: "mila-nueva",              // único
  name: "Milanesa de la casa",
  description: "…",
  price: 8900,                   // entero, sin puntos
  categoryId: "milanesas",       // milanesas | sanguches | extras
  art: "milanesa",               // ilustración de respaldo
  image: "/menu/mila-nueva.jpg", // opcional, cuando haya foto
  badge: "nuevo",                // opcional: top | nuevo | veggie | picante
  optionGroups: ["guarnicion", "adicionales"],
}
```

## Fotos

Mientras no hay fotos se muestran ilustraciones SVG generadas por categoría
(`src/components/FoodArt.tsx`). Al cargar fotos reales:

1. Dejarlas en `public/menu/` (recomendado 1200×900, WebP, < 200 KB).
2. Setear `image` en cada producto de `src/lib/menu.ts`.
3. Cambiar `<FoodArt>` por `<Image>` de `next/image` en `Menu.tsx`, `ProductSheet.tsx` y `Hero.tsx`.

## Cómo funciona el pedido

El carrito vive en memoria (React Context, `src/lib/cart.tsx`). Al confirmar,
`src/lib/whatsapp.ts` arma un mensaje de texto con el detalle, los adicionales,
las notas y el total, y abre `wa.me` con ese texto precargado. El cliente solo
aprieta enviar.

## Pendientes conocidos

- El carrito se pierde al recargar la página (falta persistencia).
- No hay validación de horario de atención: se puede pedir fuera de horario.
- Sin pago online. Si más adelante se suma Webpay / Mercado Pago / Flow hay que
  agregar una API route y un backend mínimo.
- Falta panel de administración: hoy el menú se edita en código.
