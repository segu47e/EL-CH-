import { useEffect, useRef, useState } from "react";

export function ElChLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const classes =
    size === "lg"
      ? "text-4xl sm:text-5xl"
      : size === "sm"
        ? "text-2xl"
        : "text-3xl";

  return (
    <span className={`font-poster inline-flex items-baseline leading-none tracking-tight text-ink ${classes}`}>
      <span className="mr-1 text-[0.46em] font-semibold italic">el</span>
      <span className="font-black tracking-[-0.04em]">CH</span>
      <span className="animate-asterisk ml-0.5 text-[0.88em] font-black text-tomato" aria-hidden="true">
        *
      </span>
    </span>
  );
}

export function ClassicBurgerPoster() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="relative mx-auto w-full max-w-md border-2 border-ink bg-card shadow-[8px_8px_0_0_var(--ink)]">
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-3 border-b-2 border-ink pb-3">
          <div>
            <p className="font-poster text-2xl font-black leading-none tracking-tight text-ink sm:text-3xl">
              Classic Burger
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Pan pretzel · 150 g res
            </p>
          </div>
          <p className="font-poster shrink-0 bg-tomato px-3 py-1.5 text-xl font-black leading-none text-accent-foreground sm:text-2xl">
            $29.000
          </p>
        </div>

        <div
          ref={frameRef}
          className="classic-photo-frame my-5 border-2 border-ink p-2.5 sm:p-3"
          data-motif-frame
          data-motif-revealed={revealed ? "true" : "false"}
        >
          <div className="relative z-10 border-2 border-ink bg-cream p-2 sm:p-3">
            <div className="relative aspect-[336/252] overflow-hidden">
              {/* Show the photo area of the original 418 × 720 menu page. */}
              <img
                src="/subida-b9e2408e.png"
                alt="Classic Burger de El CH* con pan pretzel, cheddar, tocineta y lechuga"
                width={418}
                height={720}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="absolute h-auto max-w-none"
                style={{ width: "124.405%", left: "-11.905%", top: "-145.635%" }}
                data-testid="classic-burger-photo"
              />
            </div>
          </div>
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-ink pt-3 text-xs text-muted-foreground">
          <span>Cheddar, tocineta, cebolla caramelizada y salsas de la casa.</span>
          <span className="shrink-0 font-semibold text-ink">Foto oficial · carta, pág. 3</span>
        </figcaption>
      </div>
    </figure>
  );
}

export function MascotaElCH() {
  return (
    <div className="animate-mascota-enter w-28 shrink-0 sm:w-44">
      <div className="relative aspect-square">
        <img
          src="/mascota-elch.png"
          alt="Mascota de El CH*, el personaje con forma de asterisco sosteniendo una hamburguesa y una bebida"
          decoding="async"
          className="animate-mascota-float h-full w-full object-contain"
        />
      </div>
    </div>
  );
}

export function IlustracionPapas() {
  return (
    <svg viewBox="0 0 260 190" className="h-auto w-full" role="img" aria-label="Ilustración editorial de papas a la francesa con toppings">
      <rect x="20" y="18" width="220" height="154" fill="var(--cream)" stroke="var(--ink)" strokeWidth="3.5" />
      {/* Papas */}
      <rect x="74" y="42" width="16" height="68" rx="4" transform="rotate(-10 74 42)" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="3.5" />
      <rect x="102" y="34" width="16" height="74" rx="4" transform="rotate(-3 102 34)" fill="var(--cream-deep)" stroke="var(--ink)" strokeWidth="3.5" />
      <rect x="130" y="36" width="16" height="72" rx="4" transform="rotate(4 130 36)" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="3.5" />
      <rect x="158" y="44" width="16" height="66" rx="4" transform="rotate(11 158 44)" fill="var(--cream-deep)" stroke="var(--ink)" strokeWidth="3.5" />
      {/* Bandeja */}
      <path d="M56 104 L204 104 L188 156 L72 156 Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" />
      <text x="130" y="137" textAnchor="middle" fill="var(--cream)" fontSize="18" fontWeight="900">
        300 g
      </text>
    </svg>
  );
}

export function IlustracionPollo() {
  return (
    <svg viewBox="0 0 260 190" className="h-auto w-full" role="img" aria-label="Ilustración editorial de CH*CKEN Burger">
      <rect x="20" y="18" width="220" height="154" fill="var(--cream)" stroke="var(--ink)" strokeWidth="3.5" />
      <path d="M68 88 C68 46, 192 46, 192 88 Z" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="4" />
      <path d="M58 102 Q82 88 106 102 T154 102 T202 102 L196 126 L64 126 Z" fill="var(--cream-deep)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M70 128 C70 150, 190 150, 190 128 Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="4" />
      <circle cx="106" cy="68" r="3" fill="var(--cream)" />
      <circle cx="152" cy="64" r="3" fill="var(--cream)" />
    </svg>
  );
}

export function IlustracionDoble() {
  return (
    <svg viewBox="0 0 260 190" className="h-auto w-full" role="img" aria-label="Ilustración editorial de Doble Classic Burger">
      <rect x="20" y="18" width="220" height="154" fill="var(--cream)" stroke="var(--ink)" strokeWidth="3.5" />
      <path d="M72 72 C72 38, 188 38, 188 72 Z" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="4" />
      <rect x="64" y="78" width="132" height="20" rx="9" fill="var(--ink)" />
      <path d="M68 98 L192 98 L174 110 L130 100 L86 110 Z" fill="var(--tomato)" stroke="var(--ink)" strokeWidth="3" />
      <rect x="64" y="110" width="132" height="20" rx="9" fill="var(--ink)" />
      <path d="M72 134 C72 154, 188 154, 188 134 Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="4" />
    </svg>
  );
}
