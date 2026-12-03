import { ArrowRight, Compass, TrendingUp } from 'lucide-react';
import { DashboardTab } from '../../data/careerData';
import { Resilient3DVisual } from '../graphics/FeatureIllustrations';

interface HeroSectionProps {
  onOpenDashboard: (tab?: DashboardTab) => void;
}

const PROOF_METRICS = [
  { value: '94%', label: 'Interview callback conversion across verified cohorts' },
  { value: '12,400+', label: 'Live engineering & data skill nodes mapped' },
  { value: '3.2x', label: 'Faster portfolio readiness vs unguided prep' },
  { value: '480+', label: 'Hiring teams matched via verified skill graphs' },
];

export function HeroSection({ onOpenDashboard }: HeroSectionProps) {
  return (
    <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Soft Radial Atmospheric Halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[460px] rounded-full bg-[#3B82F6]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/6 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/15 blur-[130px]"
      />

      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="mb-4 text-xs font-medium tracking-wider text-[#22D3EE] uppercase">
              Intelligent Career Operating System
            </p>

            <h1
              className="font-display font-bold tracking-tight text-[#F8FAFC] leading-[1.08]"
              style={{
                fontSize: 'clamp(2.35rem, 4.1vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Your Entire Career Journey,{' '}
              <span className="bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                Powered by AI.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 lg:text-[17px]">
              CareerOS connects skill intelligence, guided engineering builds, ATS-aligned resume architecture, realistic AI interviews, and verified role matching in one unified workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenDashboard('overview')}
                className="btn-ai-primary inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <span>Open Student Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#ecosystem"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#101A35]/70 px-5 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#3B82F6]/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Compass className="h-4 w-4 text-[#22D3EE]" />
                <span>Explore Ecosystem</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              <span>Skill Graph Calibration</span>
              <span aria-hidden="true">·</span>
              <span>Production Project Specs</span>
              <span aria-hidden="true">·</span>
              <span>Direct Employer Matching</span>
            </div>
          </div>

          {/* Right Futuristic 3D Visual Ecosystem */}
          <div className="relative flex items-center lg:col-span-7">
            <div className="glass-surface-elevated relative w-full overflow-hidden rounded-2xl p-2.5 sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#080D1B]">
                <Resilient3DVisual
                  src="/src/assets/images/hero_ai_ecosystem_1796281504389.jpg"
                  alt="Futuristic 3D AI brain core connected by luminous neural lines to floating career analytics tablets and growth trajectory"
                  fallbackTitle="CareerOS Neural Core"
                  className="transition-transform duration-700 hover:scale-[1.02]"
                />

                {/* Edge Vignette for Seamless Glass Blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1B]/85 via-transparent to-[#080D1B]/25"
                />

                {/* Floating Digital Student Profile Card (Top Left Corner) */}
                <div className="animate-float-slow absolute top-3.5 left-3.5 hidden sm:flex items-center gap-3 rounded-xl border border-white/15 bg-[#080D1B]/85 px-3.5 py-2.5 backdrop-blur-md shadow-xl">
                  <div className="h-10 w-10 overflow-hidden rounded-lg border border-[#22D3EE]/40 shrink-0">
                    <Resilient3DVisual
                      src="/src/assets/images/student_profile_avatar_1796281506529.jpg"
                      alt="Maya Lin student profile"
                      fallbackTitle="ML"
                    />
                  </div>
                  <div>
                    <p className="font-display text-xs font-semibold text-[#F8FAFC]">Maya Lin</p>
                    <p className="text-[11px] text-slate-400">CS Senior · Readiness 91%</p>
                  </div>
                </div>

                {/* Floating Skill Cards (Top Right Corner) */}
                <div className="animate-float-alt absolute top-3.5 right-3.5 hidden md:block w-52 rounded-xl border border-white/15 bg-[#080D1B]/85 p-3 backdrop-blur-md shadow-xl">
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-200">Live Skill Matrix</span>
                    <span className="font-mono text-[#22D3EE]">ML Systems</span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                        <span>Distributed Systems</span>
                        <span className="font-mono text-slate-200">92%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-[#22D3EE] to-[#3B82F6]" />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                        <span>PyTorch &amp; CUDA</span>
                        <span className="font-mono text-slate-200">88%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Glowing Career Growth Chart Card (Bottom Left/Right Bar) */}
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex flex-col justify-between gap-3 rounded-xl border border-white/15 bg-[#080D1B]/88 px-4 py-3 backdrop-blur-md sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#F8FAFC]">Career Trajectory Index</p>
                      <p className="text-[11px] text-slate-400">
                        4 verified deployments · 28 matched roles
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg viewBox="0 0 110 34" className="h-8 w-28 overflow-visible" aria-hidden="true">
                      <defs>
                        <linearGradient id="hero-spark" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="100%" stopColor="#22D3EE" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 28 C18 26, 26 19, 42 20 C58 21, 66 10, 82 11 C94 12, 100 5, 108 3"
                        fill="none"
                        stroke="url(#hero-spark)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle cx="108" cy="3" r="3" fill="#22D3EE" />
                    </svg>
                    <span className="font-mono text-xs font-semibold text-[#22D3EE]">+28% Q4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((item) => (
            <div key={item.value} className="space-y-1">
              <p className="font-mono text-2xl font-semibold tracking-tight text-[#F8FAFC] lg:text-3xl">
                {item.value}
              </p>
              <p className="text-sm leading-snug text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
