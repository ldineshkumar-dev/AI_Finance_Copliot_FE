const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Compliance', href: '#trust' },
  { label: 'Pricing', href: '#' },
  { label: 'About', href: '#' },
];

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-[100] flex h-16 items-center gap-8 border-b border-white/[.06] bg-[rgba(15,23,42,.96)] px-[52px] backdrop-blur-[10px]">
      <div className="flex flex-1 items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand">
          <span className="text-sm font-extrabold tracking-[-1px] text-white">Pf</span>
        </div>
        <span className="text-base font-bold tracking-[-.3px] text-white">PharmaFin</span>
        <span className="ml-0.5 text-[13px] text-slate-600">AI Copilot</span>
      </div>

      <div className="flex items-center gap-7">
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href} className="text-sm font-medium text-white/55 transition-colors hover:text-white/80">
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2.5">
        <a href="#" className="whitespace-nowrap rounded-[7px] border border-white/10 px-3.5 py-[7px] text-sm font-medium text-white/65">
          Sign in
        </a>
        <a href="#" className="rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(255,22,64,.35)]">
          Book Demo
        </a>
      </div>
    </nav>
  );
}
