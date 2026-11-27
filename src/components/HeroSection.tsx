import React, { Suspense, useEffect, useState } from 'react';
import { X, Monitor, Lightbulb, ArrowUpRight } from 'lucide-react';
import { CYCLING_PHRASES, HERO_STATS } from '../data/studioData';
import type { ScreenMode, StudioPropId } from './StudioScene3D';

const StudioScene3D = React.lazy(() =>
  import('./StudioScene3D').then((module) => ({ default: module.StudioScene3D }))
);

interface HeroSectionProps {
  isDark: boolean;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isDark, onNavigate }) => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [lampOn, setLampOn] = useState(true);
  const [screenMode, setScreenMode] = useState<ScreenMode>('ERP');
  const [hudMessage, setHudMessage] = useState(
    'Tap the desk lamp, dual monitors, notebook, or mug in 3D space—or use quick controls below.'
  );
  const [screenModalOpen, setScreenModalOpen] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % CYCLING_PHRASES.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const handleToggleLamp = () => {
    setLampOn((prev) => {
      const next = !prev;
      setHudMessage(
        next
          ? 'Warm studio desk lamp illuminated.'
          : 'Desk lamp dimmed to ambient monitor glow.'
      );
      return next;
    });
  };

  const handleToggleMonitor = () => {
    setScreenMode((prev) => {
      const next: ScreenMode = prev === 'ERP' ? 'CODE' : 'ERP';
      setHudMessage(
        next === 'ERP'
          ? 'Inspecting live Dhiman ERP telemetry dashboard.'
          : 'Inspecting React Three Fiber studio source code.'
      );
      return next;
    });
  };

  const handlePropInteract = (propId: StudioPropId) => {
    if (propId === 'lamp') {
      handleToggleLamp();
    } else if (propId === 'monitor') {
      handleToggleMonitor();
    } else if (propId === 'laptop') {
      setHudMessage('Jumping to live client portfolio showcase...');
      onNavigate('#showcase');
    } else if (propId === 'notebook') {
      setHudMessage('Opening transparent project pricing & ERP tiers...');
      onNavigate('#pricing');
    } else if (propId === 'mug') {
      setHudMessage('Ready for a quick consultation? Jumping to contact...');
      onNavigate('#cta');
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-end lg:justify-center"
    >
      {/* Live 3D Studio Scene */}
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-light-surface-container-low via-light-surface to-light-surface-container dark:from-dark-surface-container-low dark:via-dark-surface dark:to-dark-surface-container animate-pulse"
          />
        }
      >
        <StudioScene3D
          isDark={isDark}
          lampOn={lampOn}
          screenMode={screenMode}
          onPropInteract={handlePropInteract}
          onToggleLamp={handleToggleLamp}
          onToggleMonitor={handleToggleMonitor}
        />
      </Suspense>

      {/* Responsive Readability Scrim (Vertical on Mobile, Horizontal on Desktop) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-light-surface via-light-surface/85 to-transparent lg:bg-gradient-to-r lg:from-light-surface/95 lg:via-light-surface/75 lg:to-transparent dark:from-dark-surface dark:via-dark-surface/80 dark:to-transparent dark:lg:from-dark-surface/95 dark:lg:via-dark-surface/70 dark:lg:to-transparent"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-28 pb-10 md:pb-16 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Column: Copy, CTAs & Metrics */}
          <div className="lg:col-span-7 flex flex-col items-start gap-5 md:gap-6 pointer-events-auto">
            {/* Unboxed Architectural Kicker */}
            <p className="font-mono text-[12px] md:text-[13px] font-medium tracking-wide text-light-secondary dark:text-dark-secondary">
              Custom Web Development &amp; ERP Solutions for Indian Businesses
            </p>

            {/* Main Headline + Cycling Phrase */}
            <h1 className="font-display text-[34px] leading-[1.14] md:text-[56px] lg:text-[64px] md:leading-[1.06] tracking-[-0.03em] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              We Build Websites That
              <span className="block text-light-secondary dark:text-dark-secondary mt-1 min-h-[1.2em]">
                <span key={phraseIdx} className="inline-block phrase-animate">
                  {CYCLING_PHRASES[phraseIdx]}
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="font-body text-[15px] md:text-[18px] leading-[1.6] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              Premium website development services delivering stunning, high-performance digital
              experiences. From startups to enterprises in PAN India— we craft websites that convert
              visitors into customers.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4">
              <a
                href="#cta"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#cta');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity duration-150 font-label text-[14px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Start Your Project →
              </a>

              <a
                href="#showcase"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#showcase');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-150 font-label text-[14px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                View Our Work
              </a>
            </div>

            {/* Mobile HUD placed cleanly above stats on small screens, desktop places HUD on right */}
            <div className="lg:hidden w-full rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 p-3.5 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-[11px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
                  3D Studio · Interactive
                </span>
                <button
                  type="button"
                  onClick={() => setScreenModalOpen(true)}
                  className="font-mono text-[11px] font-medium text-light-secondary dark:text-dark-secondary underline underline-offset-2 cursor-pointer"
                >
                  Open Screen View
                </button>
              </div>
              <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {hudMessage}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2.5 pt-2.5 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <button
                  type="button"
                  onClick={handleToggleLamp}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface cursor-pointer whitespace-nowrap"
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  Lamp: {lampOn ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={handleToggleMonitor}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface cursor-pointer whitespace-nowrap"
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  Screen: {screenMode}
                </button>
              </div>
            </div>

            {/* 4 Metrics Strip */}
            <dl className="w-full pt-5 md:pt-6 mt-1 border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <dt className="font-mono text-[11px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {stat.label}
                  </dt>
                  <dd className="font-headline text-[24px] leading-[32px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column (Desktop): Interactive 3D Spatial HUD */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-end gap-2 pointer-events-auto">
            <div className="w-full max-w-sm rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] font-medium text-light-secondary dark:text-dark-secondary uppercase tracking-wider">
                  3D Studio Desk · Interactive
                </span>
                <button
                  type="button"
                  onClick={() => setScreenModalOpen(true)}
                  className="font-mono text-[11px] font-medium text-light-secondary dark:text-dark-secondary hover:underline underline-offset-2 cursor-pointer"
                >
                  Inspect Screen
                </button>
              </div>
              <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant min-h-[40px]">
                {hudMessage}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <button
                  type="button"
                  onClick={handleToggleLamp}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-light-secondary dark:hover:border-dark-secondary font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  Lamp: {lampOn ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={handleToggleMonitor}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-light-secondary dark:hover:border-dark-secondary font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  Screen: {screenMode}
                </button>
                <a
                  href="#showcase"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#showcase');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-light-secondary dark:hover:border-dark-secondary font-mono text-[11px] text-light-secondary dark:text-dark-secondary transition-colors whitespace-nowrap"
                >
                  Inspect Work →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Monitor Screen Preview Modal */}
      {screenModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="screen-preview-title"
          onClick={() => setScreenModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-xl border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-dark-outline-variant bg-dark-surface-container-low">
              <div className="flex items-center gap-3">
                <h2 id="screen-preview-title" className="font-mono text-xs font-semibold tracking-wider text-dark-secondary uppercase">
                  {screenMode === 'ERP' ? 'Dhiman ERP · Live Telemetry Preview' : 'StudioScene3D · React Three Fiber'}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleMonitor}
                  className="px-3 py-1 rounded-md border border-dark-outline-variant text-xs font-mono hover:border-dark-secondary cursor-pointer"
                >
                  Switch to {screenMode === 'ERP' ? 'CODE' : 'ERP'}
                </button>
                <button
                  type="button"
                  onClick={() => setScreenModalOpen(false)}
                  aria-label="Close screen preview"
                  className="p-1.5 rounded-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 md:p-6">
              {screenMode === 'ERP' ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 rounded-lg bg-dark-surface border border-dark-outline-variant">
                      <span className="font-mono text-[11px] text-dark-on-surface-variant">System Uptime</span>
                      <div className="font-headline text-2xl font-bold text-success-bright tabular-nums mt-1">99.9%</div>
                    </div>
                    <div className="p-4 rounded-lg bg-dark-surface border border-dark-outline-variant">
                      <span className="font-mono text-[11px] text-dark-on-surface-variant">Monthly Billing</span>
                      <div className="font-headline text-2xl font-bold text-dark-on-surface tabular-nums mt-1">₹18.4L</div>
                    </div>
                    <div className="p-4 rounded-lg bg-dark-surface border border-dark-outline-variant">
                      <span className="font-mono text-[11px] text-dark-on-surface-variant">Active Records</span>
                      <div className="font-headline text-2xl font-bold text-dark-secondary tabular-nums mt-1">1,420</div>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-dark-surface border border-dark-outline-variant">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-dark-on-surface-variant">GST Invoices &amp; Stock Throughput (12 Months)</span>
                      <span className="font-mono text-xs text-success-bright">+180% Conversion</span>
                    </div>
                    <div className="flex items-end gap-2 h-28 pt-2">
                      {[42, 58, 51, 72, 65, 84, 79, 92, 88, 96, 91, 100].map((val, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t bg-accent hover:bg-accent-bright transition-colors"
                          style={{ height: `${val}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <pre className="p-4 rounded-lg bg-dark-surface border border-dark-outline-variant font-mono text-xs md:text-sm text-emerald-400 overflow-x-auto leading-relaxed">
{`import { Canvas, useFrame } from '@react-three/fiber';
import { DeskSetup } from './StudioScene3D';

export function DhimanStudio({ lampOn }: { lampOn: boolean }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 45, position: [2.2, 2.15, 5.4] }}>
      <DeskSetup lamp={lampOn} mode="ERP" />
      <ScrollCameraRig dollySpeed={3.4} />
    </Canvas>
  );
}`}
                </pre>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => {
                    setScreenModalOpen(false);
                    onNavigate('#showcase');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-dark-secondary text-dark-on-secondary font-label text-xs font-semibold cursor-pointer"
                >
                  Explore Client Projects
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};