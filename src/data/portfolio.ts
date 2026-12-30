import blindCfdValidationImg from '../assets/research/blind_cfd_validation.jpeg';
import computationalDomainImg from '../assets/research/computational_domain.jpeg';
import computationalMeshImg from '../assets/research/computational_mesh.jpeg';
import featureImportanceImg from '../assets/research/feature_importance.jpeg';
import freshFluentVerificationImg from '../assets/research/fresh_fluent_verification.jpeg';
import parityPlotImg from '../assets/research/parity_plot.jpeg';
import vorticityWakeContoursImg from '../assets/research/vorticity_wake_contours.jpeg';

export interface ResearchFigure {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
  span?: 'full' | 'half';
}

export interface ProjectMetric {
  label: string;
  value: string;
  unit?: string;
  note?: string;
}

export interface ResearchProject {
  id: string;
  code: string;
  phase: string;
  tier: 'primary' | 'secondary';
  title: string;
  shortTagline: string;
  domainLine: string;
  problem: string;
  methodology: string[];
  keyFindings: string[];
  metrics: ProjectMetric[];
  figures: ResearchFigure[];
  dissemination?: string;
  reconciliationNote?: {
    title: string;
    body: string;
  };
  verificationTable?: {
    headers: string[];
    rows: string[][];
    caption: string;
  };
  controlComparison?: {
    eventTriggered: {
      title: string;
      mechanism: string;
      outcome: string;
      cost: string;
    };
    continuousFeedback: {
      title: string;
      mechanism: string;
      outcome: string;
      cost: string;
    };
  };
}

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About Me' },
  { id: 'interests', label: 'Research Interests' },
  { id: 'projects', label: 'Featured Projects' },
  { id: 'sciml', label: 'Scientific ML' },
  { id: 'experience', label: 'Industrial Experience' },
  { id: 'internship', label: 'Internship' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'publications', label: 'Publications' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Mushahid',
  monogram: 'M',
  title: 'Mechanical Engineer | CFD Researcher | Scientific Machine Learning',
  degreeLine: 'M.Tech Thermal Engineering & Energy Systems',
  institutionLine: 'Indian Institute of Technology Tirupati | 2025–2027',
  sidebarIntro:
    'Computational researcher focusing on vortex-induced vibrations, fluid–structure interaction, surrogate modelling, and physics-guided control, backed by precision manufacturing experience.',
  heroIntro:
    'I work at the intersection of computational fluid dynamics, fluid–structure interaction, vortex-induced vibrations, and scientific machine learning. My research explores numerical modelling, flow-induced energy harvesting, predictive modelling, and dynamic system behaviour.',
  academicEmail: 'me25m208@iittp.ac.in',
  personalEmail: 'mushahidas57@gmail.com',
  websiteUrl: 'https://mushahid-sam.github.io/',
  websiteLabel: 'mushahid-sam.github.io',
  location: 'Tirupati, Andhra Pradesh, India',
  expertiseSummary: [
    '2D URANS & 6DOF FSI',
    'Sliding Mesh & Custom C UDFs',
    'Torsional VIV Energy Harvesting',
    'GPR, Hybrid Surrogates & SINDy',
    'Conformal UQ & Optimization',
    'Precision Fixture Maintenance',
  ],
  educationSummary: [
    {
      degree: 'M.Tech — Thermal Engineering & Energy Systems',
      institution: 'IIT Tirupati',
      period: '2025–2027',
    },
    {
      degree: 'B.Tech — Mechanical Engineering',
      institution: 'Dr. T. Thimmaiah Institute of Technology, KGF',
      period: '2019–2023',
    },
  ],
};

export const ABOUT_PARAGRAPHS: string[] = [
  'I am pursuing an M.Tech in Thermal Engineering & Energy Systems at the Indian Institute of Technology Tirupati (2025–2027). My research focuses on the numerical modelling of torsional vortex-induced vibrations (VIV) in cylinder–splitter-plate assemblies, particularly fluid–structure interaction and flow-induced energy harvesting.',
  'My work combines computational fluid dynamics (CFD), dynamic mesh simulations, and physics-guided machine learning to investigate complex fluid–structure interactions, develop predictive models, and explore system-level optimization.',
  'Alongside my academic research, I have industrial experience in mechanical manufacturing and precision fixture maintenance at Tata Electronics Systems Solutions. I also work with Python and scientific computing tools for simulation data analysis, machine learning, and numerical modelling.',
  'I am interested in pursuing opportunities in both academic research and industrial engineering. My career interests include PhD research, engineering R&D, and technical roles in CFD, CAE, fluid mechanics, fluid–structure interaction, and scientific machine learning.',
];

export interface ResearchInterest {
  title: string;
  code: string;
  description: string;
}

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    code: '01',
    title: 'Computational Fluid Dynamics (CFD)',
    description: 'Transient incompressible URANS, SST k–ω turbulence closure, and high-resolution boundary-layer meshing.',
  },
  {
    code: '02',
    title: 'Fluid–Structure Interaction (FSI)',
    description: 'Tightly coupled 6DOF/1-DOF rigid-body dynamics with sliding-mesh domains and custom ANSI-C UDF solvers.',
  },
  {
    code: '03',
    title: 'Torsional Vortex-Induced Vibrations (VIV)',
    description: 'Nonlinear pitchfork bifurcation, alternating 2S vortex shedding, and dynamic stall cut-out physics.',
  },
  {
    code: '04',
    title: 'Flow-Induced Energy Harvesting',
    description: 'Spring-free cylinder–splitter-plate harvesters with linear electromagnetic damping across Reynolds regimes.',
  },
  {
    code: '05',
    title: 'Scientific Machine Learning',
    description: 'Leakage-free supervised learning and physics-guided inference tailored for costly transient CFD datasets.',
  },
  {
    code: '06',
    title: 'Physics-Guided Surrogate Modelling',
    description: 'Gaussian Process Regression, ANN-MLP, Van der Pol reduced-order models, and residual hybrid architectures.',
  },
  {
    code: '07',
    title: 'System Identification',
    description: 'Sparse Identification of Nonlinear Dynamics (SINDy v2) from physical-time pulsed transient CFD responses.',
  },
  {
    code: '08',
    title: 'Active Control',
    description: 'Event-triggered Hybrid ECU switching in live closed-loop Fluent UDFs with minimal actuation expenditure.',
  },
  {
    code: '09',
    title: 'Uncertainty Quantification',
    description: 'Split-conformal prediction intervals and calibrated blind hold-out coverage across unseen flow states.',
  },
  {
    code: '10',
    title: 'Numerical Simulation and Optimization',
    description: 'Expected Improvement (EI) and NSGA-II multi-objective exploration verified through fresh CFD re-runs.',
  },
];

export const FEATURED_PROJECTS: ResearchProject[] = [
  {
    id: 'project-01',
    code: 'PROJECT 01',
    phase: 'M.Tech Thesis · Phase I',
    tier: 'primary',
    title: '2D URANS and 6DOF Fluid–Structure Interaction of Torsional Vortex-Induced Vibrations',
    shortTagline:
      'High-fidelity transient CFD investigation of a spring-free cylinder–splitter-plate energy harvester across Re = 50,000–290,000.',
    domainLine: 'ANSYS Fluent 2026 R1 · SST k–ω · Sliding Mesh · ANSI-C UDF',
    problem:
      'Spring-free torsional VIV energy harvesters can sustain large-amplitude oscillations over wide flow speeds, yet fixed electromagnetic damping introduces a sharp trade-off between self-starting capability, peak power extraction, and abrupt stall cut-out.',
    methodology: [
      '2D incompressible URANS formulation with SST k–ω turbulence modelling in ANSYS Fluent 2026 R1 using the SIMPLE pressure–velocity coupling scheme.',
      'Outer domain spanning 100d × 50d coupled with a 5d circular rotating sliding-mesh zone for distortion-free large-amplitude torsional motion.',
      'Mesh resolution of 80,436 live cells (161,756 faces) capturing boundary layers cleanly with wall-normal resolution y+ = 0.29–0.77 and time step Δt = 0.0025 s.',
      '1-DOF torsional rigid-body solver coupled via a custom ANSI-C User-Defined Function (UDF) imposing linear electromagnetic damping across Re = 50,000–290,000.',
    ],
    keyFindings: [
      'Operational self-starting optimum reached 11.89% power coefficient at Re = 60,000.',
      'Global peak harvesting efficiency reached 13.32% at Re = 100,000, while sustained performance at Re = 290,000 dropped to 2.53%.',
      'Identified a distinct stall cut-out cliff near dimensionless damping C* ≈ 6.88, demarcating self-excited harvesting from static decay.',
      'Phase-resolved vorticity wakes confirmed alternating 2S vortex shedding synchronized over each torsional oscillation cycle.',
    ],
    metrics: [
      { label: 'Global Peak', value: '13.32%', note: 'Re = 100,000' },
      { label: 'Self-Start Optimum', value: '11.89%', note: 'Re = 60,000' },
      { label: 'Stall Cut-Out', value: 'C* ≈ 6.88', note: 'Cut-off cliff' },
      { label: 'Mesh Quality', value: '80,436', unit: 'cells', note: 'y+ = 0.29–0.77' },
    ],
    figures: [
      {
        id: 'fig-domain',
        src: computationalDomainImg,
        alt: 'Computational domain showing 100d by 50d outer bounds and 5d rotating sliding-mesh zone',
        label: 'Fig 1.1 · Computational Domain',
        caption: 'Geometry & Domain: 100d × 50d outer computational domain with a 5d circular rotating inner sliding-mesh zone.',
        span: 'half',
      },
      {
        id: 'fig-mesh',
        src: computationalMeshImg,
        alt: 'Computational mesh with 80,436 live cells refined around cylinder and splitter plate',
        label: 'Fig 1.2 · Computational Mesh',
        caption: 'Computational Mesh: 80,436 live cells and 161,756 faces resolving near-wall boundary layers (y+ = 0.29–0.77).',
        span: 'half',
      },
      {
        id: 'fig-vorticity',
        src: vorticityWakeContoursImg,
        alt: 'Phase-resolved vorticity wake contours showing alternating 2S vortex shedding',
        label: 'Fig 1.3 · Phase-Resolved Vorticity Wake',
        caption: 'Phase-Resolved Vorticity Wake: Alternating 2S vortex shedding over one torsional cycle behind the cylinder–splitter-plate assembly.',
        span: 'full',
      },
    ],
    dissemination:
      'ICAFD 2026 Oral Presentation · Abstract ID: ICAFD2026-0187 · SRMIST Chennai · December 2026',
  },
  {
    id: 'project-02',
    code: 'PROJECT 02',
    phase: 'M.Tech Thesis · Phase II',
    tier: 'primary',
    title: 'Two-Stage Machine Learning Surrogates, Uncertainty Quantification and Constrained Optimization',
    shortTagline:
      'Leakage-free stall safety gating, physics-residual hybrid regression, conformal uncertainty intervals, and blind Fluent re-verification.',
    domainLine: 'GPR-M52 · ANN-MLP · Van der Pol ROM · BalancedLogReg · EI / NSGA-II',
    problem:
      'Full transient FSI sweeps across Reynolds number, inertia ratio (I*), and damping (C*) are computationally expensive and discontinuous across the stall boundary. Direct unconstrained regression risks hallucinating high power inside dead or stalled regimes.',
    methodology: [
      'Leakage-free two-stage architecture with strict fold-local standardization on physically interpretable inputs: log10(Re), I*, and C*.',
      'Stage 1 stall safety gate using Balanced Logistic Regression across 183 baseline CV cases to separate active damped oscillations from stalled states before regression.',
      'Stage 2 regression comparing GPR-M52 (ARD), ANN-MLP, Van der Pol reduced-order model (ROM), and weight-optimized hybrid WO-Hyb GPR across 101 active damped cases.',
      'Uncertainty quantification via split-conformal intervals and constrained candidate discovery via Expected Improvement (EI) and NSGA-II, followed by independent ANSYS Fluent verification.',
    ],
    keyFindings: [
      'Stage 1 Balanced Logistic Regression achieved 92.35% accuracy, 100% specificity (0 false positives), and Brier score 0.01241 across 183 baseline CV cases.',
      'Stage 2 5-fold OOF R² reached 0.9927 (GPR-M52), 0.9920 (ANN-MLP), 0.9927 (Van der Pol ROM), and 0.9957 (WO-Hyb GPR; RMSE 0.2165%).',
      'On 10 unseen independent Fluent validation runs, GPR-M52 maintained R² = 0.9913 with calibrated conformal intervals covering 9 of 10 runs.',
      'ML prediction vs. CFD verification gap: EI predicted 10.783% and NSGA-II predicted 11.079%, while fresh CFD verification settled onto lower-amplitude symmetric modes yielding 8.052% and 8.169% — reinforcing why independent solver checks remain mandatory.',
    ],
    metrics: [
      { label: 'Stage-1 Specificity', value: '100%', note: '0 FP · Brier 0.01241' },
      { label: 'WO-Hyb GPR OOF', value: '0.9957', unit: 'R²', note: 'RMSE 0.2165%' },
      { label: 'Blind Fluent Check', value: '0.9913', unit: 'R²', note: '9/10 conformal cov.' },
      { label: 'Fresh CFD Check', value: '8.05–8.17%', note: 'vs 10.78–11.08% pred.' },
    ],
    verificationTable: {
      caption: 'Explicit separation between surrogate-predicted optima and independently executed ANSYS Fluent re-verification runs.',
      headers: ['Candidate / Optimizer', 'ML Surrogate Prediction', 'Fresh Fluent Verification', 'Observed Regime Shift'],
      rows: [
        ['Expected Improvement (EI)', '10.783% (Predicted)', '8.052% (Verified CFD)', 'Δ = −2.731 pp (symmetric mode)'],
        ['NSGA-II Multi-Objective', '11.079% (Predicted)', '8.169% (Verified CFD)', 'Δ = −2.910 pp (symmetric mode)'],
      ],
    },
    reconciliationNote: {
      title: 'Database Reconciliation (183 vs. 194 vs. 216 Segments)',
      body: '183 baseline cases were used for Stage-1 stall gating (with 101 active damped cases for Stage-2 regression). Adding 11 later verified runs forms the 194 master cases. Including 11 blind hold-out rows (10 matched + 1 superseded stall check), 9 pulsed DOE segments, and 2 live control tests yields 216 total simulation segments.',
    },
    figures: [
      {
        id: 'fig-parity',
        src: parityPlotImg,
        alt: 'Four-model parity plot comparing GPR-M52, ANN-MLP, ROM, and WO-Hyb GPR',
        label: 'Fig 2.1 · Four-Model Parity Plot (n = 101)',
        caption: 'Parity Fitting (n = 101): Compares GPR-M52 (R² = 0.9927), ANN-MLP (R² = 0.9920), Van der Pol ROM (R² = 0.9927), and WO-Hyb GPR (R² = 0.9957).',
        span: 'half',
      },
      {
        id: 'fig-blind',
        src: blindCfdValidationImg,
        alt: 'Blind CFD validation plot showing 10 unseen runs against GPR-M52 predictions and conformal intervals',
        label: 'Fig 2.2 · Blind CFD Validation (10 Runs)',
        caption: 'Blind Validation (10 Unseen Fluent Runs): GPR-M52 achieves R² = 0.9913 with split-conformal bands covering 9/10 cases.',
        span: 'half',
      },
      {
        id: 'fig-importance',
        src: featureImportanceImg,
        alt: 'Feature importance showing electromagnetic damping and Reynolds number dominating absorbed power',
        label: 'Fig 2.3 · Feature Importance',
        caption: 'Feature Importance: Dimensionless electromagnetic damping C* and Reynolds number dominate absorbed harvesting power.',
        span: 'half',
      },
      {
        id: 'fig-fresh',
        src: freshFluentVerificationImg,
        alt: 'Fresh Fluent verification plot showing EI and NSGA-II candidates settling onto symmetric modes',
        label: 'Fig 2.4 · Fresh Fluent Verification',
        caption: 'Fresh Fluent Verification: Independent re-runs of EI (8.052%) and NSGA-II (8.169%) candidates highlighting the symmetric-mode basin difference.',
        span: 'half',
      },
    ],
  },
  {
    id: 'project-03',
    code: 'PROJECT 03',
    phase: 'M.Tech Thesis · Dynamics & Control',
    tier: 'primary',
    title: 'Sparse System Identification (SINDy v2) and Active Control of Torsional VIV Energy Harvesters',
    shortTagline:
      'Pulsed transient DOE, interpretable nonlinear equation discovery, and event-triggered closed-loop Hybrid ECU control inside Fluent.',
    domainLine: 'Physical-Time Pulses · SINDy v2 Ridge Regression · Event-Triggered Hybrid ECU',
    problem:
      'Under high-speed or perturbed flow conditions, the cylinder–splitter-plate assembly can become trapped on an asymmetric deflected branch rather than oscillating symmetrically. Recovering full harvesting power requires accurate dynamic identification and low-energy switching.',
    methodology: [
      'Designed physical-time rectangular torque pulses (P1–P12 sequence) inside a custom ANSI-C Fluent UDF to excite transient multi-branch dynamics.',
      'Curated 13,000 clean simulation steps for dynamic trajectory fitting and 11,000 fluid-moment steps for sparse governing-equation identification.',
      'Applied SINDy v2 ridge regression to recover parsimonious torsional dynamics and validate effective inertia against the known structural parameter.',
      'Implemented and benchmarked a closed-loop event-triggered Hybrid ECU directly inside ANSYS Fluent against continuous policy-gradient feedback.',
    ],
    keyFindings: [
      'Demonstrated reversible three-state pitchfork switching (−12.3° ↔ −0.9° ↔ +12.9°) with a 12.0× net positive energy improvement.',
      'Equation-of-motion fit achieved R² = 0.9906, SINDy v2 achieved R² = 0.9925, and unseen gust response held R² = 0.9900.',
      'SINDy v2 recovered effective inertia of +37.81 compared with the physical target I* = 36.40, confirming strong physical consistency.',
      'Hybrid ECU restored symmetric oscillation at just 0.0025% actuation cost, yielding 3.39× passive power at Re = 288,518 — sharply outperforming continuous policy-gradient feedback, which suffered 148.7%–153.4% net energy loss.',
    ],
    metrics: [
      { label: 'SINDy v2 Fit', value: '0.9925', unit: 'R²', note: 'Unseen gust: 0.9900' },
      { label: 'Effective Inertia', value: '+37.81', note: 'vs target I* = 36.40' },
      { label: 'ECU Actuation Cost', value: '0.0025%', note: '3.39× passive @ Re=288,518' },
      { label: 'Net Pulse Energy', value: '12.0×', note: '13,000 clean steps' },
    ],
    controlComparison: {
      eventTriggered: {
        title: 'Event-Triggered Control (Hybrid ECU)',
        mechanism:
          'Monitors the torsional state and stays silent during healthy symmetric limit-cycle oscillations. Fires brief, targeted torque impulses only when the harvester drifts toward an asymmetric pitchfork lock-in.',
        outcome: 'Restores symmetric high-energy oscillation (3.39× passive power at Re = 288,518).',
        cost: '0.0025% actuation energy cost',
      },
      continuousFeedback: {
        title: 'Continuous Policy-Gradient Feedback',
        mechanism:
          'Applies continuous closed-loop corrective torque at every time step to steer the body away from deflected equilibria, fighting persistent hydrodynamic moments throughout the cycle.',
        outcome: 'Static locking and destructive over-actuation erase all harvested power.',
        cost: '148.7%–153.4% net energy loss',
      },
    },
    figures: [],
  },
  {
    id: 'project-04',
    code: 'PROJECT 04',
    phase: 'B.Tech Capstone · Dr. T. Thimmaiah Institute of Technology, KGF',
    tier: 'secondary',
    title: 'Mechanical Characterization of Epoxy-Based Composites',
    shortTagline:
      'Experimental fabrication, mechanical testing, Arduino-based data acquisition, and theoretical stress–strain correlation.',
    domainLine: 'Composite Fabrication · Tensile & Hardness Testing · Arduino DAQ',
    problem:
      'Validating the mechanical reliability of hand-laid epoxy-based composite laminates requires repeatable specimen testing, reliable low-cost instrumentation, and direct comparison with classical composite theory.',
    methodology: [
      'Fabricated epoxy-based composite test specimens under controlled curing and surface preparation procedures.',
      'Conducted standardized tensile and hardness testing to determine stiffness, strength, and indentation resistance.',
      'Built Arduino-based instrumentation and data acquisition (DAQ) workflows for real-time load/response capture.',
      'Performed post-test stress–strain analysis and benchmarked experimental observations against theoretical predictions.',
    ],
    keyFindings: [
      'Captured complete experimental stress–strain profiles through automated Arduino sensor logging.',
      'Quantified tensile strength and hardness variation across tested laminate specimens and reconciled trends with analytical estimates.',
    ],
    metrics: [
      { label: 'Focus', value: 'Experimental', note: 'Tensile & hardness' },
      { label: 'DAQ', value: 'Arduino', note: 'Sensor logging' },
    ],
    figures: [],
  },
];

export interface ModelComparisonPoint {
  name: string;
  r2: number;
  cohort: 'Stage 2 OOF' | 'Blind Validation' | 'Dynamics / SINDy';
  detail: string;
}

export const MODEL_COMPARISON_DATA: ModelComparisonPoint[] = [
  {
    name: 'WO-Hyb GPR',
    r2: 0.9957,
    cohort: 'Stage 2 OOF',
    detail: 'Weight-optimized physics-residual hybrid · OOF RMSE 0.2165%',
  },
  {
    name: 'GPR-M52 (ARD)',
    r2: 0.9927,
    cohort: 'Stage 2 OOF',
    detail: 'Primary Gaussian Process surrogate · 5-fold OOF (n = 101)',
  },
  {
    name: 'Van der Pol ROM',
    r2: 0.9927,
    cohort: 'Stage 2 OOF',
    detail: 'Reduced-order physics oscillator surrogate · 5-fold OOF (n = 101)',
  },
  {
    name: 'SINDy v2',
    r2: 0.9925,
    cohort: 'Dynamics / SINDy',
    detail: 'Sparse identification on 11,000 fluid-moment steps',
  },
  {
    name: 'ANN-MLP',
    r2: 0.9920,
    cohort: 'Stage 2 OOF',
    detail: 'Multi-layer perceptron benchmark · 5-fold OOF (n = 101)',
  },
  {
    name: 'GPR-M52 (Blind)',
    r2: 0.9913,
    cohort: 'Blind Validation',
    detail: '10 unseen independent Fluent runs · 9/10 conformal coverage',
  },
  {
    name: 'EOM Baseline',
    r2: 0.9906,
    cohort: 'Dynamics / SINDy',
    detail: 'Equation-of-motion fit over 13,000 pulsed transient steps',
  },
  {
    name: 'Unseen Gust Test',
    r2: 0.9900,
    cohort: 'Dynamics / SINDy',
    detail: 'Generalization check of identified SINDy v2 model on unseen gust',
  },
];

export const SCIML_CAPABILITIES: { group: string; items: string[] }[] = [
  {
    group: 'Scientific Computing',
    items: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
  },
  {
    group: 'Surrogate & Statistical Models',
    items: ['Gaussian Process Regression (GPR)', 'Artificial Neural Networks (ANN-MLP)', 'Hybrid Surrogate Modelling', 'Classification & Regression'],
  },
  {
    group: 'Dynamics, UQ & Optimization',
    items: ['Sparse Identification (SINDy)', 'Uncertainty Quantification', 'Constrained Optimization (EI, NSGA-II)', 'Reduced-Order Modelling (ROM)'],
  },
];

export const ML_PIPELINE_STAGES: { step: string; title: string; detail: string }[] = [
  { step: '01', title: 'CFD Simulation', detail: '2D URANS & 6DOF Fluent runs' },
  { step: '02', title: 'Data Processing', detail: 'Clean time-series extraction' },
  { step: '03', title: 'Feature Engineering', detail: 'log10(Re), I*, C* scaling' },
  { step: '04', title: 'Classification', detail: 'Stage-1 stall safety gate' },
  { step: '05', title: 'Regression', detail: 'GPR, ANN, ROM & hybrids' },
  { step: '06', title: 'Uncertainty Quant.', detail: 'Split-conformal coverage' },
  { step: '07', title: 'Optimization', detail: 'EI & NSGA-II search' },
  { step: '08', title: 'CFD Validation', detail: 'Independent Fluent checks' },
];

export const INDUSTRIAL_EXPERIENCE = {
  company: 'Tata Electronics Systems Solutions Private Limited',
  role: 'Junior Engineer — Fixtures Department',
  period: 'November 2023 – July 2024',
  summary:
    'Supported precision manufacturing operations through mechanical fixture maintenance, troubleshooting, pneumatic monitoring, and shop-floor engineering coordination.',
  responsibilities: [
    'Maintained and repaired production fixtures and precision jigs to ensure repeatable assembly alignment and dimensional integrity.',
    'Diagnosed mechanical wear, clamping deviations, and alignment faults across production fixtures to sustain line readiness.',
    'Monitored compressed gas and pneumatic pressure levels supporting automated fixture actuation and process stability.',
    'Coordinated directly with production, maintenance, and quality teams to troubleshoot breakdowns and reduce equipment downtime.',
    'Implemented targeted minor mechanical design improvements to strengthen fixture durability and operator usability.',
    'Maintained structured maintenance logs, inspection follow-ups, and preventive upkeep practices within a high-volume manufacturing environment.',
  ],
};

export const INTERNSHIP_EXPERIENCE = {
  organization: 'National Institute of Rock Mechanics (NIRM)',
  role: 'Engineering Intern',
  summary:
    'Gained practical laboratory exposure to metal casting workflows and mechanical material testing procedures in a national research institute setting.',
  highlights: [
    'Observed and assisted with metal casting practices and foundational foundry workflow operations.',
    'Gained hands-on exposure to material preparation procedures prior to mechanical characterization.',
    'Learned practical laboratory material testing techniques and standardized experimental handling practices.',
  ],
};

export interface SkillCategory {
  category: string;
  items: string[];
}

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    category: 'Simulation',
    items: [
      'ANSYS Fluent 2026 R1',
      '2D URANS & SST k–ω',
      '6DOF / 1-DOF Rigid Body Solver',
      'Sliding Mesh Domains',
      'ANSYS Meshing & DesignModeler',
      'CFD-Post',
    ],
  },
  {
    category: 'Programming',
    items: ['C (Custom Fluent UDFs)', 'C++ (Basics)', 'Python', 'SQL (Basics)', 'Arduino', 'LaTeX / Overleaf'],
  },
  {
    category: 'Machine Learning',
    items: [
      'Gaussian Process Regression (GPR)',
      'Balanced Logistic Regression',
      'ANN-MLP & Hybrid Surrogates',
      'SINDy v2 System Identification',
      'Split-Conformal UQ',
      'Bayesian Optimization (EI) & NSGA-II',
    ],
  },
  {
    category: 'Python Libraries',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'PyTorch & PINNs (Learning)'],
  },
  {
    category: 'Research',
    items: [
      'Fluid–Structure Interaction (FSI)',
      'Torsional Vortex-Induced Vibrations',
      'Flow-Induced Energy Harvesting',
      'Reduced-Order Modelling (ROM)',
      'Active Control & Hybrid ECU Design',
      'Scientific Technical Writing',
    ],
  },
];

export const EDUCATION_RECORDS = [
  {
    degree: 'M.Tech — Thermal Engineering & Energy Systems',
    institution: 'Indian Institute of Technology Tirupati (IIT Tirupati)',
    period: '2025–2027',
    detail: 'Research focus on CFD, torsional vortex-induced vibrations, fluid–structure interaction, and scientific machine learning.',
    metric: undefined as string | undefined,
  },
  {
    degree: 'B.Tech — Mechanical Engineering',
    institution: 'Dr. T. Thimmaiah Institute of Technology, KGF',
    period: '2019–2023',
    detail: 'Capstone project on mechanical characterization of epoxy-based composites using tensile/hardness testing and Arduino DAQ.',
    metric: 'CGPA: 7.59',
  },
];

export const ACHIEVEMENTS = [
  {
    code: '01',
    title: 'GATE 2025 Qualified — Mechanical Engineering',
    meta: 'Graduate Aptitude Test in Engineering · 2025',
  },
  {
    code: '02',
    title: 'ICAFD 2026 Oral Paper Presentation',
    meta: 'International Conference on Advances in Fluid Dynamics · SRMIST Chennai · December 2026',
  },
  {
    code: '03',
    title: 'Abstract ID: ICAFD2026-0187',
    meta: 'Accepted conference oral presentation identifier for torsional VIV CFD investigation.',
  },
];

export const PUBLICATIONS = [
  {
    type: 'Research Manuscript',
    title: 'CFD Assessment of Torsional Vibration in a Cylinder–Splitter-Plate Assembly for Energy Harvesting.',
    authors: 'Mushahid and Dr. Mohd Furquan',
    status: 'In Preparation — Not Published',
  },
];

export const OPPORTUNITIES = {
  intro:
    'I am actively preparing for my next step across both academic research and industrial simulation engineering. I welcome conversations with faculty research groups, national laboratories, and engineering R&D teams working on computational fluid dynamics, fluid–structure interaction, dynamics and control, and scientific machine learning.',
  academic: [
    'PhD positions in CFD, FSI, vortex-induced vibrations, or scientific machine learning',
    'Research laboratory collaborations in flow-induced energy harvesting and ROM',
    'International academic research groups and joint numerical-experimental studies',
    'Conference and manuscript collaborations in computational mechanics',
  ],
  industry: [
    'CFD / CAE simulation engineering roles (ANSYS Fluent, dynamic meshing, UDFs)',
    'Computational mechanics and fluid–structure interaction engineering',
    'Engineering R&D roles combining physics simulation with machine learning surrogates',
    'Mechanical systems, optimization, and applied scientific computing teams',
  ],
};
