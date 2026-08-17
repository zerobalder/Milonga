"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { clp } from "@/lib/format";
import { BADGE_LABEL, CATEGORIES, PRODUCTS, type Product } from "@/lib/menu";
import { FoodArt } from "./FoodArt";
import { IconPlus, IconSearch } from "./Icons";

const BADGE_STYLE: Record<NonNullable<Product["badge"]>, string> = {
  top: "bg-amber-soft text-amber",
  nuevo: "bg-brand-soft text-brand",
  veggie: "bg-leaf-soft text-leaf",
  picante: "bg-brand-soft text-brand",
};

function ProductCard({ product }: { product: Product }) {
  const { openProduct } = useCart();
  const configurable = (product.optionGroups?.length ?? 0) > 0;

  return (
    <button
      onClick={() => openProduct(product.id)}
      className="group flex w-full items-stretch gap-3 rounded-2xl border border-line bg-white p-3 text-left transition-all hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-card active:scale-[0.99] sm:flex-col sm:gap-0 sm:overflow-hidden sm:rounded-3xl sm:p-0"
    >
      {/* Imagen: derecha en móvil (patrón app de pedidos), arriba en escritorio */}
      <div className="order-2 h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:order-none sm:h-44 sm:w-full sm:rounded-none">
        <FoodArt
          art={product.art}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.06]"
        />
      </div>

      <div className="order-1 flex min-w-0 flex-1 flex-col sm:order-none sm:p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <h3 className="text-[15px] font-bold leading-tight sm:text-base">{product.name}</h3>
          {product.badge && (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${BADGE_STYLE[product.badge]}`}
            >
              {BADGE_LABEL[product.badge]}
            </span>
          )}
        </div>

        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2.5">
          <span className="text-base font-extrabold tracking-tight sm:text-lg">
            {clp(product.price)}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-cream-deep px-3 py-1.5 text-xs font-bold text-ink transition-colors group-hover:bg-brand group-hover:text-white">
            <IconPlus className="h-3.5 w-3.5" />
            {configurable ? "Armar" : "Agregar"}
          </span>
        </div>
      </div>
    </button>
  );
}

export function Menu() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const [query, setQuery] = useState("");
  const navRef = useRef<HTMLDivElement>(null);
  const searching = query.trim().length > 0;

  useEffect(() => {
    if (searching) return;
    const sections = CATEGORIES.map((c) => document.getElementById(`cat-${c.id}`)).filter(
      Boolean,
    ) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id.replace("cat-", ""));
      },
      { rootMargin: "-140px 0px -65% 0px", threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [searching]);

  // mantiene el chip activo a la vista en móvil
  useEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [active]);

  const results = searching
    ? PRODUCTS.filter((p) =>
        (p.name + " " + p.description).toLowerCase().includes(query.trim().toLowerCase()),
      )
    : [];

  return (
    <section id="menu" className="relative">
      {/* Nav de categorías sticky */}
      <div className="sticky top-16 z-30 border-y border-line bg-cream/90 backdrop-blur-xl md:top-20">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 md:px-6">
          <div ref={navRef} className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
            {CATEGORIES.map((c) => (
              <a
                key={c.id}
                data-cat={c.id}
                href={`#cat-${c.id}`}
                onClick={() => {
                  setQuery("");
                  setActive(c.id);
                }}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  active === c.id && !searching
                    ? "bg-ink text-white"
                    : "bg-white text-ink-soft ring-1 ring-line hover:bg-cream-deep"
                }`}
              >
                <span aria-hidden>{c.emoji}</span>
                {c.short}
              </a>
            ))}
          </div>

          <div className="relative hidden sm:block">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar…"
              aria-label="Buscar en el menú"
              className="w-40 rounded-full border border-line bg-white py-2 pl-9 pr-3 text-sm outline-none transition-all placeholder:text-muted focus:w-56 focus:border-ink/30"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 md:px-6 md:pb-28 md:pt-12">
        {searching ? (
          <>
            <h2 className="font-display text-2xl font-semibold">
              {results.length} resultado{results.length === 1 ? "" : "s"} para “{query}”
            </h2>
            {results.length === 0 && (
              <p className="mt-3 text-sm text-muted">
                No encontramos eso.{" "}
                <button onClick={() => setQuery("")} className="font-semibold text-brand underline">
                  Ver todo el menú
                </button>
              </p>
            )}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        ) : (
          CATEGORIES.map((cat) => (
            <div key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-36 pt-4 first:pt-0 md:pt-8">
              <div className="mb-5 md:mb-7">
                <h2 className="font-display text-[1.7rem] font-semibold tracking-tight md:text-4xl">
                  {cat.name}
                </h2>
                <p className="mt-1 max-w-xl text-sm text-muted md:text-base">{cat.description}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {PRODUCTS.filter((p) => p.categoryId === cat.id).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
