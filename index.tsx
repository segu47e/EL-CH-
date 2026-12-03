import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  ClassicBurgerPoster,
  ElChLogo,
  MascotaElCH,
} from "@/components/ElChArt";
import { CartaSection } from "@/components/CartaSection";
import { CONTACT, HOURS } from "@/data/elch";

const GALERIA_FOTOS: {
  src: string;
  alt: string;
  nombre: string;
  etiqueta: string;
}[] = [
  {
    src: "/subida-05ac0c76.png",
    alt: "La Renacida de El CH* con carne sellada, gouda y mermelada de tocineta en pan pretzel",
    nombre: "La Renacida",
    etiqueta: "Foto real",
  },
  {
    src: "/subida-85f3fcd6.png",
    alt: "Philadelphia de El CH* con carne, queso Philadelphia, tocineta y lechuga en pan pretzel",
    nombre: "Philadelphia",
    etiqueta: "Foto real",
  },
  {
    src: "/subida-c2a90316.png",
    alt: "CH*CKEN Burger real de El CH* con filete de pollo apanado, cheddar, tocineta y pepinillos",
    nombre: "CH*CKEN Burger",
    etiqueta: "Foto real",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      { title: "El CH* | Hamburguesas y papas en El Carmen de Viboral" },
      {
        name: "description",
        content:
          "Carta completa de El CH* en El Carmen de Viboral, Antioquia: hamburguesas en pan pretzel, papas a la francesa, menú infantil, bebidas y cervezas.",
      },
      { property: "og:title", content: "El CH* | Hamburguesas y papas en El Carmen de Viboral" },
      {
        property: "og:description",
        content:
          "Hamburguesas en pan pretzel y papas a la francesa en El Carmen de Viboral, Antioquia. Consulta la carta o escribe por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuPressed, setMenuPressed] = useState(false);

  return (
    <>
      {/* 1. Inicio */}
      <section className="paper-grain border-b-2 border-ink bg-cream py-10 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="animate-hero-reveal text-xs font-bold uppercase tracking-[0.18em] text-tomato">
              El Carmen de Viboral · Antioquia
            </p>
            <div className="animate-hero-reveal stagger-1 mt-4">
              <ElChLogo size="lg" />
            </div>
            <h1 className="font-poster animate-hero-reveal stagger-2 mt-5 text-5xl font-black leading-[0.96] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Hamburguesas y papas.
            </h1>
            <p className="animate-hero-reveal stagger-3 mt-5 max-w-lg text-base leading-relaxed text-ink/90 sm:text-lg">
              Pan pretzel, carne a la plancha y porciones de 300 g de papas a la francesa en el
              mostrador de {CONTACT.owner}.
            </p>
            <div className="animate-hero-reveal stagger-4 mt-8 flex flex-wrap gap-3">
              <a
                href="/#carta"
                className="primary-press inline-flex min-h-12 items-center justify-center border-2 border-ink bg-tomato px-6 py-3 text-base font-bold text-accent-foreground"
                data-pressed={menuPressed ? "true" : "false"}
                onPointerDown={() => setMenuPressed(true)}
                onPointerUp={() => setMenuPressed(false)}
                onPointerCancel={() => setMenuPressed(false)}
                onPointerLeave={() => setMenuPressed(false)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") setMenuPressed(true);
                }}
                onKeyUp={(event) => {
                  if (event.key === "Enter") setMenuPressed(false);
                }}
                onBlur={() => setMenuPressed(false)}
              >
                Ver la carta
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 border-2 border-ink bg-cream px-6 py-3 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-cream active:bg-ink active:text-cream"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="animate-hero-reveal stagger-5">
            <ClassicBurgerPoster />
          </div>
        </div>
      </section>

      {/* 2. Oferta */}
      <section id="oferta" className="scroll-mt-20 border-b-2 border-ink bg-ink text-cream">
        <div className="checker-bicolor h-3 w-full border-b-2 border-ink" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex items-center justify-between gap-6">
            <h2 className="font-poster min-w-0 flex-1 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              Pan pretzel en cada hamburguesa{" "}
              <span className="animate-asterisk text-tomato" aria-hidden="true">*</span> 300 g en
              cada plato de papas
            </h2>
            <MascotaElCH />
          </div>
          <div className="mt-8 grid gap-6 border-t border-cream/30 pt-6 sm:grid-cols-2 sm:gap-10">
            <div>
              <h3 className="font-poster text-2xl font-extrabold text-cream">Para comer aquí</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/85 sm:text-base">
                Pide en barra y disfruta recién salido de la plancha en nuestro local de la Cra. 30.
              </p>
            </div>
            <div className="border-t border-cream/25 pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
              <h3 className="font-poster text-2xl font-extrabold text-cream">Para llevar</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/85 sm:text-base">
                Empacado listo para recoger y llevar a casa. Escríbenos por WhatsApp para consultar
                la carta antes de pasar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Carta */}
      <CartaSection />

      {/* 4. Galería */}
      <section id="galeria" className="paper-grain scroll-mt-20 border-b-2 border-ink bg-cream-deep py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-poster text-4xl font-black tracking-tight text-ink sm:text-5xl">
                Galería de ilustraciones
                <span className="animate-asterisk text-tomato" aria-hidden="true">*</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
                Fotos reales de nuestras hamburguesas.
              </p>
            </div>
          </div>

          <div
            className="classic-menu-separator mt-8 h-5 border-2 border-ink"
            aria-hidden="true"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {GALERIA_FOTOS.map((foto) => (
              <figure
                key={foto.src}
                className="gallery-card border-2 border-ink bg-card p-3 shadow-[5px_5px_0_0_var(--ink)]"
              >
                <div className="relative aspect-[5/4] overflow-hidden border-2 border-ink bg-cream">
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain p-4"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-2 border-t border-ink/25 pt-2.5 text-sm">
                  <span className="font-poster font-bold text-ink">{foto.nombre}</span>
                  <span className="text-xs font-semibold text-tomato">{foto.etiqueta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ubicación */}
      <section id="ubicacion" className="paper-grain scroll-mt-20 border-b-2 border-ink bg-cream py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="font-poster text-4xl font-black tracking-tight text-ink sm:text-5xl">
              Ubicación<span className="animate-asterisk text-tomato" aria-hidden="true">*</span>
            </h2>
            <p className="mt-4 flex items-start gap-2.5 text-base font-semibold text-ink sm:text-lg">
              <MapPin className="mt-1 size-5 shrink-0 text-tomato" aria-hidden="true" />
              <span>{CONTACT.address}</span>
            </p>
            <div className="mt-6 border-y-2 border-ink py-4">
              <p className="text-xs font-bold uppercase tracking-widest text-tomato">Horario</p>
              <dl className="mt-3 space-y-2 text-sm sm:text-base">
                {HOURS.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-ink/15 pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-semibold text-ink">{entry.days}</dt>
                    <dd className="font-poster font-bold tabular-nums text-ink">{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <a
              href={CONTACT.mapsDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center justify-center border-2 border-ink bg-ink px-6 py-3 text-sm font-bold text-cream transition-colors hover:bg-tomato hover:text-accent-foreground"
            >
              Cómo llegar
            </a>
          </div>

          <div className="overflow-hidden border-2 border-ink bg-card shadow-[6px_6px_0_0_var(--ink)]">
            <iframe
              title="Mapa de ubicación de El CH* en Cra. 30 #28-78, El Carmen de Viboral"
              src={CONTACT.mapsEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* 6. Contacto */}
      <section id="contacto" className="paper-grain scroll-mt-20 bg-cream-deep py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-poster text-4xl font-black tracking-tight text-ink sm:text-5xl">
            Contacto<span className="animate-asterisk text-tomato" aria-hidden="true">*</span>
          </h2>
          <p className="mt-3 max-w-xl text-base text-muted-foreground">
            Consulta la carta o disponibilidad directamente por nuestros canales oficiales.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-16 flex-col justify-between border-2 border-ink bg-tomato p-5 text-accent-foreground shadow-[4px_4px_0_0_var(--ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="text-xs font-bold uppercase tracking-widest">WhatsApp</span>
              <span className="font-poster mt-2 flex items-center gap-2 text-xl font-black">
                <MessageCircle className="size-5" aria-hidden="true" />
                {CONTACT.phoneDisplay}
              </span>
            </a>

            <a
              href={CONTACT.phoneHref}
              className="flex min-h-16 flex-col justify-between border-2 border-ink bg-card p-5 text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">Teléfono</span>
              <span className="font-poster mt-2 flex items-center gap-2 text-xl font-black">
                <Phone className="size-5" aria-hidden="true" />
                {CONTACT.phoneDisplay}
              </span>
            </a>

            <a
              href={CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de El CH*"
              className="group flex min-h-16 flex-col justify-between border-2 border-ink bg-card p-5 text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">Instagram</span>
              <span className="font-poster mt-2 flex items-center gap-2 text-xl font-black">
                <span
                  aria-hidden="true"
                  className="size-7 shrink-0 bg-current"
                  style={{
                    WebkitMaskImage: "url('/instagram-logo.png')",
                    maskImage: "url('/instagram-logo.png')",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />
                {CONTACT.instagramHandle}
              </span>
            </a>

            <a
              href={CONTACT.tiktokHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok de El CH*"
              className="group flex min-h-16 flex-col justify-between border-2 border-ink bg-card p-5 text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">TikTok</span>
              <span className="font-poster mt-2 flex items-center gap-2 text-xl font-black">
                <span
                  aria-hidden="true"
                  className="size-7 shrink-0 bg-current"
                  style={{
                    WebkitMaskImage: "url('/tiktok-logo.png')",
                    maskImage: "url('/tiktok-logo.png')",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />
                {CONTACT.tiktokHandle}
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
