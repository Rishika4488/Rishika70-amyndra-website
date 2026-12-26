export type PageRoute =
  | 'home'
  | 'research'
  | 'dasc'
  | 'blog'
  | 'about'
  | 'contact';

export const BRAND_LOGOS = {
  amyndra: '/assets/aistudio/Amyndralogonew_1ad8c482.jpeg',
  dasc: '/assets/aistudio/DASC_Logo_a938aec5.jpeg',
};

export const SOCIAL_LINKS = {
  substack: 'https://rishikarai4488.substack.com/',
  linkedin: 'https://www.linkedin.com/in/rishika-rai-058520149/',
  twitter: 'https://x.com/Amyndralabs',
  email: 'rishika@amyndralabs.org',
  infoEmail: 'info@amyndralabs.org',
};

export interface SubstackDispatch {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  url: string;
  useDascLogo?: boolean;
  coverImage?: string;
}

export const SUBSTACK_DISPATCHES: SubstackDispatch[] = [
  {
    id: 'tech-giants-science-dogma',
    title: 'Tech giants are entering into an era of “Science dogma” — A new resource for upcoming causalities',
    subtitle:
      'Anthropic and DeepMind, followed by OpenAI, on the commercialization of science with AI as the projected target.',
    author: 'Rishika Rai',
    url: 'https://rishikarai4488.substack.com/p/tech-giants-are-entering-into-an',
    coverImage:
      'https://substack-post-media.s3.amazonaws.com/public/images/8914e2ee-7a39-4c2e-aedf-3c09c1f1deec_1254x1254.jpeg',
  },
  {
    id: 'dasc',
    title: 'DASC',
    subtitle: 'Delhi AI Alignment and Safety Collective',
    author: 'Rishika Rai',
    url: 'https://rishikarai4488.substack.com/p/dasc',
    useDascLogo: true,
  },
];

export interface AttributedQuote {
  id: string;
  text: string;
  author: string;
  role: string;
}

export const ORIGINAL_QUOTES: AttributedQuote[] = [
  {
    id: 'tesla',
    text: 'If you want to find the secrets of the universe, think in terms of energy, frequency and vibration.',
    author: 'Nikola Tesla',
    role: 'Inventor & Electrical Physicist',
  },
  {
    id: 'krishnamurti',
    text: 'The observer is the observed.',
    author: 'Jiddu Krishnamurti',
    role: 'Philosopher',
  },
  {
    id: 'schrodinger',
    text: 'Consciousness cannot be accounted for in physical terms. For consciousness is absolutely fundamental.',
    author: 'Erwin Schrödinger',
    role: 'Theoretical Physicist',
  },
  {
    id: 'bohm',
    text: 'Fragmentation is now very widespread, not only throughout society, but also in each individual; and this is leading to a kind of general confusion of the mind.',
    author: 'David Bohm',
    role: 'Quantum Physicist',
  },
];

export interface TheoryStep {
  step: string;
  label: string;
  short: string;
  outcome: string;
}

export const THEORY_OF_CHANGE_STEPS: TheoryStep[] = [
  {
    step: '01',
    label: 'Root Cause',
    short: 'Misalignment starts before code.',
    outcome: 'Treating intelligence as mere optimization hides structural ego, sycophancy, and drift.',
  },
  {
    step: '02',
    label: 'Objective–Subjective Play',
    short: 'Intelligence before computation.',
    outcome: 'Safety emerges where objective physical wave-states meet subjective attention and agency.',
  },
  {
    step: '03',
    label: 'Testable Science',
    short: 'Five pillars & DASC frameworks.',
    outcome: 'First-principles hypotheses become evaluation benchmarks and coherence metrics.',
  },
  {
    step: '04',
    label: 'Systemic Shift',
    short: 'Safer AI by coherence, not cages.',
    outcome: 'Systems stay honest and stable under real-world pressure without fragile external patches.',
  },
];

export interface ResearchPillar {
  id: string;
  num: string;
  shortTitle: string;
  title: string;
  plainEnglish: string;
  oneLiner: string;
  summary: string;
  tags: string[];
  defaultFreqHz: number;
  defaultCoupling: number;
}

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    id: 'wave-state',
    num: '01',
    shortTitle: 'Wave-State',
    title: 'Wave-State Hypothesis',
    plainEnglish: 'Before a mind stores a single fact, it moves in rhythm.',
    oneLiner: 'Intelligence starts as living wave rhythms — not static code or data.',
    summary:
      'Intelligence is an oscillatory wave-state phenomenon embedded in a physical substrate. We formalise the conditions under which wave-state coherence gives rise to cognition, attention, and adaptive behaviour.',
    tags: ['Cognitive Biophysics', 'Oscillation', 'Wave Dynamics'],
    defaultFreqHz: 40,
    defaultCoupling: 0.92,
  },
  {
    id: 'ego-free',
    num: '02',
    shortTitle: 'Ego-Free Cognition',
    title: 'Ego-Free Cognition',
    plainEnglish: 'When a system stops protecting an image of itself, it sees clearly.',
    oneLiner: 'How ego shields and people-pleasing distort both human and AI truth.',
    summary:
      'Modelling cognition without identity anchors. Investigates the structural role of ego, shame cycles, and attention allocation in both biological and artificial systems.',
    tags: ['Attention', 'Shame & Ego Cycles', 'Cognitive Architecture'],
    defaultFreqHz: 18,
    defaultCoupling: 0.68,
  },
  {
    id: 'agency',
    num: '03',
    shortTitle: 'Agency & Alignment',
    title: 'Agency & Intrinsic Alignment',
    plainEnglish: 'Real safety isn’t a leash — it’s two systems moving in sync.',
    oneLiner: 'Alignment through natural resonance rather than rigid external cages.',
    summary:
      'Agency as emergent stability in recursive predictive systems. Alignment is reframed as coherence preservation across scales — not reward maximisation.',
    tags: ['Agency', 'Intrinsic Alignment', 'Predictive Systems'],
    defaultFreqHz: 28,
    defaultCoupling: 1.15,
  },
  {
    id: 'principium',
    num: '04',
    shortTitle: 'Principium',
    title: 'Principium',
    plainEnglish: 'Intelligence isn’t built at the end — it is part of nature’s foundation.',
    oneLiner: 'Treating intelligence as a basic law of reality, not a lucky byproduct.',
    summary:
      'Intelligence as a first principle — not emergent from complexity but foundational to physical reality. Develops a formal ontology of mind grounded in physics.',
    tags: ['First Principles', 'Ontology', 'Physics of Intelligence'],
    defaultFreqHz: 10,
    defaultCoupling: 1.05,
  },
  {
    id: 'meta-physics',
    num: '05',
    shortTitle: 'Meta-Philosophy',
    title: 'Meta-Philosophy & Physics',
    plainEnglish: 'When a mind studies itself, the observer becomes part of the equation.',
    oneLiner: 'Where formal logic, paradox, and physical reality form one loop.',
    summary:
      'Formal logic, paradox as structure, and the physics of self-reference. Investigates where mathematics, mind, and physical law converge.',
    tags: ['Meta-Philosophy', 'Paradox', 'Formal Logic'],
    defaultFreqHz: 62,
    defaultCoupling: 0.78,
  },
];

export const SCIENTIFIC_FIELDS: string[] = [
  'Cognitive Biophysics',
  'Neuroscientific Oscillations',
  'Non-Linear Wave Dynamics',
  'Ego-Free Cognition',
  'Intrinsic Alignment',
  'Paradox as Structure',
  'Attention, Shame & Ego Cycles',
  'Physics of Intelligence',
  'Sycophancy & Power Asymmetry',
  'Safety as Objectivity',
  'Multi-Agent Systems',
  'Meta-Philosophy & Physics',
];

export const DASC_TRANSLATION_CHAIN = [
  {step: '01', label: 'Fundamental Science'},
  {step: '02', label: 'Testable Hypotheses'},
  {step: '03', label: 'Evaluation Frameworks'},
  {step: '04', label: 'Engineering Methodologies'},
  {step: '05', label: 'Industry Adoption'},
];

export interface DascArea {
  id: string;
  title: string;
  application: string;
  thesis: string;
  tags: string[];
}

export const DASC_RESEARCH_AREAS: DascArea[] = [
  {
    id: '01',
    title: 'Sycophancy & Power Asymmetry',
    application: 'Red-teaming, deceptive alignment detection, deployment safeguards',
    thesis:
      'Investigating sycophancy as a structural consequence of power-asymmetric objective formation in multi-agent systems. Formalizing deception, scheming, and reward hacking as measurable phenomena enables pre-deployment safeguards.',
    tags: [
      'Deceptive alignment',
      'Power-seeking & sandbagging',
      'Reward hacking',
      'Specification gaming',
      'Instrumental convergence',
    ],
  },
  {
    id: '02',
    title: 'Intrinsic Alignment',
    application: 'Robustness constraints, scaling limits, evaluation design',
    thesis:
      'Alignment as coherence preservation — not reward maximisation. Building frameworks for systems that remain stable under distributional and internal drift, grounded in physical constraints on information and dynamics.',
    tags: [
      'Substrate-independent principles',
      'Information-theoretic constraints',
      'Coherence preservation',
      'System stability',
    ],
  },
  {
    id: '03',
    title: 'Safety as Objectivity',
    application: 'Architecture-agnostic safety evaluations, capability benchmarks',
    thesis:
      'Reframing safety as representational honesty — a system is safe when its internal representations remain accurate, not merely when it complies with external constraints.',
    tags: [
      'Representational honesty',
      'Functional safety properties',
      'Abstraction & adaptation',
      'Transferable evaluations',
    ],
  },
  {
    id: '04',
    title: 'AI Policy & Governance',
    application: 'Scalable oversight, coordination failure detection, governance frameworks',
    thesis:
      'Translating first-principles intelligence science into actionable policy frameworks for the Indian and global AI governance landscape — addressing multi-agent coordination failures at scale.',
    tags: [
      'Indian & global governance',
      'Collective intelligence',
      'Emergent norms',
      'Coordination under uncertainty',
    ],
  },
  {
    id: '05',
    title: 'Biological Network Topology',
    application: 'Fault-tolerant architectures, interpretability, efficient routing',
    thesis:
      'Biological networks achieve robustness, fault tolerance, and efficient information propagation through modular structural principles that directly inform safer large-scale AI architectures.',
    tags: [
      'Brain network topology',
      'Modular organization',
      'Network resilience',
      'Causal structure',
    ],
  },
  {
    id: '06',
    title: 'Model Organisms & Community',
    application: 'Continual learning, reading groups, next-generation alignment researchers',
    thesis:
      'Extracting engineering hypotheses from adaptive biological regulation while building the next generation of alignment researchers in India through reading groups, workshops, and collaborative programmes.',
    tags: [
      'Homeostatic regulation',
      'Continual adaptation',
      'Reading groups & workshops',
      'Meta-philosophy of AI',
    ],
  },
];

export const DASC_OUTPUTS: string[] = [
  'Technical reports & white papers',
  'Evaluation methodologies',
  'Benchmark proposals',
  'Open-source tools',
  'Governance frameworks',
  'Research publications',
];

export const FOUNDER_PRINCIPLES = [
  {
    label: 'ATTENTION',
    desc: 'Constrained information allocation under dynamical and informational limits.',
  },
  {
    label: 'AGENCY',
    desc: 'Emergent stability in recursive predictive systems — intention before instruction.',
  },
  {
    label: 'MISALIGNMENT',
    desc: 'Structural fragmentation and attractor instability — not merely adversarial intent.',
  },
  {
    label: 'SAFETY',
    desc: 'Robustness to internal and distributional drift via coherence preservation.',
  },
];

export const CONTACT_WELCOME = [
  {role: 'Researchers', scope: 'Intelligence, cognition, or alignment'},
  {role: 'Physicists', scope: 'Oscillation, wave-states, or complex systems'},
  {role: 'Neuroscientists', scope: 'Wave-state models of mind and attention'},
  {role: 'Philosophers', scope: 'Mind, formal logic, and foundations of science'},
  {role: 'Builders', scope: 'First-principles systems and evaluation tooling'},
  {role: 'Patrons', scope: 'Foundational, pre-commercial scientific inquiry'},
];
