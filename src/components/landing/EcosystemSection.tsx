import { useState } from 'react';
import { ArrowUpRight, Briefcase, Compass, Cpu, FileText, FolderGit2, Layers, MessageSquare } from 'lucide-react';
import { DashboardTab, ECOSYSTEM_NODES, EcosystemNode } from '../../data/careerData';

interface EcosystemSectionProps {
  onOpenDashboard: (tab?: DashboardTab) => void;
}

const NODE_ICONS: Record<string, typeof Compass> = {
  discovery: Compass,
  skills: Layers,
  projects: FolderGit2,
  resume: FileText,
  interview: MessageSquare,
  jobs: Briefcase,
};

export function EcosystemSection({ onOpenDashboard }: EcosystemSectionProps) {
  const [activeId, setActiveId] = useState<string>('discovery');
  const activeNode: EcosystemNode =
    ECOSYSTEM_NODES.find((n) => n.id === activeId) ?? ECOSYSTEM_NODES[0];

  const centerX = 340;
  const centerY = 250;
  const radiusX = 235;
  const radiusY = 175;

  return (
    <section id="ecosystem" className="relative py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.09)_0%,transparent_70%)]"
      />

      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-medium tracking-wider text-[#22D3EE] uppercase">
            Connected Intelligence Architecture
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] lg:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Six Career Stages Orchestrated by One Copilot Core
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Select any node in the ecosystem to inspect how AI Career Copilot synchronizes discovery, skill calibration, project execution, and hiring match signals.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Interactive Neural Ecosystem Diagram */}
          <div className="glass-surface relative overflow-hidden rounded-2xl p-4 sm:p-6 lg:col-span-7">
            <div className="bg-dot-matrix absolute inset-0 opacity-35" />

            <div className="relative mx-auto aspect-[680/500] w-full max-w-[680px]">
              <svg
                viewBox="0 0 680 500"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Interactive CareerOS Ecosystem connecting AI Career Copilot to six career stages"
              >
                <defs>
                  <radialGradient id="eco-center-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
                    <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="eco-ring-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="50%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>

                {/* Orbital guide ellipses */}
                <ellipse
                  cx={centerX}
                  cy={centerY}
                  rx={radiusX}
                  ry={radiusY}
                  fill="none"
                  stroke="rgba(148,163,184,0.12)"
                  strokeDasharray="4 6"
                />
                <circle
                  cx={centerX}
                  cy={centerY}
                  r="116"
                  fill="none"
                  stroke="rgba(59,130,246,0.14)"
                />
                <circle cx={centerX} cy={centerY} r="108" fill="url(#eco-center-glow)" />

                {/* Connecting Curved Animated Neural Lines */}
                {ECOSYSTEM_NODES.map((node) => {
                  const rad = (node.angleDeg * Math.PI) / 180;
                  const nx = centerX + radiusX * Math.cos(rad);
                  const ny = centerY + radiusY * Math.sin(rad);
                  const ctrlX = (centerX + nx) / 2 + (centerY - ny) * 0.14;
                  const ctrlY = (centerY + ny) / 2 + (nx - centerX) * 0.14;
                  const isActive = node.id === activeId;
                  const pathD = `M ${centerX} ${centerY} Q ${ctrlX} ${ctrlY} ${nx} ${ny}`;

                  return (
                    <g key={node.id}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={node.accent}
                        strokeOpacity={isActive ? 0.55 : 0.18}
                        strokeWidth={isActive ? 2.8 : 1.4}
                      />
                      <path
                        d={pathD}
                        fill="none"
                        stroke={node.accent}
                        strokeWidth={isActive ? 2.6 : 1.4}
                        strokeOpacity={isActive ? 1 : 0.45}
                        className="animate-flow-line"
                      />
                      {/* Pulsating SVG Connection Point at Node Perimeter */}
                      <circle
                        cx={nx}
                        cy={ny}
                        r={isActive ? 9 : 6}
                        fill={node.accent}
                        fillOpacity={isActive ? 0.35 : 0.16}
                      >
                        {isActive && (
                          <animate
                            attributeName="r"
                            values="8;14;8"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Center AI Career Copilot Hub */}
              <div
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#22D3EE]/45 bg-[#101A35]/95 p-4 text-center shadow-[0_0_45px_rgba(34,211,238,0.28)]"
                style={{
                  left: '50%',
                  top: '50%',
                  width: 'clamp(112px, 21%, 144px)',
                  height: 'clamp(112px, 21%, 144px)',
                }}
              >
                <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/25 via-[#3B82F6]/25 to-[#8B5CF6]/25 text-[#22D3EE] border border-[#22D3EE]/40">
                  <Cpu className="h-4 w-4" />
                </div>
                <span className="font-display text-xs font-bold leading-tight text-[#F8FAFC] sm:text-sm">
                  AI Career Copilot
                </span>
                <span className="mt-0.5 font-mono text-[10px] text-[#22D3EE]">Central Core</span>
              </div>

              {/* 6 Interactive Outer Nodes */}
              {ECOSYSTEM_NODES.map((node) => {
                const rad = (node.angleDeg * Math.PI) / 180;
                const leftPct = ((centerX + radiusX * Math.cos(rad)) / 680) * 100;
                const topPct = ((centerY + radiusY * Math.sin(rad)) / 500) * 100;
                const isActive = node.id === activeId;
                const Icon = NODE_ICONS[node.id] ?? Compass;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActiveId(node.id)}
                    onClick={() => setActiveId(node.id)}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                      isActive
                        ? 'z-20 scale-105 border-[#22D3EE]/60 bg-[#101A35] text-white shadow-[0_0_26px_rgba(34,211,238,0.3)]'
                        : 'z-10 border-white/12 bg-[#080D1B]/90 text-slate-300 hover:border-[#3B82F6]/50 hover:text-white'
                    }`}
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        borderColor: `${node.accent}44`,
                        backgroundColor: `${node.accent}18`,
                        color: node.accent,
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-display text-xs font-semibold whitespace-nowrap">
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Intelligence Brief Panel */}
          <div className="glass-surface-elevated flex flex-col justify-between rounded-2xl p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-[#22D3EE]">
                  Active Stage · {activeNode.metric}
                </span>
                <span className="text-xs text-slate-400">Copilot Synced</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC]">
                {activeNode.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {activeNode.tagline}
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                <div>
                  <p className="text-xs font-medium text-slate-400">Intelligence Mechanism</p>
                  <p className="mt-1 text-sm text-slate-200">{activeNode.mechanism}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Measurable Student Outcome</p>
                  <p className="mt-1 text-sm text-slate-200">{activeNode.outcome}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {ECOSYSTEM_NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveId(n.id)}
                    aria-label={`Select ${n.label}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      n.id === activeId ? 'w-7 bg-[#22D3EE]' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenDashboard(activeNode.targetTab)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#3B82F6]/30 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inspect in Dashboard</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
