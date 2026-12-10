export interface FeatureItem {
  label: string;
  desc: string;
}

export interface FeatureTab {
  tabLabel: string;
  routeBadge: string;
  heading: string;
  para: string;
  items: [FeatureItem, FeatureItem, FeatureItem, FeatureItem];
  tag: string;
  bars: [number, number, number, number, number, number, number];
  highlight: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  dashed: number;
}

export interface LifecycleStage {
  step: string;
  title: string;
  detail: string;
}

export interface ArchitecturePillar {
  eyebrow: string;
  title: string;
  body: string;
  replaces: string;
}

export const SITE_ASSETS = {
  // Top "paper" layer that gets torn open (16:9)
  heroTopImage: '/images/hero-top.jpg',
  heroPlaceholder: '/images/hero-top.jpg',

  // Lumen Nexora OS spatial product visual revealed INSIDE the torn paper opening (16:9)
  heroRevealImage: '/images/nexora-hero-reveal.jpg',

  // Clean product reveal without floating hand cutout
  heroOverlayCutout: null as string | null,

  // Features right-column product / hardware-software showcase (5:4 / 4:3)
  featuresImage: '/images/features-product.jpg',

  // Footer / Night band top "paper" image & revealed underneath image (16:9)
  nightTopImage: '/images/night-top.jpg',
  nightRevealImage: '/images/night-reveal.jpg',

  // 2x2 Avatar grid sprite
  avatarSheet:
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_094139_ba6408ec-3977-49ad-bba9-e0e20f5f557a.png&w=200&q=85',
};

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: '01',
    title: 'Discover Businesses',
    detail: 'Google Places (Serper) up to 100/run & OpenStreetMap lead discovery.',
  },
  {
    step: '02',
    title: 'Scrape Site Signals',
    detail: 'Zero-AI HTML profiler detects NO_BOOKING, NO_ANALYTICS & RUNNING_ADS.',
  },
  {
    step: '03',
    title: 'Verify & Pitch with AI',
    detail: 'DNS MX + Reoon/ZeroBounce checks & signal-grounded 3-step Gemini sequences.',
  },
  {
    step: '04',
    title: 'Auto-Promote Replies',
    detail: '15-min IMAP heartbeat stops sequences on reply & promotes leads to CRM.',
  },
  {
    step: '05',
    title: 'Onboard & Deliver',
    detail: 'Token client portals, Kanban projects, 2-way Google Sheets, HR & finance.',
  },
];

export const FEATURE_TABS: FeatureTab[] = [
  {
    tabLabel: 'Outbound',
    routeBadge: '/outbound · Growth Engine',
    heading: 'Signal-grounded outbound at scale',
    para: 'Find up to 100 businesses per run, scrape deterministic buying signals from live HTML at zero AI cost, verify mailboxes, and send human-approved 3-step sequences.',
    items: [
      {
        label: 'HTML Signal Profiler',
        desc: 'Extracts emails, owners & flags NO_ONLINE_BOOKING, NO_ANALYTICS, RUNNING_ADS',
      },
      {
        label: 'Power Email Verification',
        desc: 'Syntax, disposable block, live DNS MX & Reoon / ZeroBounce checks',
      },
      {
        label: 'Gemini 2.5 AI Sequences',
        desc: 'Website Trainer + 3-step emails grounded strictly in observed site signals',
      },
      {
        label: '15-Min SMTP / IMAP Engine',
        desc: 'Approval safety gate, threaded follow-ups, 550 bounce stop & reply detection',
      },
    ],
    tag: 'Positive Replies',
    bars: [22, 48, 66, 96, 78, 62, 54],
    highlight: 'Thu',
    dashed: 58,
  },
  {
    tabLabel: 'CRM & Portals',
    routeBadge: '/leads · /sheets · /client-portal',
    heading: 'Turn positive replies into active clients',
    para: 'Positive inbox replies auto-promote straight into your Lead CRM with instant Socket.IO alerts, native two-way Google Sheets sync, and external client portals.',
    items: [
      {
        label: 'Kanban & Table Lead CRM',
        desc: 'Manage new, follow_up, positive & converted stages with custom fields',
      },
      {
        label: 'Token Client Portals',
        desc: 'External /client-portal/:token for milestones & uploads without workspace login',
      },
      {
        label: 'Native Google Sheets Sync',
        desc: 'Auto-creates formatted outbound batch sheets with live two-way CRM sync',
      },
      {
        label: 'Real-Time Socket.IO Alerts',
        desc: 'Instant workspace notifications the moment IMAP classifies a positive reply',
      },
    ],
    tag: 'Deals Converted',
    bars: [34, 52, 68, 74, 98, 46, 38],
    highlight: 'Fri',
    dashed: 46,
  },
  {
    tabLabel: 'Execution',
    routeBadge: '/projects · /tasks · /wiki',
    heading: 'Deliver client work in the same workspace',
    para: 'Move closed deals directly into Kanban project boards with milestones, worklogs, personal execution spaces, daily standups, content calendars, and Wiki docs.',
    items: [
      {
        label: 'Projects, Tasks & Drawers',
        desc: 'Kanban & list views with milestones, subtasks, checklists & logged hours',
      },
      {
        label: 'My Work & My Space',
        desc: 'Dedicated personal execution views separated from executive dashboards',
      },
      {
        label: 'Async Standups & Updates',
        desc: 'Structured daily check-ins, team status broadcasts & live activity feeds',
      },
      {
        label: 'Content Calendar & Wiki',
        desc: ' Editorial scheduling in /calendar alongside team knowledge docs in /wiki',
      },
    ],
    tag: 'Milestones Shipped',
    bars: [42, 64, 92, 84, 76, 70, 58],
    highlight: 'Wed',
    dashed: 54,
  },
  {
    tabLabel: 'Suite & Ops',
    routeBadge: '/team · /attendance · /finance · /ai',
    heading: 'Run your entire agency on one core',
    para: 'Multi-tenant workspaces with granular role permissions, automated attendance cron jobs, OKR performance goals, revenue & expense tracking, and Nexora AI.',
    items: [
      {
        label: 'Multi-Tenant RBAC Matrix',
        desc: 'Organizations, departments, sub-teams, invite links & requirePermission guards',
      },
      {
        label: 'HR & Attendance Automation',
        desc: 'Check-in/out tracking, leave workflows & scheduled attendance cron jobs',
      },
      {
        label: 'Finance & OKR Goals',
        desc: 'Track client income, expenses, workspace assets & measurable Key Results',
      },
      {
        label: 'Nexora AI Assistant',
        desc: 'Integrated /ai workspace assistant for operational summaries & drafting',
      },
    ],
    tag: 'Workspace Velocity',
    bars: [50, 94, 72, 66, 84, 52, 48],
    highlight: 'Tue',
    dashed: 42,
  },
];

export const ARCHITECTURE_PILLARS: ArchitecturePillar[] = [
  {
    eyebrow: '01 · END-TO-END CONSOLIDATION',
    title: 'Cold Signal to Client Delivery in One Database',
    body: 'Standalone outbound tools stop the moment someone replies, and project trackers never know where a client came from. Nexora links Discovery, Signal Scraping, AI Sequences, Lead CRM, Client Portals, Tasks, and Finance under a single MongoDB login.',
    replaces: 'Replaces $250–$500/mo across Apollo, Instantly, Pipedrive, ClickUp & Copilot',
  },
  {
    eyebrow: '02 · DETERMINISTIC AI & SAFETY GATE',
    title: 'Zero Per-Lead Guessing or Hallucinated Flattery',
    body: 'Before Gemini 2.5 Flash writes a single word, Nexora profiles the prospect’s real homepage, /about, and /contact HTML for concrete gaps—then enforces a deterministic pre-send gate blocking placeholders, bounces, opt-outs, and quota overruns.',
    replaces: 'Human-in-the-loop Outbox Queue with 1-click Approve All & inline editing',
  },
  {
    eyebrow: '03 · MULTI-TENANT REAL-TIME CORE',
    title: '35-Model Workspace Isolation & Live Sync',
    body: 'Scoped workspaceId compound indexes, encrypted per-workspace SMTP/IMAP mailboxes with 15-minute heartbeats, two-way Google Sheets publishing, and instant Socket.IO workspace rooms keep sales and delivery teams synchronized.',
    replaces: 'Node.js + Express · MongoDB · React 19 · Socket.IO · Google APIs',
  },
];
