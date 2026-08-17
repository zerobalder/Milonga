"use client";

import { BUSINESS, DELIVERY } from "@/lib/config";
import { FoodArt } from "./FoodArt";
import { IconBike, IconClock, IconStore, IconWhatsApp } from "./Icons";

const PROOF = [
  { icon: IconStore, title: "Retiro en local", value: DELIVERY.etaPickup },
  { icon: IconBike, title: "Delivery", value: DELIVERY.etaDelivery },
  { icon: IconClock, title: "Hecho al momento", value: "Nada precocinado" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-[420px] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(50% 60% at 20% 50%, #FFE0B8 0%, transparent 70%), radial-gradient(40% 60% at 80% 40%, #FFD9DC 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-6 pt-8 md:px-6 md:pb-16 md:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-soft shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
              </span>
              Abierto ahora · pedidos online
            </span>

            <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.03] tracking-tight md:text-6xl">
              Milanesas y sánguches
              <span className="block text-brand">como los de antes.</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft md:text-lg">
              {BUSINESS.claim} Armá tu pedido en dos minutos y lo confirmamos por WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_-10px_rgba(215,38,61,.8)] transition-all hover:bg-brand-dark hover:shadow-[0_14px_36px_-10px_rgba(215,38,61,.9)] active:scale-95"
              >
                Ver el menú
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-ink/25 hover:bg-cream-deep active:scale-95"
              >
                <IconWhatsApp className="h-[18px] w-[18px] text-leaf" />
                Escribir por WhatsApp
              </a>
            </div>

            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-3">
              {PROOF.map(({ icon: Icon, title, value }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-line bg-white/70 p-3.5 md:p-4"
                >
                  <Icon className="h-5 w-5 text-brand" />
                  <dt className="mt-2 text-[11px] font-medium uppercase tracking-wide text-muted">
                    {title}
                  </dt>
                  <dd className="text-[13px] font-bold leading-tight md:text-sm">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Composición visual — se reemplaza por fotos reales */}
          <div className="relative hidden h-[420px] md:block">
            <div className="absolute right-4 top-0 h-64 w-64 rotate-3 overflow-hidden rounded-[2rem] border-4 border-white shadow-float">
              <FoodArt art="milanesa" className="h-full w-full" />
            </div>
            <div className="absolute bottom-8 left-0 h-52 w-52 -rotate-6 overflow-hidden rounded-[1.75rem] border-4 border-white shadow-float">
              <FoodArt art="sandwich" className="h-full w-full" />
            </div>
            <div className="absolute bottom-0 right-16 h-36 w-36 rotate-12 overflow-hidden rounded-3xl border-4 border-white shadow-float">
              <FoodArt art="papas" className="h-full w-full" />
            </div>
            <div className="absolute right-0 top-56 rounded-2xl border border-line bg-white px-4 py-3 shadow-card">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted">
                Más pedido
              </p>
              <p className="text-sm font-bold">Milanesa Napolitana</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
