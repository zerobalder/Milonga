"use client";

import { useCart } from "@/lib/cart";
import { clp } from "@/lib/format";
import { IconBag, IconChevron } from "./Icons";

export function MobileCartBar() {
  const { count, subtotal, openCart, isOpen, activeProduct } = useCart();
  if (count === 0 || isOpen || activeProduct) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 animate-rise px-3 pb-safe sm:hidden">
      <button
        onClick={openCart}
        className="flex w-full items-center gap-3 rounded-2xl bg-ink px-4 py-3.5 text-white shadow-float active:scale-[0.98]"
      >
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/12">
          <IconBag className="h-4.5 w-4.5" />
          <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-amber px-1 text-[11px] font-bold text-ink">
            {count}
          </span>
        </span>
        <span className="flex-1 text-left">
          <span className="block text-[11px] font-medium uppercase tracking-wide text-white/60">
            Ver mi pedido
          </span>
          <span className="block text-[15px] font-bold tabular-nums">{clp(subtotal)}</span>
        </span>
        <IconChevron className="h-5 w-5 text-white/70" />
      </button>
    </div>
  );
}
