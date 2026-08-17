import { BUSINESS, DELIVERY, HOURS } from "@/lib/config";
import { IconPin, IconWhatsApp } from "./Icons";

export function Footer() {
  return (
    <footer id="local" className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-base font-black text-white">
                M
              </span>
              <span className="font-display text-2xl font-semibold">{BUSINESS.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              {BUSINESS.claim}
            </p>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-leaf px-5 py-3 text-sm font-bold text-white transition-all hover:brightness-110"
            >
              <IconWhatsApp className="h-[18px] w-[18px]" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-cream/40">
              Horarios
            </h3>
            <dl className="mt-5 space-y-3">
              {HOURS.map((h) => (
                <div key={h.label} className="flex justify-between gap-4 text-sm">
                  <dt className="text-cream/60">{h.label}</dt>
                  <dd className="font-semibold tabular-nums">{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-cream/40">
              Dónde estamos
            </h3>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-start gap-2.5 text-sm transition-colors hover:text-amber"
            >
              <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
              <span>{BUSINESS.address}</span>
            </a>
            <p className="mt-4 text-sm text-cream/60">
              Delivery en {DELIVERY.zones.join(", ")}.
            </p>
            <p className="mt-1 text-sm text-cream/60">
              Envío gratis sobre ${DELIVERY.freeFrom.toLocaleString("es-CL")}.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.
          </p>
          <p>Precios en pesos chilenos, IVA incluido.</p>
        </div>
      </div>
    </footer>
  );
}
