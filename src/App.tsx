import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { DashboardTab, RoleId } from './data/careerData';
import { CareerOSLogoMark } from './components/graphics/FeatureIllustrations';
import { NeuralBackdrop } from './components/graphics/NeuralBackdrop';
import { HeroSection } from './components/landing/HeroSection';
import { EcosystemSection } from './components/landing/EcosystemSection';
import { FeaturesSection } from './components/landing/FeaturesSection';
import { DashboardPreviewSection } from './components/landing/DashboardPreviewSection';
import { StudentDashboard } from './components/dashboard/StudentDashboard';

interface ToastMessage {
  id: number;
  text: string;
}

export default function App() {
  const [viewMode, setViewMode] = useState<'landing' | 'dashboard'>('landing');
  const [dashboardTab, setDashboardTab] = useState<DashboardTab>('overview');
  const [selectedRole, setSelectedRole] = useState<RoleId>('ml-systems');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((text: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const handleOpenDashboard = useCallback((tab: DashboardTab = 'overview') => {
    setDashboardTab(tab);
    setViewMode('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExitDashboard = useCallback(() => {
    setViewMode('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080D1B] text-[#F8FAFC]">
      <AnimatePresence mode="wait">
        {viewMode === 'landing' ? (
          <motion.div
            key="landing-view"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-h-screen overflow-x-hidden"
          >
            {/* Subtle Architectural Grid & Neural Particle Network */}
            <div aria-hidden="true" className="bg-grid-architectural pointer-events-none fixed inset-0 z-0 opacity-60" />
            <NeuralBackdrop />

            {/* 3-Zone Top Navigation Bar */}
            <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080D1B]/85 backdrop-blur-md">
              <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
                {/* Zone 1: Brand Wordmark */}
                <a
                  href="#"
                  className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0"
                >
                  <CareerOSLogoMark className="h-7 w-7 shrink-0" />
                  <span>CareerOS</span>
                </a>

                {/* Zone 2: Concise Single-Line Navigation Links */}
                <nav
                  aria-label="Primary Navigation"
                  className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
                >
                  <a
                    href="#ecosystem"
                    className="transition-colors hover:text-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    Ecosystem
                  </a>
                  <a
                    href="#features"
                    className="transition-colors hover:text-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    Capabilities
                  </a>
                  <a
                    href="#dashboard-preview"
                    className="transition-colors hover:text-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    Analytics
                  </a>
                  <a
                    href="#journey"
                    className="transition-colors hover:text-[#22D3EE] whitespace-nowrap shrink-0"
                  >
                    Timeline
                  </a>
                </nav>

                {/* Zone 3: Single Primary Action */}
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenDashboard('overview')}
                    className="btn-ai-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                  >
                    <span>Launch Dashboard</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </header>

            <main className="relative z-10">
              <HeroSection onOpenDashboard={handleOpenDashboard} />
              <EcosystemSection onOpenDashboard={handleOpenDashboard} />
              <FeaturesSection onOpenDashboard={handleOpenDashboard} />
              <DashboardPreviewSection
                selectedRole={selectedRole}
                onSelectRole={(role) => {
                  setSelectedRole(role);
                  pushToast(`Preview synced to ${role === 'ml-systems' ? 'ML Systems Engineer' : role === 'fullstack-ai' ? 'Full-Stack AI Engineer' : 'Product Data Scientist'}`);
                }}
                onOpenDashboard={handleOpenDashboard}
              />

              {/* Final Conversion Callout */}
              <section className="relative py-16 lg:py-24">
                <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
                  <div className="glass-surface-elevated relative overflow-hidden rounded-2xl p-8 text-center sm:p-12 lg:p-14">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#3B82F6]/20 blur-[100px]"
                    />
                    <h2
                      className="relative font-display text-3xl font-bold tracking-tight text-[#F8FAFC] lg:text-4xl"
                      style={{ textWrap: 'balance' }}
                    >
                      Built for Ambitious Engineers, Data Scientists, and Builders
                    </h2>
                    <p className="relative mx-auto mt-4 max-w-2xl text-base text-slate-300">
                      Step inside your interactive Student Dashboard to inspect skill gaps, complete verified portfolio projects, and practice AI-guided interviews.
                    </p>
                    <div className="relative mt-8 flex justify-center">
                      <button
                        type="button"
                        onClick={() => handleOpenDashboard('overview')}
                        className="btn-ai-primary inline-flex items-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold text-white cursor-pointer"
                      >
                        <span>Open Student Workspace</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </main>

            {/* Quiet Editorial Footer */}
            <footer className="relative z-10 border-t border-white/10 bg-[#080D1B]/95 py-10">
              <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
                <div className="flex items-center gap-2.5">
                  <CareerOSLogoMark className="h-6 w-6 shrink-0" />
                  <span className="font-display text-base font-bold text-[#F8FAFC]">CareerOS</span>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
                  <a href="#ecosystem" className="hover:text-white transition-colors">Ecosystem</a>
                  <a href="#features" className="hover:text-white transition-colors">Capabilities</a>
                  <a href="#dashboard-preview" className="hover:text-white transition-colors">Analytics</a>
                  <button
                    type="button"
                    onClick={() => handleOpenDashboard('overview')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Student Dashboard
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  © {new Date().getFullYear()} CareerOS. All rights reserved.
                </p>
              </div>
            </footer>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <StudentDashboard
              activeTab={dashboardTab}
              onChangeTab={setDashboardTab}
              selectedRole={selectedRole}
              onSelectRole={setSelectedRole}
              onExitDashboard={handleExitDashboard}
              onNotify={pushToast}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-5 bottom-5 z-50 flex flex-col gap-2.5"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-[#22D3EE]/35 bg-[#101A35]/95 px-4 py-3 text-xs font-medium text-[#F8FAFC] shadow-[0_12px_30px_rgba(2,6,23,0.85)]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22D3EE]" />
              <span>{t.text}</span>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
                aria-label="Dismiss notification"
                className="ml-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
