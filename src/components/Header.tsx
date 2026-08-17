"use client";

import { useEffect, useState } from "react";
import { BUSINESS, DELIVERY } from "@/lib/config";
import { useCart } from "@/lib/cart";
import { clp } from "@/lib/format";
import { IconBag, IconClock, IconPin } from "./Icons";

export function Header() {
  const { count, subtotal, openCart, pulse } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pulse === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [pulse]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "border-line bg-cream/85 backdrop-blur-xl"
          : "border-transparent bg-cream"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 md:h-20 md:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-base font-black text-white md:h-10 md:w-10">
            M
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-semibold tracking-tight md:text-2xl">
              {BUSINESS.name}
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] text-muted md:block">
              {BUSINESS.tagline}
            </span>
          </span>
        </a>

        <nav className="ml-6 hidden items-center gap-1 lg:flex">
          {[
            { href: "#menu", label: "Menú" },
            { href: "#como-funciona", label: "Cómo pedir" },
            { href: "#local", label: "El local" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-cream-deep hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:gap-3">
          <div className="hidden items-center gap-4 pr-1 text-xs text-muted xl:flex">
            <span className="flex items-center gap-1.5">
              <IconClock className="h-4 w-4" /> Hoy 12:00 – 22:00
            </span>
            <span className="flex items-center gap-1.5">
              <IconPin className="h-4 w-4" /> {DELIVERY.etaDelivery}
            </span>
          </div>

          <button
            onClick={openCart}
            aria-label={`Abrir carrito, ${count} productos`}
            className={`group relative flex items-center gap-2.5 rounded-full bg-ink py-2.5 pl-3.5 pr-4 text-sm font-semibold text-white transition-all hover:bg-brand active:scale-95 ${
              bump ? "scale-105" : ""
            }`}
          >
            <IconBag className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">
              {count > 0 ? clp(subtotal) : "Carrito"}
            </span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber px-1.5 text-[11px] font-bold text-ink ring-2 ring-cream">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
