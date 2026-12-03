import { useState } from "react";
import { MENU_CATEGORIES } from "@/data/elch";

export function CartaSection() {
  const [activeId, setActiveId] = useState<string>(MENU_CATEGORIES[0]?.id ?? "hamburguesas");
  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeId) ?? MENU_CATEGORIES[0];

  if (!activeCategory) return null;

  return (
    <section id="carta" className="paper-grain scroll-mt-20 border-b-2 border-ink bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 border-b-2 border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-poster text-4xl font-black tracking-tight text-ink sm:text-5xl">
              La carta<span className="animate-asterisk text-tomato" aria-hidden="true">*</span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Precios en pesos colombianos (COP). Escoge una categoría para ver ingredientes y valores.
            </p>
          </div>
        </div>

        <div
          className="classic-menu-separator mt-6 h-5 border-2 border-ink"
          aria-hidden="true"
          data-testid="carta-motif-separator"
        />

        <div
          role="tablist"
          aria-label="Categorías de la carta"
          className="mt-6 flex flex-wrap gap-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const selected = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                id={`tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveId(category.id)}
                className={`min-h-11 border-2 border-ink px-4 py-2 text-sm font-bold transition-[background-color,color,transform] duration-[180ms] active:translate-y-0.5 ${
                  selected
                    ? "bg-ink text-cream"
                    : "bg-card text-ink hover:bg-cream-deep active:bg-ink active:text-cream"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div
          key={activeCategory.id}
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.id}`}
          className="animate-panel-enter mt-8 overflow-hidden border-2 border-ink bg-card shadow-[6px_6px_0_0_var(--ink)]"
        >
          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-4">
              <h3 className="font-poster text-2xl font-black text-ink sm:text-3xl">
                {activeCategory.label}
              </h3>
              {activeCategory.note && (
                <p className="text-sm font-semibold text-tomato">{activeCategory.note}</p>
              )}
            </div>

            <ul className="divide-y divide-ink/25">
              {activeCategory.items.map((item) => (
                <li key={item.name} className="py-4 first:pt-5 last:pb-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-poster text-lg font-extrabold text-ink sm:text-xl">
                      {item.name}
                    </span>
                    <span className="font-poster shrink-0 text-lg font-black tabular-nums text-ink sm:text-xl">
                      {item.price}
                    </span>
                  </div>
                  {item.description && (
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}