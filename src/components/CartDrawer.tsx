"use client";

import { useEffect, useMemo, useState } from "react";
import { DELIVERY, PAYMENT_METHODS, type PaymentMethodId } from "@/lib/config";
import { lineTotal, useCart } from "@/lib/cart";
import { clp } from "@/lib/format";
import { buildOrderMessage, whatsappUrl, type CheckoutData } from "@/lib/whatsapp";
import {
  IconArrowLeft,
  IconBag,
  IconBike,
  IconCheck,
  IconClose,
  IconMinus,
  IconPlus,
  IconStore,
  IconTrash,
  IconWhatsApp,
} from "./Icons";

type Step = "cart" | "checkout" | "sent";

const EMPTY: CheckoutData = {
  name: "",
  phone: "",
  fulfillment: "delivery",
  address: "",
  reference: "",
  payment: "efectivo",
  cashFor: "",
  notes: "",
};

export function CartDrawer() {
  const {
    lines,
    count,
    subtotal,
    deliveryFee,
    total,
    fulfillment,
    setFulfillment,
    setQty,
    remove,
    clear,
    isOpen,
    closeCart,
  } = useCart();

  const [step, setStep] = useState<Step>("cart");
  const [data, setData] = useState<CheckoutData>(EMPTY);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (!isOpen) setTimeout(() => setStep(count > 0 ? "cart" : "cart"), 300);
  }, [isOpen, count]);

  // el toggle del carrito y el del checkout son el mismo estado
  useEffect(() => setData((d) => ({ ...d, fulfillment })), [fulfillment]);

  const errors = useMemo(() => {
    const e: Partial<Record<keyof CheckoutData, string>> = {};
    if (data.name.trim().length < 2) e.name = "Necesitamos tu nombre";
    if (data.phone.replace(/\D/g, "").length < 8) e.phone = "Teléfono incompleto";
    if (data.fulfillment === "delivery" && data.address.trim().length < 6)
      e.address = "Escribe calle, número y comuna";
    return e;
  }, [data]);

  const valid = Object.keys(errors).length === 0;
  const belowMin = subtotal > 0 && subtotal < DELIVERY.minOrder;

  function send() {
    setTouched(true);
    if (!valid) return;
    const msg = buildOrderMessage(lines, { ...data, fulfillment }, subtotal, deliveryFee);
    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
    setStep("sent");
  }

  if (!isOpen) return null;

  const set = <K extends keyof CheckoutData>(k: K, v: CheckoutData[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
      <div className="absolute inset-0 animate-fade bg-ink/45 backdrop-blur-[2px]" onClick={closeCart} />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Tu pedido"
        className="relative flex h-full w-full animate-slide-left flex-col bg-cream shadow-float sm:max-w-md"
      >
        {/* ── Encabezado ── */}
        <header className="flex items-center gap-3 border-b border-line bg-white px-4 py-3.5">
          {step === "checkout" ? (
            <button
              onClick={() => setStep("cart")}
              aria-label="Volver al carrito"
              className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-cream-deep"
            >
              <IconArrowLeft className="h-5 w-5" />
            </button>
          ) : (
            <span className="grid h-9 w-9 place-items-center rounded-full bg-cream-deep">
              <IconBag className="h-4.5 w-4.5" />
            </span>
          )}

          <div className="flex-1">
            <h2 className="font-display text-lg font-semibold leading-tight">
              {step === "cart" ? "Tu pedido" : step === "checkout" ? "Tus datos" : "¡Listo!"}
            </h2>
            {step !== "sent" && (
              <p className="text-xs text-muted">
                {count} {count === 1 ? "producto" : "productos"} ·{" "}
                {fulfillment === "delivery" ? DELIVERY.etaDelivery : DELIVERY.etaPickup}
              </p>
            )}
          </div>

          <button
            onClick={closeCart}
            aria-label="Cerrar"
            className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-cream-deep"
          >
            <IconClose className="h-5 w-5" />
          </button>
        </header>

        {/* ── Contenido ── */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {step === "sent" ? (
            <div className="flex h-full flex-col items-center justify-center px-8 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-leaf-soft text-leaf">
                <IconCheck className="h-9 w-9" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold">Pedido enviado</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Se abrió WhatsApp con el detalle. Envía el mensaje y te confirmamos el tiempo de
                entrega en un par de minutos.
              </p>
              <button
                onClick={() => {
                  clear();
                  setData(EMPTY);
                  setTouched(false);
                  setStep("cart");
                  closeCart();
                }}
                className="mt-8 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand"
              >
                Volver al menú
              </button>
            </div>
          ) : count === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-8 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-cream-deep text-muted">
                <IconBag className="h-8 w-8" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold">Todavía no hay nada</h3>
              <p className="mt-2 text-sm text-muted">
                Agrega una milanesa o un sánguche para empezar.
              </p>
              <button
                onClick={closeCart}
                className="mt-7 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
              >
                Ver el menú
              </button>
            </div>
          ) : step === "cart" ? (
            <div className="space-y-4 p-4">
              <FulfillmentToggle value={fulfillment} onChange={setFulfillment} />

              <ul className="space-y-2.5">
                {lines.map((line) => (
                  <li key={line.key} className="rounded-2xl border border-line bg-white p-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold leading-tight">{line.name}</p>
                        {line.options.length > 0 && (
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {line.options.map((o) => o.choiceLabel).join(" · ")}
                          </p>
                        )}
                        {line.note && (
                          <p className="mt-1 text-xs italic text-amber">“{line.note}”</p>
                        )}
                      </div>
                      <span className="shrink-0 text-sm font-extrabold tabular-nums">
                        {clp(lineTotal(line))}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-full border border-line p-0.5">
                        <button
                          onClick={() => setQty(line.key, line.qty - 1)}
                          aria-label="Quitar uno"
                          className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-cream-deep"
                        >
                          {line.qty === 1 ? (
                            <IconTrash className="h-3.5 w-3.5 text-brand" />
                          ) : (
                            <IconMinus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="w-5 text-center text-sm font-bold tabular-nums">
                          {line.qty}
                        </span>
                        <button
                          onClick={() => setQty(line.key, line.qty + 1)}
                          aria-label="Agregar uno"
                          className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-cream-deep"
                        >
                          <IconPlus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(line.key)}
                        className="text-xs font-semibold text-muted transition-colors hover:text-brand"
                      >
                        Quitar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {fulfillment === "delivery" && subtotal < DELIVERY.freeFrom && (
                <div className="rounded-2xl border border-dashed border-amber/50 bg-amber-soft p-3.5">
                  <p className="text-xs font-semibold text-ink">
                    Te faltan {clp(DELIVERY.freeFrom - subtotal)} para el delivery gratis.
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-amber transition-all duration-500"
                      style={{ width: `${Math.min(100, (subtotal / DELIVERY.freeFrom) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* ── Checkout ── */
            <div className="space-y-5 p-4">
              <FulfillmentToggle value={fulfillment} onChange={setFulfillment} />

              <Field label="Nombre y apellido" error={touched ? errors.name : undefined}>
                <input
                  value={data.name}
                  onChange={(e) => set("name", e.target.value)}
                  autoComplete="name"
                  placeholder="Carlos González"
                  className={inputCls(touched && !!errors.name)}
                />
              </Field>

              <Field label="Teléfono de contacto" error={touched ? errors.phone : undefined}>
                <input
                  value={data.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+56 9 1234 5678"
                  className={inputCls(touched && !!errors.phone)}
                />
              </Field>

              {fulfillment === "delivery" && (
                <>
                  <Field label="Dirección de entrega" error={touched ? errors.address : undefined}>
                    <input
                      value={data.address}
                      onChange={(e) => set("address", e.target.value)}
                      autoComplete="street-address"
                      placeholder="Calle 123, depto 4B, Ñuñoa"
                      className={inputCls(touched && !!errors.address)}
                    />
                  </Field>
                  <Field label="Referencia (opcional)">
                    <input
                      value={data.reference}
                      onChange={(e) => set("reference", e.target.value)}
                      placeholder="Portón negro, tocar timbre 4B"
                      className={inputCls(false)}
                    />
                  </Field>
                  <p className="-mt-2 text-xs text-muted">
                    Repartimos en {DELIVERY.zones.join(", ")}.
                  </p>
                </>
              )}

              <div>
                <p className="mb-2 text-sm font-bold">¿Cómo pagas?</p>
                <div className="grid grid-cols-3 gap-2">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => set("payment", m.id as PaymentMethodId)}
                      className={`rounded-2xl border p-3 text-left transition-all ${
                        data.payment === m.id
                          ? "border-brand bg-brand-soft"
                          : "border-line bg-white hover:border-ink/20"
                      }`}
                    >
                      <span className="block text-[13px] font-bold leading-tight">{m.label}</span>
                      <span className="mt-0.5 block text-[10px] leading-tight text-muted">
                        {m.hint}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {data.payment === "efectivo" && (
                <Field label="¿Con cuánto pagas? (para llevar vuelto)">
                  <input
                    value={data.cashFor}
                    onChange={(e) => set("cashFor", e.target.value)}
                    inputMode="numeric"
                    placeholder="$20.000"
                    className={inputCls(false)}
                  />
                </Field>
              )}

              <Field label="Comentarios para la cocina (opcional)">
                <textarea
                  value={data.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  rows={2}
                  maxLength={200}
                  placeholder="Ej: llegar después de las 21:00"
                  className={`${inputCls(false)} resize-none`}
                />
              </Field>
            </div>
          )}
        </div>

        {/* ── Pie con totales ── */}
        {count > 0 && step !== "sent" && (
          <footer className="border-t border-line bg-white p-4 pb-safe">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-ink-soft">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{clp(subtotal)}</dd>
              </div>
              {fulfillment === "delivery" && (
                <div className="flex justify-between text-ink-soft">
                  <dt>Delivery</dt>
                  <dd className={`tabular-nums ${deliveryFee === 0 ? "font-bold text-leaf" : ""}`}>
                    {deliveryFee === 0 ? "Gratis" : clp(deliveryFee)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between border-t border-line pt-2 text-base font-extrabold">
                <dt>Total</dt>
                <dd className="tabular-nums">{clp(total)}</dd>
              </div>
            </dl>

            {belowMin && (
              <p className="mt-3 rounded-xl bg-brand-soft px-3 py-2 text-xs font-semibold text-brand">
                El pedido mínimo es {clp(DELIVERY.minOrder)}.
              </p>
            )}

            {step === "cart" ? (
              <button
                onClick={() => setStep("checkout")}
                disabled={belowMin}
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-bold text-white transition-all hover:bg-brand active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continuar
              </button>
            ) : (
              <>
                <button
                  onClick={send}
                  disabled={belowMin}
                  className="mt-3.5 flex w-full items-center justify-center gap-2.5 rounded-full bg-leaf py-4 text-sm font-bold text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <IconWhatsApp className="h-5 w-5" />
                  Enviar pedido por WhatsApp
                </button>
                <p className="mt-2.5 text-center text-[11px] leading-relaxed text-muted">
                  Se abre WhatsApp con tu pedido escrito. Confirmas ahí y listo.
                </p>
              </>
            )}
          </footer>
        )}
      </aside>
    </div>
  );
}

function inputCls(hasError: boolean) {
  return `w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-ink/40 ${
    hasError ? "border-brand" : "border-line"
  }`;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-semibold text-brand">{error}</span>}
    </label>
  );
}

function FulfillmentToggle({
  value,
  onChange,
}: {
  value: "pickup" | "delivery";
  onChange: (v: "pickup" | "delivery") => void;
}) {
  const opts = [
    { id: "delivery" as const, label: "Delivery", eta: DELIVERY.etaDelivery, Icon: IconBike },
    { id: "pickup" as const, label: "Retiro", eta: DELIVERY.etaPickup, Icon: IconStore },
  ];
  return (
    <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream-deep p-1.5">
      {opts.map(({ id, label, eta, Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all ${
            value === id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
          }`}
        >
          <Icon className="h-4 w-4" />
          <span>{label}</span>
          <span className="text-[10px] font-medium text-muted">{eta}</span>
        </button>
      ))}
    </div>
  );
}
