import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export function CareerOSLogoMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="careeros-logo-grad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22D3EE" />
          <stop offset="0.52" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="32" height="32" rx="9" fill="#0F172A" stroke="url(#careeros-logo-grad)" strokeWidth="1.6" />
      <path
        d="M18 8L26.5 13V23L18 28L9.5 23V13L18 8Z"
        stroke="url(#careeros-logo-grad)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="3.4" fill="#22D3EE" />
      <path d="M18 8V14.5M26.5 13L21 16.2M26.5 23L21 19.8M18 28V21.5M9.5 23L15 19.8M9.5 13L15 16.2" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.2" />
    </svg>
  );
}

interface Resilient3DVisualProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function Resilient3DVisual({ src, alt, fallbackTitle, className = '' }: Resilient3DVisualProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#101A35] via-[#0B1226] to-[#080D1B] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
          <Sparkles className="h-5 w-5" />
        </div>
        <span className="font-display text-sm font-semibold text-slate-200">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

/* Feature 2: Skill Intelligence — Digital Skill Graph with Animated Progress Bars */
export function SkillIntelligenceGraphic() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0D162E] via-[#091022] to-[#080D1B] p-5">
      <div className="bg-grid-architectural absolute inset-0 opacity-45" />
      <svg viewBox="0 0 360 230" className="relative z-10 h-full w-full" role="img" aria-label="Digital Skill Graph Visualization">
        <defs>
          <linearGradient id="sg-cyan-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id="sg-blue-purple" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <radialGradient id="sg-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left: Hexagonal Skill Polygon */}
        <circle cx="96" cy="115" r="78" fill="url(#sg-glow)" />
        {[64, 44, 24].map((r, idx) => (
          <polygon
            key={r}
            points={Array.from({ length: 6 }, (_, i) => {
              const a = (Math.PI / 3) * i - Math.PI / 2;
              return `${96 + r * Math.cos(a)},${115 + r * Math.sin(a)}`;
            }).join(' ')}
            fill="none"
            stroke="rgba(148,163,184,0.2)"
            strokeWidth={idx === 0 ? '1.1' : '0.8'}
          />
        ))}
        {/* Benchmark polygon */}
        <polygon
          points="96,62 142,88 139,141 96,162 54,138 56,88"
          fill="rgba(139,92,246,0.12)"
          stroke="#8B5CF6"
          strokeOpacity="0.55"
          strokeDasharray="4 3"
          strokeWidth="1.2"
        />
        {/* Active skill polygon */}
        <polygon
          points="96,55 151,85 144,144 96,168 48,139 58,90"
          fill="rgba(34,211,238,0.18)"
          stroke="#22D3EE"
          strokeWidth="1.8"
        />
        {[
          [96, 55],
          [151, 85],
          [144, 144],
          [96, 168],
          [48, 139],
          [58, 90],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.8" fill="#F8FAFC" stroke="#22D3EE" strokeWidth="1.5" />
        ))}

        {/* Connecting neural traces to bars */}
        <path d="M151 85 C172 85, 178 62, 196 62" fill="none" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1.2" className="animate-flow-line" />
        <path d="M155 115 L196 115" fill="none" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1.2" className="animate-flow-line" />
        <path d="M144 144 C168 144, 178 168, 196 168" fill="none" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.2" className="animate-flow-line" />

        {/* Right: Digital Progress Bars */}
        {[
          { y: 48, label: 'Distributed Systems', val: '92%', w: 128, grad: 'url(#sg-cyan-blue)' },
          { y: 101, label: 'PyTorch & CUDA', val: '88%', w: 118, grad: 'url(#sg-blue-purple)' },
          { y: 154, label: 'MLOps Evaluation', val: '94%', w: 132, grad: 'url(#sg-cyan-blue)' },
        ].map((bar) => (
          <g key={bar.label}>
            <text x="198" y={bar.y} fill="#CBD5E1" fontSize="10" fontFamily="DM Sans, sans-serif">
              {bar.label}
            </text>
            <text x="342" y={bar.y} textAnchor="end" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono, monospace">
              {bar.val}
            </text>
            <rect x="198" y={bar.y + 8} width="144" height="8" rx="4" fill="rgba(148,163,184,0.14)" />
            <rect x="198" y={bar.y + 8} width={bar.w} height="8" rx="4" fill={bar.grad} />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* Feature 5: Resume Builder — Floating Professional Resume Document with Laser Alignment Scan */
export function ResumeBuilderGraphic() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0F1933] via-[#0A1124] to-[#080D1B] p-5">
      <div className="bg-dot-matrix absolute inset-0 opacity-50" />
      <svg viewBox="0 0 360 230" className="relative z-10 h-full w-full" role="img" aria-label="Floating AI Resume Document">
        <defs>
          <linearGradient id="res-sheet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#162447" />
            <stop offset="100%" stopColor="#0C142B" />
          </linearGradient>
          <linearGradient id="res-laser" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Back depth sheet */}
        <rect x="92" y="28" width="184" height="184" rx="10" fill="#0B1329" stroke="rgba(139,92,246,0.3)" strokeWidth="1" transform="rotate(-4 184 120)" />

        {/* Main floating resume sheet */}
        <g>
          <rect x="88" y="20" width="184" height="190" rx="10" fill="url(#res-sheet)" stroke="rgba(59,130,246,0.45)" strokeWidth="1.2" />

          {/* Header block */}
          <rect x="104" y="36" width="28" height="28" rx="6" fill="rgba(34,211,238,0.16)" stroke="#22D3EE" strokeOpacity="0.5" />
          <circle cx="118" cy="46" r="4.5" fill="#22D3EE" />
          <path d="M110 58 C110 53, 126 53, 126 58" fill="#3B82F6" />

          <rect x="140" y="39" width="84" height="7" rx="3.5" fill="#F8FAFC" fillOpacity="0.9" />
          <rect x="140" y="52" width="112" height="5" rx="2.5" fill="#3B82F6" fillOpacity="0.6" />

          <line x1="104" y1="76" x2="256" y2="76" stroke="rgba(148,163,184,0.18)" />

          {/* Structured resume sections */}
          <rect x="104" y="88" width="52" height="5" rx="2.5" fill="#22D3EE" />
          <rect x="104" y="100" width="146" height="4.5" rx="2" fill="#94A3B8" fillOpacity="0.5" />
          <rect x="104" y="110" width="128" height="4.5" rx="2" fill="#94A3B8" fillOpacity="0.38" />

          <rect x="104" y="128" width="66" height="5" rx="2.5" fill="#8B5CF6" />
          <rect x="104" y="140" width="148" height="4.5" rx="2" fill="#94A3B8" fillOpacity="0.5" />
          <rect x="104" y="150" width="136" height="4.5" rx="2" fill="#94A3B8" fillOpacity="0.38" />
          <rect x="104" y="160" width="110" height="4.5" rx="2" fill="#94A3B8" fillOpacity="0.3" />

          {/* Metric callout blocks at bottom */}
          <rect x="104" y="176" width="68" height="20" rx="5" fill="rgba(34,211,238,0.12)" stroke="rgba(34,211,238,0.35)" />
          <text x="138" y="189" textAnchor="middle" fill="#22D3EE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            ATS 96/100
          </text>
          <rect x="180" y="176" width="76" height="20" rx="5" fill="rgba(139,92,246,0.14)" stroke="rgba(139,92,246,0.35)" />
          <text x="218" y="189" textAnchor="middle" fill="#DDD6FE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            +2.4x Impact
          </text>

          {/* Animated Laser Scan Sweep */}
          <g className="animate-scan-line">
            <rect x="88" y="64" width="184" height="2.5" fill="url(#res-laser)" />
          </g>
        </g>

        {/* Side floating validation nodes */}
        <circle cx="48" cy="84" r="6" fill="#22D3EE" fillOpacity="0.25" stroke="#22D3EE" />
        <path d="M54 84 L88 94" stroke="#22D3EE" strokeOpacity="0.4" strokeDasharray="4 3" />
        <circle cx="312" cy="144" r="6" fill="#8B5CF6" fillOpacity="0.25" stroke="#8B5CF6" />
        <path d="M306 144 L272 144" stroke="#8B5CF6" strokeOpacity="0.4" strokeDasharray="4 3" />
      </svg>
    </div>
  );
}

/* Feature 7: Job Matcher — Digital Network Connecting Student Nodes and Companies */
export function JobMatcherGraphic() {
  const companies = [
    { y: 50, name: 'ScaleCore AI', match: '96%', color: '#22D3EE' },
    { y: 115, name: 'VectorMesh', match: '93%', color: '#3B82F6' },
    { y: 180, name: 'Aether Labs', match: '89%', color: '#8B5CF6' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0D162E] via-[#091124] to-[#080D1B] p-5">
      <div className="bg-grid-architectural absolute inset-0 opacity-40" />
      <svg viewBox="0 0 360 230" className="relative z-10 h-full w-full" role="img" aria-label="Student to Company Compatibility Network">
        <defs>
          <radialGradient id="jm-hub" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Student Profile Node on Left */}
        <circle cx="72" cy="115" r="56" fill="url(#jm-hub)" />
        <circle cx="72" cy="115" r="34" fill="#101A35" stroke="#22D3EE" strokeWidth="1.6" />
        <circle cx="72" cy="115" r="22" fill="rgba(59,130,246,0.2)" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 3" />
        <text x="72" y="112" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          PROFILE
        </text>
        <text x="72" y="125" textAnchor="middle" fill="#22D3EE" fontSize="9" fontFamily="JetBrains Mono, monospace">
          91% READY
        </text>

        {/* Connecting Arcs + Company Nodes */}
        {companies.map((c) => (
          <g key={c.name}>
            <path
              d={`M106 115 C160 115, 165 ${c.y}, 218 ${c.y}`}
              fill="none"
              stroke={c.color}
              strokeOpacity="0.28"
              strokeWidth="2"
            />
            <path
              d={`M106 115 C160 115, 165 ${c.y}, 218 ${c.y}`}
              fill="none"
              stroke={c.color}
              strokeWidth="1.8"
              className="animate-flow-line"
            />
            <rect
              x="218"
              y={c.y - 20}
              width="124"
              height="40"
              rx="8"
              fill="#101A35"
              stroke={c.color}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <text x="230" y={c.y - 2} fill="#F8FAFC" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              {c.name}
            </text>
            <text x="230" y={c.y + 12} fill="#94A3B8" fontSize="8.5" fontFamily="DM Sans, sans-serif">
              Verified Fit
            </text>
            <text x="330" y={c.y + 4} textAnchor="end" fill={c.color} fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
              {c.match}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
