import { ArrowRight } from 'lucide-react';
import { DashboardTab, ROLE_PROFILES, RoleId } from '../../data/careerData';
import {
  CareerGrowthTimeline,
  CircularReadinessGauge,
  JobCompatibilityChart,
  LearningProgressChart,
  ProjectCompletionList,
  SkillComparisonChart,
  SkillRadarChart,
} from '../dashboard/DashboardCharts';

interface DashboardPreviewSectionProps {
  selectedRole: RoleId;
  onSelectRole: (role: RoleId) => void;
  onOpenDashboard: (tab?: DashboardTab) => void;
}

export function DashboardPreviewSection({
  selectedRole,
  onSelectRole,
  onOpenDashboard,
}: DashboardPreviewSectionProps) {
  const profile = ROLE_PROFILES[selectedRole];

  return (
    <section id="dashboard-preview" className="relative py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[#3B82F6]/10 blur-[140px]"
      />

      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-wider text-[#22D3EE] uppercase">
              Live Telemetry Workspace
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Animated Student Readiness &amp; Skill Analytics
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Switch target engineering tracks below to watch CareerOS recalculate readiness scores, skill radars, project progress, and employer compatibility in real time.
            </p>
          </div>

          {/* Interactive Role Filter Segmented Control */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/12 bg-[#101A35]/85 p-1">
            {(Object.keys(ROLE_PROFILES) as RoleId[]).map((roleKey) => {
              const r = ROLE_PROFILES[roleKey];
              const active = selectedRole === roleKey;
              return (
                <button
                  key={roleKey}
                  type="button"
                  onClick={() => onSelectRole(roleKey)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white shadow-md'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {r.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Dashboard Grid */}
        <div className="glass-surface-elevated rounded-2xl p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Circular Readiness Score */}
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#080D1B]/75 p-5 lg:col-span-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Career Readiness Index</span>
                <span className="font-mono text-[#22D3EE]">{profile.matchedRolesCount} Matches</span>
              </div>
              <div className="my-4">
                <CircularReadinessGauge
                  score={profile.readinessScore}
                  delta={profile.readinessDelta}
                  roleLabel={profile.label}
                />
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-center">
                <div>
                  <p className="font-mono text-lg font-semibold text-[#F8FAFC] tabular-nums">
                    {profile.completedProjectsCount}
                  </p>
                  <p className="text-[11px] text-slate-400">Verified Builds</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-[#22D3EE] tabular-nums">
                    {profile.weeklyHours}h
                  </p>
                  <p className="text-[11px] text-slate-400">Weekly Velocity</p>
                </div>
              </div>
            </div>

            {/* Skill Radar Chart */}
            <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-5 lg:col-span-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Skill Radar vs Benchmark
                </h3>
                <span className="font-mono text-[11px] text-slate-400">6 Dimensions</span>
              </div>
              <SkillRadarChart data={profile.radarData} />
            </div>

            {/* Learning Progress Chart */}
            <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-5 lg:col-span-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Learning Trajectory
                </h3>
                <span className="font-mono text-[11px] text-[#22D3EE]">Jul – Dec</span>
              </div>
              <LearningProgressChart data={profile.learningProgress} />
            </div>

            {/* Skill Comparison Chart */}
            <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-5 lg:col-span-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Market Skill Comparison
                </h3>
                <span className="text-xs text-slate-400">You vs Top Quartile Hires</span>
              </div>
              <SkillComparisonChart data={profile.skillComparison} />
            </div>

            {/* Job Matching Compatibility Chart */}
            <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-5 lg:col-span-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Employer Compatibility Matrix
                </h3>
                <span className="font-mono text-xs text-[#22D3EE]">Top 4 Shortlisted</span>
              </div>
              <JobCompatibilityChart data={profile.jobMatches} />
            </div>

            {/* Project Completion Indicators */}
            <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-5 lg:col-span-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Project Completion Indicators
                </h3>
                <span className="text-xs text-slate-400">Live Spec Verification</span>
              </div>
              <ProjectCompletionList projects={profile.projects} />
            </div>

            {/* Career Growth Timeline */}
            <div id="journey" className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-5 lg:col-span-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Scrolling Career Growth Timeline
                </h3>
                <span className="font-mono text-xs text-slate-400">5 Phases</span>
              </div>
              <CareerGrowthTimeline milestones={profile.timeline} />
            </div>
          </div>

          <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-sm text-slate-300">
              Ready to interact with every module, test AI interviews, and simulate resume exports?
            </p>
            <button
              type="button"
              onClick={() => onOpenDashboard('overview')}
              className="btn-ai-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Enter Full Student Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
