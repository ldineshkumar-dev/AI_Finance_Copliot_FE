const FEATURES = [
  {
    icon: '📄',
    title: 'AI Invoice Extraction',
    description:
      'Upload any invoice PDF or image — AI reads batch numbers, expiry, HSN codes, and CGST/SGST in seconds. Confidence rings show exactly what to verify.',
  },
  {
    icon: '🚨',
    title: 'Fraud Detection',
    description:
      'Every invoice is scored before payment. Duplicate invoices, tampered documents, and sequential-number fraud are caught automatically — not discovered later.',
  },
  {
    icon: '✦',
    title: 'AI Copilot',
    description:
      '"Which vendors do we owe more than ₹1 lakh in the next 10 days?" — ask in plain English, get cited answers drawn from your actual records.',
  },
  {
    icon: '💰',
    title: 'Cashflow Command Center',
    description:
      '13-week rolling forecasts with scenario modelling. GST, TDS, and vendor dues all visible in one calendar. Know about shortfalls before they happen.',
  },
  {
    icon: '🏪',
    title: 'Vendor 360',
    description:
      'Drug licence expiry tracking, GSTIN verification, bank account change alerts with mandatory maker-checker — every vendor risk in one view.',
  },
  {
    icon: '✅',
    title: 'Approval Workflows',
    description:
      'Role-based maker-checker approvals, SLA countdown timers, and bulk actions for high-volume AP teams. High-risk items are hard-blocked until resolved.',
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white px-20 py-24">
      <div className="mx-auto mb-15 max-w-[480px] text-center">
        <div className="mb-3.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#FECDD3] bg-[#FFF0F3] px-3 py-1">
          <span className="text-xs font-bold text-brand">✦ Core Platform</span>
        </div>
        <h2 className="mb-3.5 text-4xl font-extrabold tracking-[-1px] text-ink-soft">
          Everything finance teams need
        </h2>
        <p className="text-base leading-[1.65] text-slate-500">
          Built around the unique complexity of Indian pharma distribution — batch numbers, drug licences, GST, and
          all.
        </p>
      </div>

      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="rounded-2xl border border-border bg-[#FAFAFA] p-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#FFF0F3] text-xl">
              {feature.icon}
            </div>
            <div className="mb-2 text-base font-bold text-ink-soft">{feature.title}</div>
            <div className="text-sm leading-[1.65] text-slate-500">{feature.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
