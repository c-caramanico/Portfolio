import { NAV } from '../data';

export default function Header() {
  return (
    <header className="gutter bg-ink py-3.5 text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded focus:bg-lime focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="page flex flex-wrap items-center justify-between gap-x-8">
        <a href="#top" className="wide-lg flex min-h-[44px] items-center text-[17px] font-bold">
          <span className="rounded-[5px] bg-lime px-3 py-[5px] text-ink">C. Caramanico</span>
        </a>
        <nav aria-label="Main" className="flex flex-wrap gap-x-[clamp(16px,2.4vw,32px)]">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="flex min-h-[44px] items-center hover:text-lime">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
