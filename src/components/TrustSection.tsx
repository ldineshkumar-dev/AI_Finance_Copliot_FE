const TRUST_ITEMS = [
  {
    title: 'GST-native',
    description: 'CGST/SGST/IGST breakdown, HSN validation, e-Invoice QR verification',
  },
  {
    title: 'Drug Licence Tracking',
    description: 'Automatic expiry alerts. Payments blocked if vendor licence lapses.',
  },
  {
    title: 'Indian Number Format',
    description: '₹1,24,500 · ₹48.2L · ₹1.2Cr — every currency in the right format.',
  },
  {
    title: 'Batch & Expiry Aware',
    description: 'OCR reads batch numbers and expiry dates on every pharma line item.',
  },
];

export default function TrustSection() {
  return (
    <section id="trust" className="relative overflow-hidden bg-ink px-20 py-20">
      <div className="pointer-events-none absolute right-[-100px] top-[-100px] h-[400px] w-[400px] bg-[radial-gradient(ellipse,rgba(255,22,64,.08),transparent_70%)]" />

      <div className="mx-auto max-w-[900px]">
        <div className="mb-5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-brand/20 bg-brand/10 px-3 py-1">
          <span className="text-xs font-bold text-brand">✦ Built for India</span>
        </div>
        <h2 className="mb-3.5 max-w-[600px] text-[38px] font-extrabold tracking-[-1px] text-white">
          Designed around Indian pharma compliance
        </h2>
        <p className="mb-11 max-w-[520px] text-[15px] leading-[1.7] text-white/50">
          Every field, every rule, and every alert is built for the specific requirements of pharmaceutical
          distribution in India.
        </p>

        <div className="grid max-w-[700px] grid-cols-1 gap-4 sm:grid-cols-2">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-[10px] border border-white/[.07] bg-white/[.04] px-5 py-[18px]"
            >
              <span className="shrink-0 text-lg text-success">✓</span>
              <div>
                <div className="mb-[3px] text-sm font-semibold text-white">{item.title}</div>
                <div className="text-[13px] text-white/45">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
