"use client";

import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { clp, plus } from "@/lib/format";
import { BADGE_LABEL, OPTION_GROUPS } from "@/lib/menu";
import { FoodArt } from "./FoodArt";
import { IconCheck, IconClose, IconMinus, IconPlus } from "./Icons";

export function ProductSheet() {
  const { activeProduct, closeProduct, add, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [selections, setSelections] = useState<Record<string, string[]>>({});

  const groups = useMemo(
    () => (activeProduct?.optionGroups ?? []).map((id) => OPTION_GROUPS[id]).filter(Boolean),
    [activeProduct],
  );

  // Reinicia el estado y preselecciona la primera opción de cada grupo obligatorio
  useEffect(() => {
    if (!activeProduct) return;
    setQty(1);
    setNote("");
    const initial: Record<string, string[]> = {};
    for (const gid of activeProduct.optionGroups ?? []) {
      const g = OPTION_GROUPS[gid];
      if (g?.type === "single") initial[gid] = [g.choices[0].id];
      else initial[gid] = [];
    }
    setSelections(initial);
  }, [activeProduct]);

  // Bloquea el scroll de fondo mientras la hoja está abierta
  useEffect(() => {
    if (!activeProduct) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeProduct();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeProduct, closeProduct]);

  if (!activeProduct) return null;

  const extra = groups.reduce((sum, g) => {
    return (
      sum +
      (selections[g.id] ?? []).reduce(
        (s, cid) => s + (g.choices.find((c) => c.id === cid)?.price ?? 0),
        0,
      )
    );
  }, 0);
  const total = (activeProduct.price + extra) * qty;

  function toggle(groupId: string, choiceId: string, type: "single" | "multi", max?: number) {
    setSelections((prev) => {
      const current = prev[groupId] ?? [];
      if (type === "single") return { ...prev, [groupId]: [choiceId] };
      if (current.includes(choiceId))
        return { ...prev, [groupId]: current.filter((c) => c !== choiceId) };
      if (max && current.length >= max) return prev;
      return { ...prev, [groupId]: [...current, choiceId] };
    });
  }

  function handleAdd() {
    add(activeProduct!, selections, qty, note);
    closeProduct();
    openCart();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center overflow-hidden sm:items-center sm:p-6">
      <div
        className="absolute inset-0 animate-fade bg-ink/45 backdrop-blur-[2px]"
        onClick={closeProduct}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={activeProduct.name}
        /* max-h-full = 100% del contenedor fixed (viewport real).
           Evita dvh/vh, que se calculan mal dentro de iframes. */
        className="relative flex max-h-full w-full animate-sheet flex-col overflow-hidden rounded-t-[28px] bg-white shadow-float sm:max-w-lg sm:animate-rise sm:rounded-3xl"
      >
        {/* agarradera móvil */}
        <div className="absolute left-1/2 top-2.5 z-10 h-1.5 w-11 -translate-x-1/2 rounded-full bg-white/70 sm:hidden" />

        <button
          onClick={closeProduct}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition-transform active:scale-90"
        >
          <IconClose className="h-4.5 w-4.5" />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <FoodArt art={activeProduct.art} className="h-44 w-full sm:h-52" />

          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold leading-tight">
                  {activeProduct.name}
                </h2>
                {activeProduct.badge && (
                  <span className="mt-1.5 inline-block rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber">
                    {BADGE_LABEL[activeProduct.badge]}
                  </span>
                )}
              </div>
              <span className="shrink-0 text-xl font-extrabold">{clp(activeProduct.price)}</span>
            </div>

            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
              {activeProduct.description}
            </p>

            {groups.map((g) => {
              const chosen = selections[g.id] ?? [];
              return (
                <fieldset key={g.id} className="mt-7">
                  <legend className="mb-3 flex w-full items-center justify-between">
                    <span className="text-[15px] font-bold">{g.label}</span>
                    <span className="rounded-full bg-cream-deep px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-muted">
                      {g.type === "single"
                        ? "Elige 1"
                        : g.max
                          ? `Hasta ${g.max}`
                          : "Opcional"}
                    </span>
                  </legend>

                  <div className="space-y-2">
                    {g.choices.map((c) => {
                      const on = chosen.includes(c.id);
                      return (
                        <label
                          key={c.id}
                          className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition-all ${
                            on
                              ? "border-brand bg-brand-soft"
                              : "border-line bg-white hover:border-ink/20"
                          }`}
                        >
                          <input
                            type={g.type === "single" ? "radio" : "checkbox"}
                            name={g.id}
                            checked={on}
                            onChange={() => toggle(g.id, c.id, g.type, g.max)}
                            className="sr-only"
                          />
                          <span
                            className={`grid h-5 w-5 shrink-0 place-items-center border-2 transition-all ${
                              g.type === "single" ? "rounded-full" : "rounded-md"
                            } ${on ? "border-brand bg-brand text-white" : "border-line"}`}
                          >
                            {on && <IconCheck className="h-3 w-3" />}
                          </span>
                          <span className="flex-1 text-sm font-medium">{c.label}</span>
                          <span
                            className={`text-xs font-bold ${c.price > 0 ? "text-ink" : "text-muted"}`}
                          >
                            {plus(c.price)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}

            <div className="mt-7">
              <label htmlFor="nota" className="mb-2 block text-[15px] font-bold">
                ¿Algo especial?
              </label>
              <textarea
                id="nota"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                maxLength={140}
                placeholder="Ej: sin tomate, cortada por la mitad…"
                className="w-full resize-none rounded-2xl border border-line bg-cream/60 p-3.5 text-sm outline-none transition-colors placeholder:text-muted focus:border-ink/30 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Barra de acción fija */}
        <div className="flex items-center gap-3 border-t border-line bg-white p-4 pb-safe sm:p-5">
          <div className="flex items-center gap-1 rounded-full border border-line p-1">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty === 1}
              aria-label="Quitar uno"
              className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-cream-deep disabled:opacity-30"
            >
              <IconMinus className="h-4 w-4" />
            </button>
            <span className="w-6 text-center text-sm font-bold tabular-nums">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              aria-label="Agregar uno"
              className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-cream-deep"
            >
              <IconPlus className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className="flex flex-1 items-center justify-between rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-brand-dark active:scale-[0.98]"
          >
            <span>Agregar al pedido</span>
            <span className="tabular-nums">{clp(total)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
