import { BUSINESS, DELIVERY, PAYMENT_METHODS, type PaymentMethodId } from "./config";
import { lineTotal, lineUnitPrice, type CartLine, type Fulfillment } from "./cart";
import { clp } from "./format";

export type CheckoutData = {
  name: string;
  phone: string;
  fulfillment: Fulfillment;
  address: string;
  reference: string;
  payment: PaymentMethodId;
  cashFor: string;
  notes: string;
};

export function buildOrderMessage(
  lines: CartLine[],
  data: CheckoutData,
  subtotal: number,
  deliveryFee: number,
): string {
  const L: string[] = [];
  L.push(`*NUEVO PEDIDO — ${BUSINESS.name}*`);
  L.push("");
  L.push(`*Cliente:* ${data.name}`);
  L.push(`*Teléfono:* ${data.phone}`);
  L.push(
    data.fulfillment === "delivery"
      ? `*Entrega:* Delivery (${DELIVERY.etaDelivery})`
      : `*Entrega:* Retiro en local (${DELIVERY.etaPickup})`,
  );
  if (data.fulfillment === "delivery") {
    L.push(`*Dirección:* ${data.address}`);
    if (data.reference.trim()) L.push(`*Referencia:* ${data.reference}`);
  }
  L.push("");
  L.push("*── PEDIDO ──*");

  lines.forEach((line) => {
    L.push(`${line.qty}× ${line.name} — ${clp(lineTotal(line))}`);
    line.options.forEach((o) => {
      L.push(`   • ${o.choiceLabel}${o.price > 0 ? ` (+${clp(o.price)})` : ""}`);
    });
    if (line.note) L.push(`   ✎ ${line.note}`);
    if (line.qty > 1) L.push(`   (${clp(lineUnitPrice(line))} c/u)`);
  });

  L.push("");
  L.push(`Subtotal: ${clp(subtotal)}`);
  if (data.fulfillment === "delivery") {
    L.push(`Delivery: ${deliveryFee > 0 ? clp(deliveryFee) : "Gratis"}`);
  }
  L.push(`*TOTAL: ${clp(subtotal + deliveryFee)}*`);
  L.push("");

  const method = PAYMENT_METHODS.find((m) => m.id === data.payment);
  L.push(`*Pago:* ${method?.label ?? data.payment}`);
  if (data.payment === "efectivo" && data.cashFor.trim()) {
    L.push(`*Paga con:* ${data.cashFor}`);
  }
  if (data.notes.trim()) {
    L.push("");
    L.push(`*Comentarios:* ${data.notes}`);
  }

  return L.join("\n");
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
