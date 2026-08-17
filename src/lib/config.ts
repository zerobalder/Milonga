/**
 * Configuración del negocio.
 * Todo lo editable por el cliente vive acá — sin tocar componentes.
 */

export const BUSINESS = {
  name: "Milonga",
  tagline: "Milanesas y sánguches al paso",
  claim: "Pan crocante, milanesa fina y todo recién hecho.",
  /** Número en formato internacional SIN + ni espacios. Ej: 56912345678 */
  whatsapp: "56912345678",
  phoneDisplay: "+56 9 1234 5678",
  address: "Av. Siempre Viva 1234, Santiago",
  mapsUrl: "https://maps.google.com/?q=Santiago+Chile",
  instagram: "https://instagram.com/",
  email: "hola@milonga.cl",
} as const;

export const HOURS = [
  { label: "Lunes a jueves", value: "12:00 – 22:00", days: [1, 2, 3, 4], open: 12, close: 22 },
  { label: "Viernes y sábado", value: "12:00 – 00:00", days: [5, 6], open: 12, close: 24 },
  { label: "Domingo", value: "13:00 – 21:00", days: [0], open: 13, close: 21 },
];

export const DELIVERY = {
  fee: 2500,
  freeFrom: 25000,
  minOrder: 6000,
  etaPickup: "15 – 20 min",
  etaDelivery: "35 – 50 min",
  zones: ["Providencia", "Ñuñoa", "Santiago Centro", "Las Condes"],
} as const;

export const PAYMENT_METHODS = [
  { id: "efectivo", label: "Efectivo", hint: "Paga al recibir" },
  { id: "transferencia", label: "Transferencia", hint: "Te enviamos los datos" },
  { id: "tarjeta", label: "Tarjeta", hint: "Máquina en la entrega" },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]["id"];
