import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  Download,
  FolderGit2,
  Layers,
  LayoutDashboard,
  Menu,
  MessageSquare,
  RefreshCw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  COPILOT_SUGGESTIONS,
  DashboardTab,
  ROLE_PROFILES,
  RoleId,
} from '../../data/careerData';
import {
  CareerOSLogoMark,
  JobMatcherGraphic,
  Resilient3DVisual,
  ResumeBuilderGraphic,
  SkillIntelligenceGraphic,
} from '../graphics/FeatureIllustrations';
import { ThreeNeuralOrb } from '../graphics/ThreeNeuralOrb';
import {
  CareerGrowthTimeline,
  CircularReadinessGauge,
  JobCompatibilityChart,
  LearningProgressChart,
  ProjectCompletionList,
  SkillComparisonChart,
  SkillRadarChart,
} from './DashboardCharts';

interface StudentDashboardProps {
  activeTab: DashboardTab;
  onChangeTab: (tab: DashboardTab) => void;
  selectedRole: RoleId;
  onSelectRole: (role: RoleId) => void;
  onExitDashboard: () => void;
  onNotify: (message: string) => void;
}

const NAV_ITEMS: { id: DashboardTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'skills', label: 'Skill Intelligence', icon: Layers },
  { id: 'roadmap', label: 'Learning Roadmap', icon: Compass },
  { id: 'projects', label: 'Project Builder', icon: FolderGit2 },
  { id: 'interview', label: 'AI Interview', icon: MessageSquare },
  { id: 'jobs', label: 'Job Matcher', icon: Briefcase },
];

const INTERVIEW_QUESTIONS: Record<RoleId, string[]> = {
  'ml-systems': [
    'Design a multi-tenant Triton inference router that maintains p99 latency under 45ms during bursty traffic.',
    'How do you profile and eliminate KV-cache memory fragmentation in continuous batching loops?',
    'Explain when INT4 quantization degrades reasoning accuracy and how you validate it automatically.',
  ],
  'fullstack-ai': [
    'How would you architect optimistic UI updates for a streaming tool-calling AI assistant without state tearing?',
    'Walk through hybrid lexical + pgvector retrieval ranking and how you measure precision@5.',
    'Design a rate-limited server proxy that streams structured JSON chunks safely to React clients.',
  ],
  'data-scientist': [
    'Day-7 user retention dropped 5.4% after a pricing layout change. Structure your diagnostic investigation.',
    'How does CUPED variance reduction accelerate A/B test readouts, and when does it fail?',
    'Present a churn uplift experiment result to a VP of Product with conflicting revenue goals.',
  ],
};

export function StudentDashboard({
  activeTab,
  onChangeTab,
  selectedRole,
  onSelectRole,
  onExitDashboard,
  onNotify,
}: StudentDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [completedMilestoneOverrides, setCompletedMilestoneOverrides] = useState<
    Record<string, boolean>
  >({});
  const [copilotInput, setCopilotInput] = useState('');
  const [copilotHistory, setCopilotHistory] = useState<
    { role: 'user' | 'assistant'; text: string }[]
  >([]);
  const [interviewIdx, setInterviewIdx] = useState(0);
  const [interviewDraft, setInterviewDraft] = useState('');
  const [interviewScore, setInterviewScore] = useState<number | null>(null);

  const profile = ROLE_PROFILES[selectedRole];
  const suggestions = COPILOT_SUGGESTIONS[selectedRole];
  const interviewPrompts = INTERVIEW_QUESTIONS[selectedRole];

  const milestones = profile.timeline.map((m) => ({
    ...m,
    completed:
      completedMilestoneOverrides[m.id] !== undefined
        ? completedMilestoneOverrides[m.id]
        : m.completed,
  }));

  useEffect(() => {
    setCopilotHistory([
      {
        role: 'assistant',
        text: `Synced to ${profile.label} (${profile.readinessScore}% ready). Ask me to prioritize a gap, audit a project, or run a quick interview drill.`,
      },
    ]);
    setInterviewIdx(0);
    setInterviewScore(null);
    setInterviewDraft('');
  }, [selectedRole, profile.label, profile.readinessScore]);

  const triggerSkeletonTransition = () => {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 260);
  };

  const handleRoleSwitch = (role: RoleId) => {
    setRoleDropdownOpen(false);
    if (role === selectedRole) return;
    triggerSkeletonTransition();
    onSelectRole(role);
    onNotify(`Target track updated to ${ROLE_PROFILES[role].label}`);
  };

  const handleTabSwitch = (tab: DashboardTab) => {
    setSidebarOpen(false);
    if (tab === activeTab) return;
    triggerSkeletonTransition();
    onChangeTab(tab);
  };

  const handleToggleMilestone = (id: string) => {
    const current = milestones.find((m) => m.id === id);
    if (!current) return;
    const nextState = !current.completed;
    setCompletedMilestoneOverrides((prev) => ({ ...prev, [id]: nextState }));
    onNotify(
      nextState
        ? `Milestone marked complete: ${current.title}`
        : `Milestone reopened: ${current.title}`
    );
  };

  const handleSendCopilot = (promptText?: string) => {
    const query = (promptText ?? copilotInput).trim();
    if (!query) return;

    const matchedSuggestion = suggestions.find(
      (s) => s.prompt.toLowerCase() === query.toLowerCase()
    );
    const replyText = matchedSuggestion
      ? matchedSuggestion.reply
      : `For your ${profile.label} track (${profile.readinessScore}% readiness), prioritizing "${query}" directly supports your top match at ${profile.jobMatches[0].company} (${profile.jobMatches[0].compatibility}% fit). Focus on measurable latency and eval metrics in your next sprint.`;

    setCopilotHistory((prev) => [
      ...prev,
      { role: 'user', text: query },
      { role: 'assistant', text: replyText },
    ]);
    if (!promptText) setCopilotInput('');
  };

  const handleEvaluateInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interviewDraft.trim()) return;
    const words = interviewDraft.trim().split(/\s+/).length;
    const computed = Math.min(97, Math.max(76, 74 + Math.min(20, Math.floor(words / 3))));
    setInterviewScore(computed);
    onNotify(`AI Interview response scored ${computed}/100`);
  };

  const currentNavLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label ?? 'Overview';

  return (
    <div className="relative flex min-h-screen bg-[#080D1B] text-[#F8FAFC]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
        />
      )}

      {/* Glass-Like Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col justify-between border-r border-white/10 bg-[#0B1226]/95 p-5 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <button
              type="button"
              onClick={onExitDashboard}
              className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none"
            >
              <CareerOSLogoMark className="h-8 w-8 shrink-0" />
              <span className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]">
                CareerOS
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 space-y-1.5" aria-label="Dashboard Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabSwitch(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#3B82F6]/90 to-[#8B5CF6]/90 text-white shadow-[0_8px_22px_-6px_rgba(59,130,246,0.55)]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-[#22D3EE]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Compact Sidebar AI Readiness Summary */}
          <div className="mt-7 rounded-xl border border-[#3B82F6]/25 bg-[#101A35]/70 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Readiness Goal</span>
              <span className="font-mono font-semibold text-[#22D3EE] tabular-nums">
                {profile.readinessScore}% / 95%
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] transition-all duration-500"
                style={{ width: `${profile.readinessScore}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-400">
              {profile.matchedRolesCount} hiring teams matched in your cohort.
            </p>
          </div>
        </div>

        {/* Modern Student Profile Footer */}
        <div className="space-y-3 border-t border-white/10 pt-5">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101A35]/60 p-2.5">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#22D3EE]/35">
              <Resilient3DVisual
                src="/src/assets/images/student_profile_avatar_1796281506529.jpg"
                alt="Maya Lin profile"
                fallbackTitle="ML"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-[#F8FAFC]">
                Maya Lin
              </p>
              <p className="truncate text-xs text-slate-400">B.S. Computer Science</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExitDashboard}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-transparent px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#3B82F6]/45 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Product Overview</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Workspace Header */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#080D1B]/90 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg border border-white/12 p-2 text-slate-300 hover:text-white lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Workspace</span>
              <span className="text-slate-600">/</span>
              <span className="font-display font-semibold text-[#F8FAFC]">{currentNavLabel}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Target Role Dropdown Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setRoleDropdownOpen((o) => !o)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#101A35] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 whitespace-nowrap cursor-pointer"
              >
                <span className="text-slate-400">Track:</span>
                <span>{profile.label}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#22D3EE]" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl border border-white/15 bg-[#101A35] p-1.5 shadow-2xl z-50">
                  {(Object.keys(ROLE_PROFILES) as RoleId[]).map((key) => {
                    const r = ROLE_PROFILES[key];
                    const active = key === selectedRole;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleRoleSwitch(key)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#3B82F6]/25 font-semibold text-[#F8FAFC]'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span>{r.label}</span>
                        <span className="font-mono text-[#22D3EE]">{r.readinessScore}%</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                triggerSkeletonTransition();
                onNotify('Skill telemetry synchronized with latest repositories');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#101A35]/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#3B82F6]/50 hover:text-white whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span className="hidden sm:inline">Sync Telemetry</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onNotify(`Exported ATS Resume PDF for ${profile.label}`)
              }
              className="btn-ai-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Resume</span>
            </button>
          </div>
        </header>

        {/* Main Content Grid + Right/Bottom AI Copilot Widget */}
        <main className="mx-auto w-full max-w-[1400px] flex-1 p-6 lg:p-8">
          {isLoading ? (
            /* Loading Skeleton State */
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" aria-busy="true">
              <div className="skeleton-shimmer h-28 rounded-2xl lg:col-span-3" />
              <div className="skeleton-shimmer h-28 rounded-2xl lg:col-span-3" />
              <div className="skeleton-shimmer h-28 rounded-2xl lg:col-span-3" />
              <div className="skeleton-shimmer h-28 rounded-2xl lg:col-span-3" />
              <div className="skeleton-shimmer h-80 rounded-2xl lg:col-span-4" />
              <div className="skeleton-shimmer h-80 rounded-2xl lg:col-span-4" />
              <div className="skeleton-shimmer h-80 rounded-2xl lg:col-span-4" />
              <div className="skeleton-shimmer h-72 rounded-2xl lg:col-span-8" />
              <div className="skeleton-shimmer h-72 rounded-2xl lg:col-span-4" />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Interactive Stat Cards Strip */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="gradient-border-card rounded-2xl p-5">
                  <p className="text-xs text-slate-400">Overall Readiness</p>
                  <p className="mt-2 font-mono text-3xl font-bold text-[#F8FAFC] tabular-nums">
                    {profile.readinessScore}%
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#22D3EE]">{profile.readinessDelta}</p>
                </div>
                <div className="gradient-border-card rounded-2xl p-5">
                  <p className="text-xs text-slate-400">Matched Hiring Teams</p>
                  <p className="mt-2 font-mono text-3xl font-bold text-[#F8FAFC] tabular-nums">
                    {profile.matchedRolesCount}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Top match: {profile.jobMatches[0].company} ({profile.jobMatches[0].compatibility}%)
                  </p>
                </div>
                <div className="gradient-border-card rounded-2xl p-5">
                  <p className="text-xs text-slate-400">Verified Projects</p>
                  <p className="mt-2 font-mono text-3xl font-bold text-[#F8FAFC] tabular-nums">
                    {profile.completedProjectsCount}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Automated benchmark passing</p>
                </div>
                <div className="gradient-border-card rounded-2xl p-5">
                  <p className="text-xs text-slate-400">Weekly Study Velocity</p>
                  <p className="mt-2 font-mono text-3xl font-bold text-[#F8FAFC] tabular-nums">
                    {profile.weeklyHours}h
                  </p>
                  <p className="mt-1 text-xs text-[#8B5CF6]">Focused engineering sprints</p>
                </div>
              </div>

              {/* Tab-Specific View Content */}
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="glass-surface rounded-2xl p-6 lg:col-span-4">
                    <h2 className="mb-4 font-display text-base font-semibold text-[#F8FAFC]">
                      Career Readiness Score
                    </h2>
                    <CircularReadinessGauge
                      score={profile.readinessScore}
                      delta={profile.readinessDelta}
                      roleLabel={profile.label}
                    />
                  </div>

                  <div className="glass-surface rounded-2xl p-6 lg:col-span-4">
                    <h2 className="mb-2 font-display text-base font-semibold text-[#F8FAFC]">
                      Skill Radar Comparison
                    </h2>
                    <SkillRadarChart data={profile.radarData} />
                  </div>

                  <div className="glass-surface rounded-2xl p-6 lg:col-span-4">
                    <h2 className="mb-2 font-display text-base font-semibold text-[#F8FAFC]">
                      Learning Velocity
                    </h2>
                    <LearningProgressChart data={profile.learningProgress} />
                  </div>

                  <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
                    <h2 className="mb-2 font-display text-base font-semibold text-[#F8FAFC]">
                      Skill Comparison vs Market
                    </h2>
                    <SkillComparisonChart data={profile.skillComparison} />
                  </div>

                  <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
                    <h2 className="mb-2 font-display text-base font-semibold text-[#F8FAFC]">
                      Job Matching Compatibility
                    </h2>
                    <JobCompatibilityChart data={profile.jobMatches} />
                  </div>

                  <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
                    <h2 className="mb-4 font-display text-base font-semibold text-[#F8FAFC]">
                      Project Completion Indicators
                    </h2>
                    <ProjectCompletionList projects={profile.projects} />
                  </div>

                  <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
                        Career Growth Timeline
                      </h2>
                      <span className="text-xs text-slate-400">Click milestone to toggle</span>
                    </div>
                    <CareerGrowthTimeline
                      milestones={milestones}
                      onToggleMilestone={handleToggleMilestone}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
                    <h2 className="mb-2 font-display text-lg font-bold text-[#F8FAFC]">
                      Competency Radar vs Role Benchmark
                    </h2>
                    <SkillRadarChart data={profile.radarData} />
                  </div>
                  <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
                    <h2 className="mb-2 font-display text-lg font-bold text-[#F8FAFC]">
                      Domain Percentile Breakdown
                    </h2>
                    <SkillComparisonChart data={profile.skillComparison} />
                  </div>
                  <div className="glass-surface overflow-hidden rounded-2xl lg:col-span-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="aspect-[16/10] lg:col-span-5">
                        <SkillIntelligenceGraphic />
                      </div>
                      <div className="p-6 lg:col-span-7">
                        <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                          Priority Skill Calibration Actions
                        </h3>
                        <div className="mt-4 space-y-3">
                          {profile.skillComparison.map((s) => {
                            const delta = s.you - s.topQuartile;
                            return (
                              <div
                                key={s.skill}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080D1B]/70 px-4 py-3"
                              >
                                <div>
                                  <p className="text-sm font-semibold text-[#F8FAFC]">{s.skill}</p>
                                  <p className="text-xs text-slate-400">
                                    Market Avg {s.marketAvg}% · Top Quartile {s.topQuartile}%
                                  </p>
                                </div>
                                <span
                                  className={`font-mono text-xs font-semibold ${
                                    delta >= 0 ? 'text-[#22D3EE]' : 'text-amber-300'
                                  }`}
                                >
                                  {delta >= 0 ? `+${delta}% above benchmark` : `${delta}% to target`}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'roadmap' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="glass-surface overflow-hidden rounded-2xl lg:col-span-5">
                    <div className="aspect-[4/3] w-full">
                      <Resilient3DVisual
                        src="/src/assets/images/feature_learning_roadmap_1796281506116.jpg"
                        alt="3D ascending learning roadmap"
                        fallbackTitle="Learning Roadmap"
                      />
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                        Adaptive Milestone Sequencing
                      </h2>
                      <p className="mt-2 text-sm text-slate-300">
                        Click any milestone card on the right to log progress and recalculate your readiness trajectory.
                      </p>
                    </div>
                  </div>
                  <div className="glass-surface rounded-2xl p-6 lg:col-span-7">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                        Interactive Career Growth Timeline
                      </h2>
                      <span className="font-mono text-xs text-[#22D3EE]">
                        {milestones.filter((m) => m.completed).length} / {milestones.length} Complete
                      </span>
                    </div>
                    <CareerGrowthTimeline
                      milestones={milestones}
                      onToggleMilestone={handleToggleMilestone}
                    />
                    <div className="mt-6">
                      <LearningProgressChart data={profile.learningProgress} />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="glass-surface overflow-hidden rounded-2xl lg:col-span-5">
                    <div className="aspect-[4/3] w-full">
                      <Resilient3DVisual
                        src="/src/assets/images/feature_project_builder_1796281504769.jpg"
                        alt="3D laptop project architecture visualizer"
                        fallbackTitle="Project Builder"
                      />
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                        Production Architecture Studio
                      </h2>
                      <p className="mt-2 text-sm text-slate-300">
                        Each shipped project links directly into your Resume Builder with verified performance telemetry.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          onNotify('Scaffolded new system specification template in workspace')
                        }
                        className="btn-ai-primary mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Generate Next Project Spec</span>
                      </button>
                    </div>
                  </div>
                  <div className="glass-surface rounded-2xl p-6 lg:col-span-7">
                    <h2 className="mb-4 font-display text-lg font-bold text-[#F8FAFC]">
                      Active Portfolio Builds
                    </h2>
                    <ProjectCompletionList projects={profile.projects} />
                    <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
                      <div className="aspect-[16/9]">
                        <ResumeBuilderGraphic />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'interview' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="glass-surface overflow-hidden rounded-2xl lg:col-span-5">
                    <div className="aspect-[4/3] w-full">
                      <Resilient3DVisual
                        src="/src/assets/images/feature_ai_interview_1796281505736.jpg"
                        alt="AI Interview holographic acoustic interface"
                        fallbackTitle="AI Interview Studio"
                      />
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                        AI Interview Calibration Loop
                      </h2>
                      <p className="mt-2 text-sm text-slate-300">
                        Select a prompt and draft your architectural reasoning to receive an instant rubric calibration score.
                      </p>
                    </div>
                  </div>

                  <div className="glass-surface rounded-2xl p-6 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                        Live Technical Prompt · {profile.shortLabel}
                      </h2>
                      <div className="flex gap-1.5">
                        {interviewPrompts.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setInterviewIdx(idx);
                              setInterviewScore(null);
                            }}
                            className={`rounded-lg px-2.5 py-1 font-mono text-xs cursor-pointer ${
                              interviewIdx === idx
                                ? 'bg-[#3B82F6] text-white'
                                : 'bg-[#080D1B] text-slate-400 hover:text-white'
                            }`}
                          >
                            Q{idx + 1}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-[#22D3EE]/30 bg-[#080D1B]/80 p-4">
                      <p className="text-sm font-medium leading-relaxed text-[#F8FAFC]">
                        {interviewPrompts[interviewIdx]}
                      </p>
                    </div>

                    <form onSubmit={handleEvaluateInterview} className="mt-4 space-y-3">
                      <textarea
                        rows={5}
                        value={interviewDraft}
                        onChange={(e) => setInterviewDraft(e.target.value)}
                        placeholder="Outline bottlenecks, trade-offs, data structures, and p99 latency targets..."
                        className="w-full rounded-xl border border-white/12 bg-[#080D1B] p-4 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#22D3EE]/60 focus:outline-none"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="submit"
                          className="btn-ai-primary rounded-xl px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          Evaluate Reasoning
                        </button>
                        {interviewScore !== null && (
                          <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#22D3EE]">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Rubric Score: {interviewScore}/100</span>
                          </span>
                        )}
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {activeTab === 'jobs' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
                    <h2 className="mb-2 font-display text-lg font-bold text-[#F8FAFC]">
                      Compatibility Breakdown
                    </h2>
                    <JobCompatibilityChart data={profile.jobMatches} />
                    <div className="mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
                      <JobMatcherGraphic />
                    </div>
                  </div>

                  <div className="glass-surface rounded-2xl p-6 lg:col-span-6">
                    <h2 className="mb-4 font-display text-lg font-bold text-[#F8FAFC]">
                      Verified Employer Shortlist
                    </h2>
                    <div className="space-y-4">
                      {profile.jobMatches.map((job) => (
                        <div
                          key={job.company}
                          className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-4 transition-colors hover:border-[#22D3EE]/45"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-base font-bold text-[#F8FAFC]">
                                {job.role}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-400">
                                {job.company} · {job.location} · {job.salary}
                              </p>
                            </div>
                            <span className="font-mono text-sm font-bold text-[#22D3EE]">
                              {job.compatibility}% Fit
                            </span>
                          </div>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                            <span className="text-xs text-slate-300">Focus: {job.focus}</span>
                            <button
                              type="button"
                              onClick={() =>
                                onNotify(`Tailored application packet queued for ${job.company}`)
                              }
                              className="rounded-lg border border-[#3B82F6]/45 bg-[#3B82F6]/15 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]/35 cursor-pointer"
                            >
                              Fast-Track Apply
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Embedded AI Assistant Widget */}
              <section className="glass-surface-elevated overflow-hidden rounded-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Dedicated Clean 3D Orb Box (zero backdrop-filter over WebGL) */}
                  <div className="relative h-56 border-b border-white/10 bg-[#080D1B] lg:col-span-3 lg:h-auto lg:border-r lg:border-b-0">
                    <ThreeNeuralOrb accentHex="#22D3EE" interactive />
                    <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-1.5 font-mono text-[11px] text-[#22D3EE]">
                      <Cpu className="h-3.5 w-3.5" />
                      <span>Copilot Active</span>
                    </div>
                  </div>

                  {/* Interactive Copilot Conversation */}
                  <div className="flex flex-col justify-between p-5 lg:col-span-9">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <h2 className="font-display text-sm font-bold text-[#F8FAFC]">
                        AI Career Copilot Assistant
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {suggestions.map((s) => (
                          <button
                            key={s.prompt}
                            type="button"
                            onClick={() => handleSendCopilot(s.prompt)}
                            className="rounded-lg border border-white/12 bg-[#080D1B]/70 px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-[#22D3EE]/50 hover:text-white cursor-pointer"
                          >
                            {s.prompt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="my-4 max-h-40 space-y-2.5 overflow-y-auto pr-1">
                      {copilotHistory.map((msg, i) => (
                        <div
                          key={i}
                          className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                            msg.role === 'assistant'
                              ? 'border border-[#3B82F6]/25 bg-[#080D1B]/80 text-slate-200'
                              : 'ml-auto max-w-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#F8FAFC]'
                          }`}
                        >
                          {msg.text}
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendCopilot();
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={copilotInput}
                        onChange={(e) => setCopilotInput(e.target.value)}
                        placeholder={`Ask Copilot about ${profile.label} readiness, projects, or interviews...`}
                        className="w-full rounded-xl border border-white/12 bg-[#080D1B] px-4 py-2.5 text-xs text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#22D3EE]/60 focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Send message to Copilot"
                        className="btn-ai-primary inline-flex h-9 w-10 shrink-0 items-center justify-center rounded-xl text-white cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
