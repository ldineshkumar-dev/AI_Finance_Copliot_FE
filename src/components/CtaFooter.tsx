export default function CtaFooter() {
  return (
    <section className="border-t border-border bg-white px-20 py-20 text-center">
      <div className="mb-5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#FECDD3] bg-[#FFF0F3] px-3 py-1">
        <span className="text-xs font-bold text-brand">✦ Get Started Today</span>
      </div>
      <h2 className="mb-4 text-4xl font-extrabold tracking-[-1px] text-ink-soft">
        Ready to guard your finance operations?
      </h2>
      <p className="mx-auto mb-9 max-w-[440px] text-base leading-[1.65] text-slate-500">
        Join pharma distributors across Chennai, Bengaluru, and Hyderabad already using PharmaFin.
      </p>

      <div className="mb-12 flex justify-center gap-3">
        <a
          href="#"
          className="whitespace-nowrap rounded-[10px] bg-brand px-8 py-3.5 text-[15px] font-bold text-white shadow-[0_4px_20px_rgba(255,22,64,.3)]"
        >
          Start Free Trial
        </a>
        <a
          href="#"
          className="whitespace-nowrap rounded-[10px] border border-border bg-slate-50 px-7 py-3.5 text-[15px] font-semibold text-ink-soft"
        >
          Contact Sales
        </a>
      </div>

      <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand">
            <span className="text-xs font-extrabold tracking-[-1px] text-white">Pf</span>
          </div>
          <span className="text-sm font-bold text-ink-soft">PharmaFin AI Copilot</span>
        </div>
        <div className="text-xs text-slate-400">© 2024 PharmaFin Technologies Pvt Ltd · Chennai, Tamil Nadu</div>
        <div className="flex gap-5">
          <a href="#" className="text-xs text-slate-400">
            Privacy
          </a>
          <a href="#" className="text-xs text-slate-400">
            Terms
          </a>
          <a href="#" className="text-xs text-slate-400">
            Security
          </a>
        </div>
      </div>
    </section>
  );
}
