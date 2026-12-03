import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ElChLogo } from "./ElChArt";

const NAV_LINKS = [
  { href: "#oferta", label: "Oferta" },
  { href: "/#carta", label: "Carta" },
  { href: "#galeria", label: "Galería" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-cream/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#inicio" className="inline-flex items-center py-1" aria-label="El CH* inicio">
          <ElChLogo size="sm" />
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink transition-colors hover:text-tomato active:text-tomato"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#carta"
            className="inline-flex min-h-10 items-center justify-center border-2 border-ink bg-tomato px-4 py-2 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Ver la carta
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="nav-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border-2 border-ink bg-cream text-ink transition-colors hover:bg-cream-deep active:bg-ink active:text-cream md:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="nav-movil"
          aria-label="Navegación móvil"
          className="border-t-2 border-ink bg-cream px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ink/20 py-3 text-base font-bold text-ink transition-colors hover:text-tomato active:text-tomato"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}