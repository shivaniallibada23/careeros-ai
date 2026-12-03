import { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { COPILOT_SUGGESTIONS, DashboardTab } from '../../data/careerData';
import {
  JobMatcherGraphic,
  Resilient3DVisual,
  ResumeBuilderGraphic,
  SkillIntelligenceGraphic,
} from '../graphics/FeatureIllustrations';
import { ThreeNeuralOrb } from '../graphics/ThreeNeuralOrb';

interface FeaturesSectionProps {
  onOpenDashboard: (tab?: DashboardTab) => void;
}

interface FeatureCardConfig {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  spanClass: string;
  targetTab: DashboardTab;
  visualType: '3d-image' | 'svg-skill' | 'svg-resume' | 'svg-job';
  imageSrc?: string;
  imageAlt?: string;
}

const FEATURE_CARDS: FeatureCardConfig[] = [
  {
    id: 'guide',
    index: '01',
    title: 'AI Career Guide',
    category: 'Trajectory Calibration',
    description:
      'A precision holographic compass that maps your coursework, repository history, and market demand into high-conviction career pathways.',
    spanClass: 'lg:col-span-6',
    targetTab: 'overview',
    visualType: '3d-image',
    imageSrc: '/src/assets/images/feature_ai_compass_1796281506383.jpg',
    imageAlt: 'Futuristic 3D brushed titanium and glowing cyan career compass',
  },
  {
    id: 'skill-intel',
    index: '02',
    title: 'Skill Intelligence',
    category: 'Competency Telemetry',
    description:
      'Live digital skill graphs benchmark your systems, ML, and product fluency against top-quartile engineers with granular gap targets.',
    spanClass: 'lg:col-span-6',
    targetTab: 'skills',
    visualType: 'svg-skill',
  },
  {
    id: 'roadmap',
    index: '03',
    title: 'Learning Roadmap',
    category: 'Milestone Sequencing',
    description:
      'Adaptive multi-stage learning paths pair curated papers, interactive labs, and timed checkpoints to close specific role gaps.',
    spanClass: 'lg:col-span-4',
    targetTab: 'roadmap',
    visualType: '3d-image',
    imageSrc: '/src/assets/images/feature_learning_roadmap_1796281506116.jpg',
    imageAlt: '3D crystalline ascending learning pathway with floating knowledge tablets',
  },
  {
    id: 'project-builder',
    index: '04',
    title: 'Project Builder',
    category: 'Architecture Studio',
    description:
      'Turn ideas into deployed software with modular system blueprints, latency test harnesses, and automated verification specs.',
    spanClass: 'lg:col-span-4',
    targetTab: 'projects',
    visualType: '3d-image',
    imageSrc: '/src/assets/images/feature_project_builder_1796281504769.jpg',
    imageAlt: 'Sleek dark laptop projecting glowing holographic system architecture diagram',
  },
  {
    id: 'resume-builder',
    index: '05',
    title: 'Resume Builder',
    category: 'ATS Verification',
    description:
      'Transforms verified project telemetry into crisp, quantified bullet points calibrated to specific engineering hiring rubrics.',
    spanClass: 'lg:col-span-4',
    targetTab: 'overview',
    visualType: 'svg-resume',
  },
  {
    id: 'ai-interview',
    index: '06',
    title: 'AI Interview',
    category: 'Voice & Design Loops',
    description:
      'Practice live system architecture and behavioral interviews with an adaptive AI interviewer that probes trade-offs in real time.',
    spanClass: 'lg:col-span-6',
    targetTab: 'interview',
    visualType: '3d-image',
    imageSrc: '/src/assets/images/feature_ai_interview_1796281505736.jpg',
    imageAlt: 'Holographic video interview interface displaying luminescent geometric AI voice orb',
  },
  {
    id: 'job-matcher',
    index: '07',
    title: 'Job Matcher',
    category: 'Compatibility Network',
    description:
      'Bipartite graph matching links your verified readiness score and tech stack directly to hiring engineering teams.',
    spanClass: 'lg:col-span-6',
    targetTab: 'jobs',
    visualType: 'svg-job',
  },
];

export function FeaturesSection({ onOpenDashboard }: FeaturesSectionProps) {
  const copilotPairs = COPILOT_SUGGESTIONS['ml-systems'];
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [customInput, setCustomInput] = useState('');
  const [customReply, setCustomReply] = useState<string | null>(null);

  const handleAskCopilot = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    setCustomReply(
      `Based on your 91% ML Systems readiness profile, focus on "${trimmed}" by shipping the remaining 2 gRPC benchmarks in your Feature Store project—projected +4.2% compatibility lift across top inference teams.`
    );
    setCustomInput('');
  };

  return (
    <section id="features" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-wider text-[#22D3EE] uppercase">
              Full-Stack Career Architecture
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Eight Specialized AI Engines, Visually Engineered
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Every capability ships with real-time telemetry, custom visual diagnostics, and one-click execution inside your student workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {FEATURE_CARDS.map((card) => (
            <article
              key={card.id}
              onClick={() => onOpenDashboard(card.targetTab)}
              className={`gradient-border-card group flex flex-col overflow-hidden rounded-2xl cursor-pointer ${card.spanClass}`}
            >
              {/* Visual Viewport */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#080D1B]">
                {card.visualType === '3d-image' && card.imageSrc && (
                  <Resilient3DVisual
                    src={card.imageSrc}
                    alt={card.imageAlt ?? card.title}
                    fallbackTitle={card.title}
                    className="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                )}
                {card.visualType === 'svg-skill' && <SkillIntelligenceGraphic />}
                {card.visualType === 'svg-resume' && <ResumeBuilderGraphic />}
                {card.visualType === 'svg-job' && <JobMatcherGraphic />}
              </div>

              {/* Clean Typography Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>
                      {card.index}. {card.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#22D3EE]" />
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {card.description}
                  </p>
                </div>
              </div>
            </article>
          ))}

          {/* Feature 08: AI Career Copilot — Interactive 3D Three.js Orb + Conversational Interface */}
          <article className="gradient-border-card overflow-hidden rounded-2xl lg:col-span-12">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Dedicated Clean WebGL Container (Zero backdrop-filter over canvas) */}
              <div className="relative flex min-h-[300px] flex-col justify-between border-b border-white/10 bg-[#080D1B] lg:col-span-5 lg:min-h-[360px] lg:border-r lg:border-b-0">
                <div className="h-[290px] w-full lg:h-[360px]">
                  <ThreeNeuralOrb accentHex="#22D3EE" interactive />
                </div>
                <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#22D3EE]">Interactive 3D Neural Core</span>
                  <span>Move pointer to inspect</span>
                </div>
              </div>

              {/* Conversational Copilot Interface */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>08. Real-Time Reasoning Engine</span>
                    <button
                      type="button"
                      onClick={() => onOpenDashboard('overview')}
                      className="inline-flex items-center gap-1 font-medium text-[#22D3EE] hover:underline cursor-pointer"
                    >
                      <span>Open Copilot Workspace</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
                    AI Career Copilot
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Ask strategic questions about skill gaps, portfolio sequencing, or interview readiness. Copilot reasons directly over your live CareerOS telemetry.
                  </p>

                  {/* Prompt Selector Buttons */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {copilotPairs.map((item, idx) => (
                      <button
                        key={item.prompt}
                        type="button"
                        onClick={() => {
                          setSelectedPromptIdx(idx);
                          setCustomReply(null);
                        }}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          selectedPromptIdx === idx && !customReply
                            ? 'border-[#22D3EE]/60 bg-[#22D3EE]/15 text-[#F8FAFC]'
                            : 'border-white/12 bg-[#080D1B]/60 text-slate-300 hover:border-[#3B82F6]/45 hover:text-white'
                        }`}
                      >
                        {item.prompt}
                      </button>
                    ))}
                  </div>

                  {/* Copilot Response Stream Box */}
                  <div className="mt-4 rounded-xl border border-white/10 bg-[#080D1B]/85 p-4">
                    <p className="font-mono text-[11px] text-[#22D3EE]">
                      Copilot Analysis · Context: ML Systems Engineer
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {customReply ?? copilotPairs[selectedPromptIdx].reply}
                    </p>
                  </div>
                </div>

                {/* Live Ask Input */}
                <form onSubmit={handleAskCopilot} className="mt-4 flex items-center gap-2">
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="Ask Copilot about your roadmap, resume, or target role..."
                    className="w-full rounded-xl border border-white/12 bg-[#080D1B] px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#22D3EE]/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Send prompt to AI Career Copilot"
                    className="btn-ai-primary inline-flex h-10 w-11 shrink-0 items-center justify-center rounded-xl text-white cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
