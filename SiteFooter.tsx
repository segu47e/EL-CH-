import { CONTACT, PENDING_DETAILS } from "@/data/elch";
import { ElChLogo } from "./ElChArt";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-poster inline-flex items-baseline text-3xl leading-none tracking-tight text-cream">
              <span className="mr-1 text-[0.46em] font-semibold italic">el</span>
              <span className="font-black tracking-[-0.04em]">CH</span>
              <span className="ml-0.5 text-[0.88em] font-black text-tomato" aria-hidden="true">*</span>
            </span>
            <p className="mt-2 text-sm text-cream/85">
              {CONTACT.address} · {CONTACT.owner}
            </p>
          </div>
          <a
            href="/#carta"
            className="inline-flex min-h-11 items-center justify-center self-start border-2 border-cream px-4 py-2 text-sm font-bold text-cream transition-colors hover:bg-cream hover:text-ink sm:self-auto"
          >
            Enlace directo a la carta
          </a>
        </div>

        <details className="mt-8 border-t border-cream/25 pt-5 text-sm text-cream/85">
          <summary className="cursor-pointer select-none font-semibold text-cream hover:text-tomato">
            Datos por confirmar (vista previa)
          </summary>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-cream/80">
            {PENDING_DETAILS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  );
}