import React from 'react';
import { Building2, Palette, Search, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import { PROCESS_STEPS, SERVICES, ServiceItem, TRUSTED_CLIENTS } from '../data/studioData';

const ServiceIcon: React.FC<{ name: ServiceItem['iconName'] }> = ({ name }) => {
  const cls = 'w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0';
  switch (name) {
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'search':
      return <Search className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
  }
};

export const TrustedAndServices: React.FC = () => {
  return (
    <>
      {/* 3. Trusted By Strip */}
      <section
        aria-label="Trusted Clients"
        className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low py-6 md:py-8"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-6">
            <p className="font-mono text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
              Trusted by businesses across India
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 w-full lg:w-auto">
              {TRUSTED_CLIENTS.map((client) => (
                <a
                  key={client.url}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 p-4 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="font-title text-[15px] md:text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface group-hover:text-light-secondary dark:group-hover:text-dark-secondary transition-colors">
                    {client.name}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {client.category}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Section (#features) */}
      <section
        id="features"
        className="py-12 md:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Left Editorial Header */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-3 md:gap-4">
              <span className="font-mono text-[12px] md:text-[13px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
                Our Services
              </span>
              <h2 className="font-headline text-[28px] leading-[1.18] md:text-[44px] md:leading-[1.12] tracking-[-0.025em] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
                All You Need to Stand Out Online
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                We handle everything from idea to launch so your website helps your business grow.
              </p>
            </div>

            {/* Right Architectural 2-Column Capability Matrix */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-light-outline-variant dark:border-dark-outline-variant">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className={`p-5 md:p-6 border-r border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2.5 ${
                    service.featured
                      ? 'bg-light-surface-container-low dark:bg-dark-surface-container'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ServiceIcon name={service.iconName} />
                    <h3 className="font-title text-[18px] md:text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {service.title}
                    </h3>
                  </div>
                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-Step Process Section */}
      <section className="py-12 md:py-24 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-2 mb-8 md:mb-10 max-w-2xl">
            <span className="font-mono text-[12px] md:text-[13px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
              Our Process
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[-0.02em] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
              From Idea to Launch in 4 Steps
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <li
                key={step.number}
                className={`pt-4 border-t-2 flex flex-col gap-2 ${
                  idx === 0
                    ? 'border-light-secondary dark:border-dark-secondary'
                    : 'border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                <span
                  className={`font-mono text-[13px] font-medium tabular-nums ${
                    idx === 0
                      ? 'text-light-secondary dark:text-dark-secondary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  {step.number}
                </span>
                <h3 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
};
