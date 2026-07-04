import type { CSSProperties } from 'react';

const EASE_OUT = 'cubic-bezier(.16,1,.3,1)';
const EASE_IN_OUT = 'cubic-bezier(.87,0,.13,1)';

function reveal(delay: number, duration = 0.55): CSSProperties {
  return { animation: `slideUp ${duration}s ${delay}s ${EASE_OUT} both`, opacity: 0 };
}

const HEADLINE_WORDS: { text: string; delay: number; highlight?: boolean; break?: boolean }[] = [
  { text: 'Stop', delay: 0.18 },
  { text: 'losing', delay: 0.3 },
  { text: 'money', delay: 0.4, break: true },
  { text: 'to', delay: 0.5 },
  { text: 'invoice fraud', delay: 0.6, highlight: true },
  { text: 'and', delay: 0.72, break: true },
  { text: 'manual errors', delay: 0.82 },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center overflow-hidden bg-ink px-[52px] pt-[140px] pb-20">
      {/* Animated dot grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(255,255,255,.032)_1px,transparent_1px)] bg-[length:30px_30px]"
        style={{ animation: 'gridScroll 14s linear infinite' }}
      />
      {/* Primary red glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-80px] z-0 h-[680px] w-[1000px] bg-[radial-gradient(ellipse,rgba(255,22,64,.17)_0%,transparent_62%)]"
        style={{ animation: 'glowDrift 9s ease-in-out infinite' }}
      />
      {/* Orange accent glow right */}
      <div
        className="pointer-events-none absolute right-[-120px] top-[35%] z-0 h-[440px] w-[440px] bg-[radial-gradient(ellipse,rgba(255,108,58,.08)_0%,transparent_65%)]"
        style={{ animation: 'glowDrift2 12s 2s ease-in-out infinite' }}
      />
      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[220px] bg-gradient-to-b from-transparent to-ink" />

      {/* Badge */}
      <div
        className="z-2 mb-8 inline-flex items-center gap-2 whitespace-nowrap rounded-3xl border border-brand/25 bg-brand/10 px-3.5 py-[5px]"
        style={{ animation: 'badgePop .55s .05s ' + EASE_OUT + ' both', opacity: 0 }}
      >
        <span className="text-xs font-bold text-brand">✦ AI-Powered</span>
        <span className="text-xs text-white/45">Built for Indian Pharma Distributors</span>
      </div>

      {/* Headline */}
      <h1 className="z-2 mb-6 max-w-[820px] text-center text-[58px] font-extrabold leading-[1.1] tracking-[-1.8px] text-white">
        {HEADLINE_WORDS.map((word, i) => (
          <span key={i}>
            {word.highlight ? (
              <span className="relative mr-1 inline-block" style={reveal(word.delay)}>
                <span
                  className="inline-block text-brand"
                  style={{ animation: 'fraudGlow 3s 1.6s ease-in-out infinite' }}
                >
                  {word.text}
                </span>
                <span
                  className="absolute bottom-[-3px] left-0 right-0 block h-[3px] rounded bg-gradient-to-r from-brand to-brand-accent"
                  style={{ animation: `drawLine .5s 1.15s ${EASE_IN_OUT} both`, width: 0 }}
                />
              </span>
            ) : (
              <span className="mr-1 inline-block" style={reveal(word.delay)}>
                {word.text}
              </span>
            )}
            {word.break && <br />}
          </span>
        ))}
      </h1>

      <p
        className="z-2 mb-[42px] max-w-[540px] text-center text-lg font-normal leading-[1.7] text-white/50"
        style={reveal(1.05, 0.6)}
      >
        PharmaFin extracts, validates, and guards every invoice before payment leaves your account — with
        transparent AI you can audit.
      </p>

      {/* CTA row */}
      <div
        className="z-2 mb-[72px] flex gap-3"
        style={{ animation: `scaleIn .55s 1.25s ${EASE_OUT} both`, opacity: 0 }}
      >
        <a
          href="#"
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-[10px] bg-brand px-[30px] py-3.5 text-[15px] font-bold text-white"
          style={{ animation: 'ctaGlow 2.5s 2.5s ease-in-out infinite' }}
        >
          Get Started{' '}
          <span className="inline-block" style={{ animation: 'arrowBounce 1.4s 2.8s ease-in-out infinite' }}>
            →
          </span>
        </a>
        <a
          href="#features"
          className="whitespace-nowrap rounded-[10px] border border-white/10 bg-white/[.07] px-7 py-3.5 text-[15px] font-medium text-white/85"
        >
          See How It Works
        </a>
      </div>

      {/* App mockup */}
      <div className="z-2 w-full max-w-[1100px]" style={{ animation: `mockupRise .9s 1.45s ${EASE_OUT} both`, opacity: 0 }}>
        <div style={{ animation: 'floatMockup 6s 2.4s ease-in-out infinite' }}>
          <AppMockup />
        </div>
      </div>
    </section>
  );
}

function AppMockup() {
  return (
    <>
      {/* Browser chrome */}
      <div className="flex items-center gap-2 rounded-t-[14px] border border-b-0 border-white/[.08] bg-ink-soft px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex h-[22px] flex-1 items-center rounded-[5px] bg-white/[.06] px-2.5">
          <span className="text-[11px] text-white/35">pharmafin.in/app/invoices/verify</span>
        </div>
      </div>

      <div className="flex h-[460px] overflow-hidden rounded-b-[14px] border border-t-0 border-white/[.08] bg-ink">
        {/* Sidebar */}
        <div className="flex w-12 flex-col items-center gap-2.5 border-r border-white/5 bg-[#0A1628] py-3">
          <div className="mb-2 h-7 w-7 rounded-md bg-brand" />
          <div className="h-[26px] w-[26px] rounded-md bg-brand/20" />
          <div className="h-[26px] w-[26px] rounded-md bg-white/5" />
          <div className="h-[26px] w-[26px] rounded-md bg-white/5" />
          <div className="h-[26px] w-[26px] rounded-md bg-white/5" />
        </div>

        {/* Main content area */}
        <div className="flex flex-1 flex-col">
          {/* Stepper bar */}
          <div className="flex h-11 items-center gap-2.5 border-b border-white/[.06] bg-ink-soft px-[18px]">
            <StepDone label="OCR" />
            <div className="h-px w-5 bg-success" />
            <StepDone label="Extracted" />
            <div className="h-px w-5 bg-success" />
            <div className="flex items-center gap-1.5">
              <div
                className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-brand"
                style={{ animation: 'reviewPulse 1.8s 2s ease-in-out infinite' }}
              >
                <span className="text-[9px] font-bold text-white">●</span>
              </div>
              <span className="text-[11px] font-semibold text-[#FF4060]">Review</span>
            </div>
            <div className="flex-1" />
            <div
              className="rounded-[10px] border border-success/30 bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success"
              style={{ animation: `slideDown .4s 2.2s ${EASE_OUT} both`, opacity: 0 }}
            >
              ✓ No duplicates found
            </div>
            <div
              className="rounded-[10px] border border-success/30 bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success"
              style={{ animation: `slideDown .4s 2.55s ${EASE_OUT} both`, opacity: 0 }}
            >
              ✓ QR verified
            </div>
          </div>

          {/* Split body */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left: doc viewer */}
            <div className="flex w-[55%] flex-col border-r border-white/5 bg-[#1A2744]">
              <div className="flex items-center justify-between bg-[#0A1628] px-3.5 py-1.5">
                <span className="text-[10px] text-slate-600">MPD/2024-25/INV-4521.pdf</span>
                <span className="text-[10px] text-slate-600">100% · Page 1 of 1</span>
              </div>
              <div className="flex-1 overflow-hidden p-3">
                <div className="h-full rounded-[3px] bg-white px-3 py-2.5">
                  <div className="mb-1.5 h-2.5 w-[70%] rounded-sm bg-ink-soft" />
                  <div className="mb-[3px] h-1.5 w-[90%] rounded-sm bg-slate-100" />
                  <div className="mb-2.5 h-1.5 w-[75%] rounded-sm bg-slate-100" />
                  <div className="mb-2.5 flex gap-2">
                    <div className="h-10 flex-1 rounded-sm border border-slate-200 bg-slate-50" />
                    <div className="h-10 flex-1 rounded-sm border border-slate-200 bg-slate-50" />
                  </div>
                  <div className="mb-2 h-20 rounded-sm border border-slate-200 bg-slate-50" />
                  <div className="flex justify-end">
                    <div className="w-[120px]">
                      <div className="mb-[3px] h-[5px] rounded-sm bg-slate-100" />
                      <div className="mb-[3px] h-[5px] w-[80%] rounded-sm bg-slate-100" />
                      <div className="mt-[5px] h-2 rounded-sm bg-ink-soft" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="flex-1 overflow-hidden bg-[#131D2E] p-3.5">
              <div className="mb-2 text-[9px] font-bold uppercase tracking-[.5px] text-slate-600">Header Fields</div>
              <div className="mb-2.5 grid grid-cols-2 gap-[5px]">
                <Field label="Invoice No" value="INV-4521" />
                <Field label="Grand Total" value="₹1,40,500" bold />
                <div className="col-span-2 rounded-[5px] bg-ink-soft px-[9px] py-[7px]">
                  <div className="mb-0.5 text-[8px] text-slate-600">Vendor</div>
                  <div className="text-[10px] text-white">Medico Pharma Distributors</div>
                </div>
              </div>

              <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[.5px] text-slate-600">Line Items</div>
              <LowConfidenceField label="Batch No — Row 2" value="DL65OB24" confidence={71} pulse />
              <LowConfidenceField label="Expiry — Row 3" value="Mar-2026" confidence={64} spaced />

              <div className="flex gap-1.5">
                <div
                  className="flex-1 rounded-md bg-brand p-2 text-center"
                  style={{ animation: 'ctaGlow 2s 3s ease-in-out infinite' }}
                >
                  <span className="text-[10px] font-bold text-white">Confirm &amp; Verify</span>
                </div>
                <div className="rounded-md bg-ink-soft px-3 py-2">
                  <span className="text-[10px] text-slate-400">Reject</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function StepDone({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-success">
        <span className="text-[9px] font-bold text-white">✓</span>
      </div>
      <span className="text-[11px] font-medium text-success">{label}</span>
    </div>
  );
}

function Field({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="rounded-[5px] bg-ink-soft px-[9px] py-[7px]">
      <div className="mb-0.5 text-[8px] text-slate-600">{label}</div>
      <div className={`text-[10px] text-white ${bold ? 'font-semibold' : 'font-medium'}`}>{value}</div>
    </div>
  );
}

function LowConfidenceField({
  label,
  value,
  confidence,
  pulse,
  spaced,
}: {
  label: string;
  value: string;
  confidence: number;
  pulse?: boolean;
  spaced?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between rounded-[5px] border-[1.5px] border-warning bg-[#FFFBEB] px-[9px] py-[7px] ${spaced ? 'mb-2.5' : 'mb-[5px]'}`}
      style={pulse ? { animation: 'amberPulse 2.5s 2.3s ease-in-out infinite' } : undefined}
    >
      <div>
        <div className="mb-px text-[8px] text-[#92400E]">{label}</div>
        <div className="text-[11px] font-semibold text-[#92400E]">{value}</div>
      </div>
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-warning">
        <span className="text-[8px] font-bold text-white">{confidence}%</span>
      </div>
    </div>
  );
}
