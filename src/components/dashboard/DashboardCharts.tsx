import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CheckCircle2, Circle } from 'lucide-react';
import {
  JobMatchItem,
  LearningProgressPoint,
  ProjectItem,
  SkillComparisonItem,
  SkillRadarPoint,
  TimelineMilestone,
} from '../../data/careerData';

/* 1. Animated Circular Career-Readiness Score */
export function CircularReadinessGauge({
  score,
  delta,
  roleLabel,
}: {
  score: number;
  delta: string;
  roleLabel: string;
}) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setAnimatedScore(score);
      return;
    }

    let raf = 0;
    const duration = 750;
    const start = performance.now();
    const from = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimatedScore(Math.round(from + (score - from) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="relative h-44 w-44">
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" role="img" aria-label={`Career readiness score ${score} percent`}>
          <defs>
            <linearGradient id="readiness-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="rgba(148, 163, 184, 0.14)"
            strokeWidth="12"
          />
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="url(#readiness-arc-grad)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.4))',
              transition: 'stroke-dashoffset 120ms ease-out',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-4xl font-bold tracking-tight text-[#F8FAFC] tabular-nums">
            {animatedScore}%
          </span>
          <span className="mt-0.5 text-[11px] font-medium text-[#22D3EE]">Readiness</span>
        </div>
      </div>

      <p className="mt-2 font-display text-sm font-semibold text-[#F8FAFC]">{roleLabel}</p>
      <p className="mt-1 font-mono text-xs text-slate-400">{delta}</p>
    </div>
  );
}

const CHART_TOOLTIP_STYLE = {
  backgroundColor: '#0B1226',
  border: '1px solid rgba(59, 130, 246, 0.35)',
  borderRadius: '10px',
  color: '#F8FAFC',
  fontSize: '12px',
  boxShadow: '0 12px 30px rgba(2, 6, 23, 0.7)',
};

/* 2. Skill Radar Chart */
export function SkillRadarChart({ data }: { data: SkillRadarPoint[] }) {
  return (
    <div className="h-[270px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="72%" data={data}>
          <PolarGrid stroke="rgba(148, 163, 184, 0.18)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: '#CBD5E1', fontSize: 11 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          <Radar
            name="Target Benchmark"
            dataKey="benchmark"
            stroke="#8B5CF6"
            strokeWidth={1.6}
            strokeDasharray="4 3"
            fill="#8B5CF6"
            fillOpacity={0.14}
            animationDuration={700}
          />
          <Radar
            name="Your Proficiency"
            dataKey="current"
            stroke="#22D3EE"
            strokeWidth={2.2}
            fill="#22D3EE"
            fillOpacity={0.28}
            animationDuration={850}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px', color: '#CBD5E1', paddingTop: '6px' }}
          />
          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* 3. Learning Progress Chart */
export function LearningProgressChart({ data }: { data: LearningProgressPoint[] }) {
  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="lp-readiness-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.38} />
              <stop offset="95%" stopColor="#22D3EE" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="lp-hours-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.32} />
              <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148, 163, 184, 0.1)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
          <Area
            type="monotone"
            dataKey="readiness"
            name="Readiness Index (%)"
            stroke="#22D3EE"
            strokeWidth={2.4}
            fill="url(#lp-readiness-fill)"
            animationDuration={850}
          />
          <Area
            type="monotone"
            dataKey="hours"
            name="Focused Lab Hours"
            stroke="#8B5CF6"
            strokeWidth={2}
            fill="url(#lp-hours-fill)"
            animationDuration={950}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/* 4. Skill Comparison Visualization */
export function SkillComparisonChart({ data }: { data: SkillComparisonItem[] }) {
  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
          <CartesianGrid stroke="rgba(148, 163, 184, 0.1)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="skill" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
          <Bar dataKey="you" name="Your Score" fill="#22D3EE" radius={[5, 5, 0, 0]} animationDuration={800} />
          <Bar dataKey="topQuartile" name="Top 25% Hires" fill="#3B82F6" radius={[5, 5, 0, 0]} animationDuration={900} />
          <Bar dataKey="marketAvg" name="Applicant Avg" fill="#475569" radius={[5, 5, 0, 0]} animationDuration={950} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* 5. Job Matching Compatibility Chart */
export function JobCompatibilityChart({ data }: { data: JobMatchItem[] }) {
  const palette = ['#22D3EE', '#3B82F6', '#8B5CF6', '#60A5FA'];
  return (
    <div className="h-[240px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 6, right: 20, left: 12, bottom: 6 }}
        >
          <CartesianGrid stroke="rgba(148, 163, 184, 0.1)" strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" domain={[60, 100]} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            type="category"
            dataKey="company"
            width={106}
            tick={{ fill: '#E2E8F0', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={CHART_TOOLTIP_STYLE}
            formatter={(value) => [`${value}% Compatibility`, 'Match Score']}
          />
          <Bar dataKey="compatibility" radius={[0, 6, 6, 0]} barSize={20} animationDuration={850}>
            {data.map((entry, idx) => (
              <Cell key={entry.company} fill={palette[idx % palette.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* 6. Project Completion Indicators */
export function ProjectCompletionList({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="space-y-4">
      {projects.map((proj) => (
        <div
          key={proj.id}
          className="rounded-xl border border-white/10 bg-[#080D1B]/70 p-4 transition-colors hover:border-[#3B82F6]/40"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-display text-sm font-semibold text-[#F8FAFC]">{proj.title}</p>
              <p className="mt-0.5 text-xs text-slate-400">
                {proj.domain} · {proj.stack}
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#22D3EE] tabular-nums">
              {proj.progress}%
            </span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] transition-all duration-700"
              style={{ width: `${proj.progress}%` }}
            />
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>{proj.status}</span>
            <span className="font-mono text-slate-300">{proj.impactMetric}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* 7. Career Growth Timeline */
export function CareerGrowthTimeline({
  milestones,
  onToggleMilestone,
}: {
  milestones: TimelineMilestone[];
  onToggleMilestone?: (id: string) => void;
}) {
  return (
    <div className="max-h-[340px] space-y-3 overflow-y-auto pr-2">
      {milestones.map((m) => (
        <div
          key={m.id}
          onClick={() => onToggleMilestone?.(m.id)}
          className={`flex items-start gap-3.5 rounded-xl border p-3.5 transition-colors ${
            onToggleMilestone ? 'cursor-pointer hover:border-[#22D3EE]/40' : ''
          } ${
            m.completed
              ? 'border-[#3B82F6]/25 bg-[#101A35]/65'
              : 'border-white/10 bg-[#080D1B]/65'
          }`}
        >
          <div className="mt-0.5 shrink-0">
            {m.completed ? (
              <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
            ) : (
              <Circle className="h-4 w-4 text-slate-500" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-[#22D3EE]">
                {m.phase} · {m.date}
              </span>
              <span className="font-mono text-slate-300">{m.impact}</span>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-[#F8FAFC]">{m.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{m.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
