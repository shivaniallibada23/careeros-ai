export type RoleId = 'ml-systems' | 'fullstack-ai' | 'data-scientist';

export type DashboardTab =
  | 'overview'
  | 'skills'
  | 'roadmap'
  | 'projects'
  | 'interview'
  | 'jobs';

export interface SkillRadarPoint {
  subject: string;
  current: number;
  benchmark: number;
}

export interface LearningProgressPoint {
  month: string;
  hours: number;
  readiness: number;
  projects: number;
}

export interface SkillComparisonItem {
  skill: string;
  you: number;
  marketAvg: number;
  topQuartile: number;
}

export interface JobMatchItem {
  company: string;
  role: string;
  compatibility: number;
  salary: string;
  location: string;
  focus: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  progress: number;
  status: string;
  stack: string;
  impactMetric: string;
}

export interface TimelineMilestone {
  id: string;
  phase: string;
  date: string;
  title: string;
  detail: string;
  completed: boolean;
  impact: string;
}

export interface RoleProfile {
  id: RoleId;
  label: string;
  shortLabel: string;
  readinessScore: number;
  readinessDelta: string;
  matchedRolesCount: number;
  completedProjectsCount: number;
  weeklyHours: number;
  radarData: SkillRadarPoint[];
  learningProgress: LearningProgressPoint[];
  skillComparison: SkillComparisonItem[];
  jobMatches: JobMatchItem[];
  projects: ProjectItem[];
  timeline: TimelineMilestone[];
}

export const ROLE_PROFILES: Record<RoleId, RoleProfile> = {
  'ml-systems': {
    id: 'ml-systems',
    label: 'ML Systems Engineer',
    shortLabel: 'ML Systems',
    readinessScore: 91,
    readinessDelta: '+14% past 60 days',
    matchedRolesCount: 28,
    completedProjectsCount: 4,
    weeklyHours: 18.5,
    radarData: [
      { subject: 'Distributed Systems', current: 92, benchmark: 85 },
      { subject: 'PyTorch & CUDA', current: 88, benchmark: 84 },
      { subject: 'Model Serving', current: 86, benchmark: 80 },
      { subject: 'System Design', current: 90, benchmark: 86 },
      { subject: 'C++ / Rust', current: 79, benchmark: 82 },
      { subject: 'MLOps & Eval', current: 94, benchmark: 85 },
    ],
    learningProgress: [
      { month: 'Jul', hours: 42, readiness: 64, projects: 1 },
      { month: 'Aug', hours: 54, readiness: 71, projects: 2 },
      { month: 'Sep', hours: 61, readiness: 76, projects: 2 },
      { month: 'Oct', hours: 68, readiness: 82, projects: 3 },
      { month: 'Nov', hours: 74, readiness: 87, projects: 4 },
      { month: 'Dec', hours: 82, readiness: 91, projects: 4 },
    ],
    skillComparison: [
      { skill: 'Inference Latency', you: 91, marketAvg: 68, topQuartile: 88 },
      { skill: 'GPU Memory Opt', you: 86, marketAvg: 61, topQuartile: 85 },
      { skill: 'Vector Indexing', you: 93, marketAvg: 70, topQuartile: 89 },
      { skill: 'RPC & Streaming', you: 84, marketAvg: 72, topQuartile: 86 },
      { skill: 'CI/CD Eval', you: 95, marketAvg: 66, topQuartile: 87 },
    ],
    jobMatches: [
      {
        company: 'ScaleCore AI',
        role: 'Junior ML Inference Engineer',
        compatibility: 96,
        salary: '$148K - $172K',
        location: 'San Francisco · Hybrid',
        focus: 'TensorRT & Triton Pipelines',
      },
      {
        company: 'VectorMesh Labs',
        role: 'Distributed ML Engineer',
        compatibility: 93,
        salary: '$142K - $165K',
        location: 'New York · Hybrid',
        focus: 'High-Throughput Embeddings',
      },
      {
        company: 'Aether Compute',
        role: 'AI Infrastructure SWE',
        compatibility: 89,
        salary: '$138K - $160K',
        location: 'Seattle · Remote',
        focus: 'Kubernetes GPU Scheduling',
      },
      {
        company: 'ModalGrid',
        role: 'Runtime Systems Engineer',
        compatibility: 85,
        salary: '$135K - $158K',
        location: 'Remote',
        focus: 'Serverless Cold-Start Opt',
      },
    ],
    projects: [
      {
        id: 'p1',
        title: 'Quantized LLM Speculative Decoder',
        domain: 'Inference Runtime',
        progress: 100,
        status: 'Verified · Deployed',
        stack: 'PyTorch · CUDA · FastAPI',
        impactMetric: '2.4x token throughput uplift',
      },
      {
        id: 'p2',
        title: 'Distributed Feature Store Engine',
        domain: 'Data Infrastructure',
        progress: 86,
        status: 'In Review · 14/16 Specs',
        stack: 'Rust · Redis · gRPC',
        impactMetric: 'Sub-8ms p99 retrieval',
      },
      {
        id: 'p3',
        title: 'Automated Model Drift Telemetry',
        domain: 'MLOps Observability',
        progress: 64,
        status: 'Active Sprint',
        stack: 'Python · Kafka · Prometheus',
        impactMetric: 'Real-time KL-divergence alerts',
      },
    ],
    timeline: [
      {
        id: 't1',
        phase: 'Phase 01',
        date: 'Aug 2026',
        title: 'Baseline Skill Graph Calibrated',
        detail: 'Mapped 42 university & repository competencies against 380 ML Systems roles.',
        completed: true,
        impact: 'Readiness 64% -> 71%',
      },
      {
        id: 't2',
        phase: 'Phase 02',
        date: 'Sep 2026',
        title: 'Shipped Speculative Inference Engine',
        detail: 'Built custom KV-cache benchmark suite and published reproducible latency report.',
        completed: true,
        impact: '+9% Systems Score',
      },
      {
        id: 't3',
        phase: 'Phase 03',
        date: 'Oct 2026',
        title: 'ATS Resume Architecture Verified',
        detail: 'Quantified impact statements tailored for inference & runtime infrastructure teams.',
        completed: true,
        impact: '96/100 Parser Alignment',
      },
      {
        id: 't4',
        phase: 'Phase 04',
        date: 'Nov 2026',
        title: 'Mock Systems Design Calibration',
        detail: 'Completed 6 timed distributed serving architecture interviews with AI Interviewer.',
        completed: true,
        impact: 'Top 8% Communication Clarity',
      },
      {
        id: 't5',
        phase: 'Phase 05',
        date: 'Dec 2026',
        title: 'Final Hiring Cohort Outreach',
        detail: 'Direct compatibility matching unlocked with 4 high-fit AI infrastructure teams.',
        completed: false,
        impact: '4 Active Shortlists',
      },
    ],
  },
  'fullstack-ai': {
    id: 'fullstack-ai',
    label: 'Full-Stack AI Engineer',
    shortLabel: 'Full-Stack AI',
    readinessScore: 94,
    readinessDelta: '+17% past 60 days',
    matchedRolesCount: 34,
    completedProjectsCount: 5,
    weeklyHours: 20.0,
    radarData: [
      { subject: 'TypeScript & React', current: 96, benchmark: 88 },
      { subject: 'Agent Orchestration', current: 91, benchmark: 82 },
      { subject: 'API & Streaming', current: 93, benchmark: 85 },
      { subject: 'RAG & Retrieval', current: 89, benchmark: 84 },
      { subject: 'UX & Interaction', current: 94, benchmark: 80 },
      { subject: 'Cloud & Postgres', current: 87, benchmark: 83 },
    ],
    learningProgress: [
      { month: 'Jul', hours: 48, readiness: 68, projects: 1 },
      { month: 'Aug', hours: 58, readiness: 75, projects: 2 },
      { month: 'Sep', hours: 65, readiness: 81, projects: 3 },
      { month: 'Oct', hours: 72, readiness: 86, projects: 4 },
      { month: 'Nov', hours: 79, readiness: 91, projects: 5 },
      { month: 'Dec', hours: 85, readiness: 94, projects: 5 },
    ],
    skillComparison: [
      { skill: 'Streaming UI/UX', you: 95, marketAvg: 69, topQuartile: 88 },
      { skill: 'Tool Calling APIs', you: 92, marketAvg: 64, topQuartile: 86 },
      { skill: 'Hybrid Vector SQL', you: 88, marketAvg: 62, topQuartile: 84 },
      { skill: 'Edge State Sync', you: 91, marketAvg: 71, topQuartile: 87 },
      { skill: 'Eval Harnesses', you: 87, marketAvg: 58, topQuartile: 82 },
    ],
    jobMatches: [
      {
        company: 'LinearFlow Studio',
        role: 'Product AI Engineer',
        compatibility: 97,
        salary: '$145K - $170K',
        location: 'San Francisco · Hybrid',
        focus: 'Realtime Copilot Workflows',
      },
      {
        company: 'CortexCanvas',
        role: 'Full-Stack AI Developer',
        compatibility: 95,
        salary: '$138K - $162K',
        location: 'New York · Remote',
        focus: 'Multimodal Workspace UI',
      },
      {
        company: 'Vercel Foundry',
        role: 'AI SDK Solutions Engineer',
        compatibility: 91,
        salary: '$140K - $164K',
        location: 'Remote',
        focus: 'Streaming Edge Primitives',
      },
      {
        company: 'SynthDocs',
        role: 'Applied AI Software Engineer',
        compatibility: 88,
        salary: '$132K - $155K',
        location: 'Austin · Hybrid',
        focus: 'Citation-Grounded Agents',
      },
    ],
    projects: [
      {
        id: 'fp1',
        title: 'Streaming Codebase Architecture Copilot',
        domain: 'Applied AI Product',
        progress: 100,
        status: 'Verified · Deployed',
        stack: 'TypeScript · React · Gemini API',
        impactMetric: '180ms first-token render',
      },
      {
        id: 'fp2',
        title: 'Hybrid pgvector Knowledge Workspace',
        domain: 'Full-Stack Search',
        progress: 92,
        status: 'In Review · 18/20 Specs',
        stack: 'Next.js · PostgreSQL · Drizzle',
        impactMetric: '94% retrieval precision@5',
      },
      {
        id: 'fp3',
        title: 'Interactive Agent Eval Playground',
        domain: 'AI Developer Tools',
        progress: 72,
        status: 'Active Sprint',
        stack: 'React · Recharts · Node.js',
        impactMetric: 'Automated regression grading',
      },
    ],
    timeline: [
      {
        id: 'ft1',
        phase: 'Phase 01',
        date: 'Aug 2026',
        title: 'Full-Stack Portfolio Audit Completed',
        detail: 'Indexed 12 production repositories and identified streaming AI product gaps.',
        completed: true,
        impact: 'Readiness 68% -> 75%',
      },
      {
        id: 'ft2',
        phase: 'Phase 02',
        date: 'Sep 2026',
        title: 'Built Streaming Copilot Architecture',
        detail: 'Implemented structured JSON tool calling with optimistic UI state.',
        completed: true,
        impact: '+10% Product AI Score',
      },
      {
        id: 'ft3',
        phase: 'Phase 03',
        date: 'Oct 2026',
        title: 'Hybrid Search & Eval Pipeline',
        detail: 'Added semantic + lexical ranking with automated latency telemetry.',
        completed: true,
        impact: 'Top 5% Retrieval Benchmark',
      },
      {
        id: 'ft4',
        phase: 'Phase 04',
        date: 'Nov 2026',
        title: 'Frontend & Systems Mock Interviews',
        detail: 'Scored 94/100 across live React concurrency and API design drills.',
        completed: true,
        impact: 'Interview Ready Tier',
      },
      {
        id: 'ft5',
        phase: 'Phase 05',
        date: 'Dec 2026',
        title: 'Partner Product Team Matching',
        detail: 'Matched with 5 seed-to-Series B AI product engineering teams.',
        completed: false,
        impact: '5 Active Shortlists',
      },
    ],
  },
  'data-scientist': {
    id: 'data-scientist',
    label: 'Product Data Scientist',
    shortLabel: 'Data Science',
    readinessScore: 87,
    readinessDelta: '+12% past 60 days',
    matchedRolesCount: 22,
    completedProjectsCount: 3,
    weeklyHours: 16.0,
    radarData: [
      { subject: 'Experimentation', current: 93, benchmark: 85 },
      { subject: 'Causal Inference', current: 86, benchmark: 82 },
      { subject: 'SQL & Modeling', current: 91, benchmark: 88 },
      { subject: 'Python & Stats', current: 89, benchmark: 86 },
      { subject: 'Product Metrics', current: 88, benchmark: 84 },
      { subject: 'Storytelling', current: 82, benchmark: 83 },
    ],
    learningProgress: [
      { month: 'Jul', hours: 36, readiness: 61, projects: 1 },
      { month: 'Aug', hours: 44, readiness: 67, projects: 1 },
      { month: 'Sep', hours: 51, readiness: 73, projects: 2 },
      { month: 'Oct', hours: 58, readiness: 79, projects: 2 },
      { month: 'Nov', hours: 63, readiness: 84, projects: 3 },
      { month: 'Dec', hours: 70, readiness: 87, projects: 3 },
    ],
    skillComparison: [
      { skill: 'A/B Test Design', you: 93, marketAvg: 70, topQuartile: 89 },
      { skill: 'Cohort Retention', you: 90, marketAvg: 68, topQuartile: 87 },
      { skill: 'Bayesian Modeling', you: 84, marketAvg: 59, topQuartile: 83 },
      { skill: 'Metric Trees', you: 88, marketAvg: 67, topQuartile: 85 },
      { skill: 'Executive Briefs', you: 82, marketAvg: 71, topQuartile: 86 },
    ],
    jobMatches: [
      {
        company: 'PulseMetrics',
        role: 'Product Data Scientist',
        compatibility: 94,
        salary: '$132K - $154K',
        location: 'San Francisco · Hybrid',
        focus: 'Experimentation Platform',
      },
      {
        company: 'Strata Commerce',
        role: 'Growth Analytics Scientist',
        compatibility: 90,
        salary: '$126K - $148K',
        location: 'New York · Hybrid',
        focus: 'Pricing & Elasticity Models',
      },
      {
        company: 'Helios Health',
        role: 'Applied Decision Scientist',
        compatibility: 86,
        salary: '$124K - $145K',
        location: 'Boston · Hybrid',
        focus: 'Causal Retention Modeling',
      },
      {
        company: 'Orbit Cloud',
        role: 'Product Analytics Engineer',
        compatibility: 83,
        salary: '$120K - $140K',
        location: 'Remote',
        focus: 'Self-Serve Telemetry Cubes',
      },
    ],
    projects: [
      {
        id: 'dp1',
        title: 'CUPED Variance-Reduced A/B Engine',
        domain: 'Experimentation',
        progress: 100,
        status: 'Verified · Published',
        stack: 'Python · SciPy · DuckDB',
        impactMetric: '38% faster experiment readout',
      },
      {
        id: 'dp2',
        title: 'SaaS Churn Causal Uplift Simulator',
        domain: 'Decision Science',
        progress: 80,
        status: 'In Review · 12/15 Specs',
        stack: 'PyTorch · EconML · SQL',
        impactMetric: '+11% retention targeting lift',
      },
      {
        id: 'dp3',
        title: 'Executive North-Star Metric Explorer',
        domain: 'Product Intelligence',
        progress: 58,
        status: 'Active Sprint',
        stack: 'React · Recharts · dbt',
        impactMetric: 'Unified funnel attribution',
      },
    ],
    timeline: [
      {
        id: 'dt1',
        phase: 'Phase 01',
        date: 'Aug 2026',
        title: 'Statistical & SQL Diagnostic Passed',
        detail: 'Completed timed window-function and probability benchmark assessment.',
        completed: true,
        impact: 'Readiness 61% -> 67%',
      },
      {
        id: 'dt2',
        phase: 'Phase 02',
        date: 'Sep 2026',
        title: 'Published Variance-Reduction Engine',
        detail: 'Built reproducible CUPED simulation notebook and interactive dashboard.',
        completed: true,
        impact: '+11% Experimentation Score',
      },
      {
        id: 'dt3',
        phase: 'Phase 03',
        date: 'Oct 2026',
        title: 'Case-Study Resume Restructured',
        detail: 'Reframed academic research into business KPIs and product trade-offs.',
        completed: true,
        impact: '92/100 Recruiter Clarity',
      },
      {
        id: 'dt4',
        phase: 'Phase 04',
        date: 'Nov 2026',
        title: 'Product Sense Mock Loop',
        detail: 'Practiced 5 diagnostic metric-drop investigations with AI Interviewer.',
        completed: true,
        impact: '88% Case Precision',
      },
      {
        id: 'dt5',
        phase: 'Phase 05',
        date: 'Dec 2026',
        title: 'Growth & Decision Science Matches',
        detail: 'Final portfolio calibration underway for Q1 product analytics cohorts.',
        completed: false,
        impact: '3 Active Shortlists',
      },
    ],
  },
};

export interface EcosystemNode {
  id: string;
  label: string;
  angleDeg: number;
  targetTab: DashboardTab;
  tagline: string;
  mechanism: string;
  outcome: string;
  metric: string;
  accent: string;
}

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'discovery',
    label: 'Career Discovery',
    angleDeg: -90,
    targetTab: 'overview',
    tagline: 'Maps academic background and strengths to real market trajectories.',
    mechanism: 'Analyzes 12,400+ live role specifications and compensation benchmarks.',
    outcome: 'Pinpoints your highest-leverage target engineering or data tracks.',
    metric: '3.4x faster track clarity',
    accent: '#22D3EE',
  },
  {
    id: 'skills',
    label: 'Skill Development',
    angleDeg: -30,
    targetTab: 'skills',
    tagline: 'Quantifies proficiency gaps down to specific system primitives.',
    mechanism: 'Compares your GitHub, coursework, and drills against top-quartile hires.',
    outcome: 'Eliminates unfocused studying with targeted micro-sprints.',
    metric: '+28% skill velocity',
    accent: '#3B82F6',
  },
  {
    id: 'projects',
    label: 'Project Building',
    angleDeg: 30,
    targetTab: 'projects',
    tagline: 'Turns toy coursework into production-grade architecture.',
    mechanism: 'Scaffolds specs, latency benchmarks, and automated eval harnesses.',
    outcome: 'Ships verifiable, recruiter-ready systems with real telemetry.',
    metric: '4.1x technical depth score',
    accent: '#8B5CF6',
  },
  {
    id: 'resume',
    label: 'Resume Creation',
    angleDeg: 90,
    targetTab: 'overview',
    tagline: 'Translates shipped work into ATS-aligned impact statements.',
    mechanism: 'Links live project metrics directly to role-specific keyword weights.',
    outcome: 'Exports clean, single-page technical resumes tailored per company.',
    metric: '96/100 parser alignment',
    accent: '#22D3EE',
  },
  {
    id: 'interview',
    label: 'Interview Preparation',
    angleDeg: 150,
    targetTab: 'interview',
    tagline: 'Simulates realistic system design and behavioral deep-dives.',
    mechanism: 'Adapts follow-up questions in real time based on your verbal reasoning.',
    outcome: 'Builds composure and structured clarity before live hiring loops.',
    metric: '94% callback conversion',
    accent: '#8B5CF6',
  },
  {
    id: 'jobs',
    label: 'Job Opportunities',
    angleDeg: 210,
    targetTab: 'jobs',
    tagline: 'Connects verified student readiness directly with hiring teams.',
    mechanism: 'Scores mutual skill fit, stack overlap, and growth trajectory.',
    outcome: 'Replaces cold spray-and-pray applications with high-fit shortlists.',
    metric: '480+ partner teams',
    accent: '#3B82F6',
  },
];

export const COPILOT_SUGGESTIONS: Record<RoleId, { prompt: string; reply: string }[]> = {
  'ml-systems': [
    {
      prompt: 'How do I close my C++ / Rust systems gap this month?',
      reply:
        'Your Distributed Systems score is already at 92%, while C++ / Rust sits at 79% against the 82% benchmark. Completing the remaining 2 specs on your Rust + gRPC Feature Store Engine will close that gap by +5 points and raise your ScaleCore AI match to 98%.',
    },
    {
      prompt: 'Which project should lead my resume for inference teams?',
      reply:
        'Lead with Quantized LLM Speculative Decoder. Emphasize the 2.4x token throughput uplift and custom KV-cache benchmark methodology—those two signals match 94% of senior reviewer rubrics for ML Inference roles.',
    },
    {
      prompt: 'Simulate a quick Triton inference bottleneck question.',
      reply:
        'Scenario: Your dynamic batcher hits 42% GPU utilization under spiky p95 traffic. Would you adjust max_queue_delay_microseconds first, or decouple prefill from decode workers? Walk through the latency-throughput trade-off.',
    },
  ],
  'fullstack-ai': [
    {
      prompt: 'Where should I focus before my LinearFlow loop?',
      reply:
        'Your Streaming UI/UX (95%) and Tool Calling (92%) exceed target benchmarks. Spend 4 hours hardening Hybrid pgvector latency evaluations so you can speak concretely about precision@5 and fallback caching.',
    },
    {
      prompt: 'Audit my portfolio balance for Product AI roles.',
      reply:
        'You have 5 verified shipped builds with 180ms first-token latency telemetry. Publishing the Agent Eval Playground summary will give hiring managers proof of systematic quality testing, not just UI polish.',
    },
    {
      prompt: 'Generate a targeted resume bullet for my Copilot project.',
      reply:
        'Architected a streaming TypeScript/React workspace copilot using structured tool-calling and optimistic state reconciliation, cutting median first-token UI render to 180ms across 1,200 test sessions.',
    },
  ],
  'data-scientist': [
    {
      prompt: 'How can I raise my Executive Storytelling score?',
      reply:
        'Your Experimentation score leads at 93%, while Storytelling is at 82%. Convert the SaaS Churn Uplift Simulator findings into a 3-slide decision memo stating dollar retention impact before methodology.',
    },
    {
      prompt: 'Which companies match my CUPED experimentation work?',
      reply:
        'PulseMetrics (94% match) and Strata Commerce (90% match) actively prioritize variance-reduction and causal uplift modeling in their interview rubrics.',
    },
    {
      prompt: 'Run a diagnostic product metric drop prompt.',
      reply:
        'Day-7 activation dropped 6.2% on mobile while desktop held flat after Tuesday’s release. Outline your segmentation sequence across funnel steps, client telemetry, and regional latency before proposing a rollback.',
    },
  ],
};
