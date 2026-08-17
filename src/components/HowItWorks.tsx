const STEPS = [
  {
    n: "01",
    title: "Armá tu pedido",
    text: "Elegí milanesas, sánguches y adicionales. El total se actualiza a medida que sumás.",
  },
  {
    n: "02",
    title: "Completá tus datos",
    text: "Retiro o delivery, dirección y forma de pago. Tres campos, nada más.",
  },
  {
    n: "03",
    title: "Confirmá por WhatsApp",
    text: "Se abre el chat con el pedido ya escrito. Lo enviás y te confirmamos el tiempo.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="max-w-lg">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Cómo pedir</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Tres pasos y estamos cocinando.
          </h2>
        </div>

        <ol className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="relative rounded-3xl border border-line bg-cream p-6 md:p-7"
            >
              <span className="font-display text-4xl font-semibold text-cream-deep md:text-5xl">
                {s.n}
              </span>
              <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
