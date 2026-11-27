import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Mail, MessageCircle, Plus, X } from 'lucide-react';
import { FAQ_ITEMS, PRICING_PLANS, PricingPlan, SOCIAL_LINKS } from '../data/studioData';

interface PricingFaqCtaFooterProps {
  onNavigate: (sectionId: string) => void;
}

export const PricingFaqCtaFooter: React.FC<PricingFaqCtaFooterProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan['name']>('Professional');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Project brief form state
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!privacyOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPrivacyOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [privacyOpen]);

  const buildWhatsAppPlanUrl = (planName: PricingPlan['name']) => {
    const separator = SOCIAL_LINKS.whatsapp.includes('?') ? '&' : '?';
    const message = `Hi Dhiman Codes, I would like to discuss the ${planName} plan for my website.${
      name.trim() ? ` Name: ${name.trim()}.` : ''
    }${details.trim() ? ` Requirements: ${details.trim()}` : ''}`;
    return `${SOCIAL_LINKS.whatsapp}${separator}text=${encodeURIComponent(message)}`;
  };

  const handleChoosePlan = (planName: PricingPlan['name']) => {
    setSelectedPlan(planName);
    window.open(buildWhatsAppPlanUrl(planName), '_blank', 'noopener,noreferrer');
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedDetails = details.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your name or business name.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const phoneDigits = trimmedContact.replace(/\D/g, '');
    const phoneValid = phoneDigits.length >= 10;

    if (!emailValid && !phoneValid) {
      setFormError('Please provide a valid email address or 10-digit WhatsApp/phone number.');
      return;
    }

    if (trimmedDetails.length < 10) {
      setFormError('Please share a brief summary of your website or ERP requirements.');
      return;
    }

    setFormError('');
    setSubmitted(true);
  };

  const whatsappDirectUrl = buildWhatsAppPlanUrl(selectedPlan);

  return (
    <>
      {/* 7C. Pricing Section (#pricing) */}
      <section
        id="pricing"
        className="py-12 md:py-24 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-2 mb-8 md:mb-10 max-w-2xl">
            <span className="font-mono text-[12px] md:text-[13px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
              Pricing
            </span>
            <h2 className="font-headline text-[28px] leading-[1.18] md:text-[44px] md:leading-[1.12] tracking-[-0.025em] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              Simple, Transparent Pricing
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Choose the perfect plan for your business. No hidden fees. GST included.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`relative p-5 md:p-6 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col justify-between gap-6 h-full ${
                  plan.popular
                    ? 'border-2 border-light-secondary dark:border-dark-secondary'
                    : 'border border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                {plan.popular && (
                  <span className="absolute top-3.5 right-3.5 md:top-4 md:right-4 inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-mono text-[11px] font-medium">
                    Most Popular
                  </span>
                )}

                <div className="flex flex-col gap-4">
                  <header className={`flex flex-col gap-1 ${plan.popular ? 'pr-24' : ''}`}>
                    <h3 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-headline text-[30px] md:text-[36px] leading-[1.1] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {plan.price}
                      </span>
                      <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {plan.cadence}
                      </span>
                    </div>
                    <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                      {plan.summary}
                    </p>
                  </header>

                  <ul className="flex flex-col gap-2.5 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 mt-1 text-success dark:text-success-bright shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => handleChoosePlan(plan.name)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-label text-[14px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      plan.popular
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90'
                        : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary dark:hover:border-dark-secondary'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7D. FAQ Section (#faq) */}
      <section
        id="faq"
        className="py-12 md:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="font-mono text-[12px] md:text-[13px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
                FAQ
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[-0.02em] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                      >
                        <span className="font-title text-[16px] leading-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {item.question}
                        </span>
                        <Plus
                          className={`w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="pt-2.5 pb-1 pr-6 md:pr-10">
                          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7E. CTA Section (#cta) */}
      <section
        id="cta"
        className="py-12 md:py-24 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-5 md:gap-6">
          <span className="font-mono text-[12px] md:text-[13px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
            Start a Conversation
          </span>
          <h2 className="font-headline text-[28px] leading-[1.18] md:text-[44px] md:leading-[1.12] tracking-[-0.025em] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
            Ready to Build Something Amazing?
          </h2>
          <p className="font-body text-[15px] md:text-[18px] leading-[1.6] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl text-pretty">
            Let&apos;s discuss your project and turn your vision into a stunning digital reality.
            Free consultation, no obligations.
          </p>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 md:gap-4">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary hover:opacity-90 transition-opacity duration-150 font-label text-[14px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>

            <a
              href={SOCIAL_LINKS.email}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-150 font-label text-[14px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Send an Email
            </a>
          </div>
        </div>
      </section>

      {/* 7F. Footer — 4 Columns + Inline SVG Vector Icons */}
      <footer className="bg-light-surface dark:bg-dark-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-light-outline-variant dark:border-dark-outline-variant">
            {/* Col 1: Dhiman Codes */}
            <div className="col-span-2 lg:col-span-1 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-[6px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-mono text-[11px] font-semibold">
                  DC
                </span>
                <span className="font-headline text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Dhiman Codes
                </span>
              </div>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Custom web development and ERP software studio crafting high-performance digital
                systems across India.
              </p>
            </div>

            {/* Col 2: Services */}
            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-[11px] font-semibold text-light-on-surface dark:text-dark-on-surface uppercase tracking-wider">
                Services
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li>
                  <a
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#features');
                    }}
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    Custom Websites
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#features');
                    }}
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    UI/UX Engineering
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#features');
                    }}
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    ERP &amp; Billing Systems
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#features');
                    }}
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    SEO &amp; Performance
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Projects */}
            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-[11px] font-semibold text-light-on-surface dark:text-dark-on-surface uppercase tracking-wider">
                Projects
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li>
                  <a
                    href="https://brothersstravels.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    Brotherss Travels
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.dkcsm.org.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    DKCSM Institute ERP
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.bewes.org.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    Bright Eyes Welfare Society
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.sakshitelectronics.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    Sakshit Electronics &amp; Library
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div className="col-span-2 lg:col-span-1 flex flex-col gap-3">
              <h3 className="font-mono text-[11px] font-semibold text-light-on-surface dark:text-dark-on-surface uppercase tracking-wider">
                Contact
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li>
                  <a
                    href={SOCIAL_LINKS.email}
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    rdhimancoder@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.phone}
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface tabular-nums"
                  >
                    +91 72068 50065
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <span>Pan India Service</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar: Copyright + Vector SVG Social Icons */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-center sm:text-left">
              © 2026 Dhiman Codes. All rights reserved.
            </p>

            <div className="flex items-center gap-5">
              {/* X / Twitter */}
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="my-auto w-full max-w-lg max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] flex flex-col rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container p-4 sm:p-6 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant dark:border-dark-outline-variant shrink-0">
              <h2
                id="privacy-modal-title"
                className="font-title text-[16px] sm:text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Privacy Policy — Dhiman Codes
              </h2>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="p-1.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 sm:mt-4 space-y-3 font-body text-left text-[13px] leading-[20px] sm:text-[14px] sm:leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant overflow-y-auto pr-1">
              <p>
                At Dhiman Codes, we treat your project inquiries, operational data, and business
                information with strict confidentiality. Whenever you reach out via WhatsApp, email, or
                our project brief form, we collect only the details you choose to share—such as your name
                or business name, contact number or email address, selected plan, and project
                requirements—solely to understand your objectives, scope technical architecture, prepare
                accurate proposals, and deliver custom websites, web platforms, or ERP engineering
                services.
              </p>
              <p>
                We never sell, rent, lease, or trade your contact details, client lists, or project
                specifications to third-party marketers, lead aggregators, or data brokers. Information
                exchanged during initial discovery calls, staging reviews, workflow mapping, or active
                development stays strictly tied to planning, building, and supporting your project, and we
                readily sign non-disclosure agreements (NDAs) for sensitive ERP, billing, institutional,
                or custom software engagements upon request.
              </p>
              <p>
                To keep page loads fast and your visual experience consistent across visits, your light or
                dark interface theme preference is stored locally in your browser using{' '}
                <code className="font-mono text-[12px] sm:text-[13px] px-1 py-0.5 rounded bg-black/5 dark:bg-white/10 text-light-on-surface dark:text-dark-on-surface">
                  localStorage
                </code>{' '}
                rather than monitored through invasive cross-site ad trackers. If you ever have questions
                about how inquiry details are handled, want consultation notes updated or removed, or need
                to arrange an NDA for an upcoming ERP or web build, you can reach us directly at{' '}
                <a
                  href={SOCIAL_LINKS.email}
                  className="text-light-secondary dark:text-dark-secondary underline"
                >
                  rdhimancoder@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};