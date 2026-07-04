import { Fragment } from 'react';

const STATS = [
  { value: '96.8%', label: 'OCR accuracy' },
  { value: '64%', label: 'Invoices processed touchlessly' },
  { value: '₹32.6L', label: 'Fraudulent payments blocked', brand: true },
  { value: '88%', label: 'Cashflow forecast accuracy' },
];

export default function StatsStrip() {
  return (
    <section className="border-y border-border bg-slate-50 px-20 py-7">
      <div className="flex flex-wrap items-center justify-center gap-16">
        {STATS.map((stat, i) => (
          <Fragment key={stat.label}>
            {i > 0 && <div className="hidden h-10 w-px bg-border sm:block" />}
            <div className="text-center">
              <div className={`text-3xl font-extrabold tracking-[-1px] ${stat.brand ? 'text-brand' : 'text-ink-soft'}`}>
                {stat.value}
              </div>
              <div className="mt-1 text-[13px] text-slate-500">{stat.label}</div>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
