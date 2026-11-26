import { 
  EmotionCoordinates, 
  IdentityPillar, 
  PriorityItem, 
  TimelineEvent, 
  StudySubject, 
  ProjectItem, 
  ThoughtNode, 
  SleepRecord, 
  BookItem, 
  GalaxyStar, 
  UserProfile 
} from '../types/luma';

export const initialProfile: UserProfile = {
  name: 'Kartik',
  age: 21,
  role: 'Student',
  mainGoal: 'Launch SmartMeds & Master First Principles',
  philosophy: 'Build identities that make discipline effortless. Measure life by depth, not speed.',
  accentPreference: 'Lavender to Indigo',
  hasOnboarded: true,
};

export const initialEmotion: EmotionCoordinates = {
  x: -0.35, // Leaning towards Calm
  y: 0.65,  // High Energy
  selectedTextures: ['Clear', 'Courageous'],
  reflectionText: 'Morning clarity after 8 hours of sleep. Felt an organic pull towards building rather than consuming. Ready to solve the hardest physics derivations today.',
  artworkSeed: 'luma-clarity-sun27',
  timestamp: '08:42 AM',
};

export const initialPillars: IdentityPillar[] = [
  {
    name: 'Mind',
    description: 'Mental stillness, contemplative depth & reflection',
    color: '#818CF8',
    gradient: 'from-indigo-400 to-purple-500',
    baseHeight: 65,
    habits: [
      { id: 'm1', pillar: 'Mind', name: 'Morning Meditation (15m)', frequency: 'Daily', weight: 2, completed: true, notes: 'Quiet breath focus' },
      { id: 'm2', pillar: 'Mind', name: 'Digital Detox Hour', frequency: 'Daily', weight: 1, completed: true, notes: 'No notifications before 10 AM' },
      { id: 'm3', pillar: 'Mind', name: 'Evening Journaling', frequency: 'Daily', weight: 2, completed: false, notes: 'Capture unsaid thoughts' },
      { id: 'm4', pillar: 'Mind', name: 'Box Breathing (4-4-4-4)', frequency: 'Daily', weight: 1, completed: true },
    ]
  },
  {
    name: 'Body',
    description: 'Physical vitality, endurance, recovery & nourishment',
    color: '#34D399',
    gradient: 'from-emerald-400 to-teal-500',
    baseHeight: 80,
    habits: [
      { id: 'b1', pillar: 'Body', name: 'Weight Training / Calisthenics', frequency: '5x / week', weight: 3, completed: true, notes: 'Leg hypertrophy' },
      { id: 'b2', pillar: 'Body', name: 'Hydration 3.5 Litres', frequency: 'Daily', weight: 1, completed: true, notes: 'Added pinch of Celtic salt' },
      { id: 'b3', pillar: 'Body', name: 'Mobility & Hip Stretches', frequency: 'Daily', weight: 2, completed: false },
      { id: 'b4', pillar: 'Body', name: '10,000 Pure Steps', frequency: 'Daily', weight: 2, completed: true, notes: 'Morning sunlight walk' },
    ]
  },
  {
    name: 'Knowledge',
    description: 'Rigorous cognitive synthesis, learning & problem solving',
    color: '#38BDF8',
    gradient: 'from-sky-400 to-blue-600',
    baseHeight: 90,
    habits: [
      { id: 'k1', pillar: 'Knowledge', name: 'Physics Electromagnetism Deep Dive', frequency: 'Daily', weight: 3, completed: true, notes: 'Maxwells equations proofs' },
      { id: 'k2', pillar: 'Knowledge', name: 'Calculus Practice Set 4', frequency: 'Daily', weight: 2, completed: true },
      { id: 'k3', pillar: 'Knowledge', name: 'Spaced Flashcard Review (40 cards)', frequency: 'Daily', weight: 1, completed: true },
      { id: 'k4', pillar: 'Knowledge', name: 'Reading 30 Pages Non-Fiction', frequency: 'Daily', weight: 2, completed: false },
    ]
  },
  {
    name: 'Craft',
    description: 'Engineering excellence, design intuition & artifact creation',
    color: '#FBBF24',
    gradient: 'from-amber-400 to-orange-500',
    baseHeight: 75,
    habits: [
      { id: 'c1', pillar: 'Craft', name: 'SmartMeds Clinical UI Architecture', frequency: 'Daily', weight: 3, completed: true, notes: 'Refined dosage verification' },
      { id: 'c2', pillar: 'Craft', name: 'System Design Diagramming', frequency: '3x / week', weight: 2, completed: true },
      { id: 'c3', pillar: 'Craft', name: 'Writing Editorial Tech Notes', frequency: 'Weekly', weight: 2, completed: false },
    ]
  },
  {
    name: 'Spirit',
    description: 'Relational connection, empathy, kindness & wonder',
    color: '#F472B6',
    gradient: 'from-rose-400 to-pink-500',
    baseHeight: 60,
    habits: [
      { id: 's1', pillar: 'Spirit', name: 'Call Family Without Rushing', frequency: 'Daily', weight: 2, completed: true, notes: 'Spoke with mom for 25 min' },
      { id: 's2', pillar: 'Spirit', name: 'Unprompted Act of Kindness', frequency: 'Daily', weight: 1, completed: true, notes: 'Shared lecture notes with peer' },
      { id: 's3', pillar: 'Spirit', name: 'Stargazing / Nature Immersion', frequency: 'Daily', weight: 1, completed: false },
    ]
  }
];

export const initialPriorities: PriorityItem[] = [
  { id: 'p1', title: 'Complete Electrodynamics Chapter 4 proofs', category: 'Study', completed: true, timeEstimate: '90m' },
  { id: 'p2', title: 'Gym: Compound lower session & hamstring mobility', category: 'Body', completed: true, timeEstimate: '60m' },
  { id: 'p3', title: 'SmartMeds pitch deck milestone for Shark Tank', category: 'Craft', completed: false, timeEstimate: '45m' },
  { id: 'p4', title: 'Read 30 pages of "The Beginning of Infinity"', category: 'Study', completed: false, timeEstimate: '35m' },
];

export const initialTimeline: TimelineEvent[] = [
  { id: 't1', time: '07:15 AM', title: 'Sunlight Awakening & Hydration', duration: '25m', type: 'body', color: '#10B981', completed: true },
  { id: 't2', time: '08:30 AM', title: 'Deep Physics Synthesis (Maxwell Proofs)', duration: '120m', type: 'study', color: '#3B82F6', completed: true },
  { id: 't3', time: '11:15 AM', title: 'Athletic Strength & Recovery Stretches', duration: '75m', type: 'body', color: '#10B981', completed: true },
  { id: 't4', time: '02:00 PM', title: 'SmartMeds Architecture & UI Polish', duration: '90m', type: 'project', color: '#F59E0B', completed: true },
  { id: 't5', time: '05:30 PM', title: 'Editorial Reading Session', duration: '45m', type: 'reading', color: '#D97706', completed: false },
  { id: 't6', time: '08:30 PM', title: 'Evening Luminous Reflection & Journal', duration: '30m', type: 'reflection', color: '#8B5CF6', completed: false },
];

export const initialSubjects: StudySubject[] = [
  {
    id: 'sub-physics',
    name: 'Physics',
    iconName: 'Atom',
    hoursSpent: 42.5,
    targetHours: 60,
    progressPercent: 71,
    weakness: 'Magnetic Vector Potential & Boundary Conditions',
    upcomingRevision: 'Tomorrow at 09:00 AM',
    notesCount: 28,
    chapters: [
      { id: 'ph1', title: 'Coulombs Law & Gauss Divergence', mastered: true },
      { id: 'ph2', title: 'Electric Dipoles & Dielectric Polarization', mastered: true },
      { id: 'ph3', title: 'Magnetostatics & Biot-Savart Symmetry', mastered: true },
      { id: 'ph4', title: 'Electrodynamics & Faradays Induction', mastered: false },
      { id: 'ph5', title: 'Relativistic Field Transformations', mastered: false },
    ],
    flashcards: [
      { question: 'What is the physical meaning of divergence of magnetic flux (∇ · B = 0)?', answer: 'There are no isolated magnetic monopoles; magnetic field lines form continuous closed loops.' },
      { question: 'What gives rise to displacement current in Ampere-Maxwell law?', answer: 'A time-varying electric field produces an induced magnetic field, even in pure vacuum.' }
    ],
    mistakes: [
      'Forgot sign flip in Lenz law derivation on practice quiz #3',
      'Confused surface current density K with volume current density J in cylindrical conductors'
    ]
  },
  {
    id: 'sub-math',
    name: 'Advanced Calculus',
    iconName: 'Binary',
    hoursSpent: 36.0,
    targetHours: 50,
    progressPercent: 72,
    weakness: 'Green’s Theorem across non-simply connected regions',
    upcomingRevision: 'Tuesday at 02:00 PM',
    notesCount: 34,
    chapters: [
      { id: 'ma1', title: 'Multivariable Directional Derivatives', mastered: true },
      { id: 'ma2', title: 'Lagrange Multipliers with Dual Constraints', mastered: true },
      { id: 'ma3', title: 'Surface Integrals & Stokes Theorem', mastered: false },
      { id: 'ma4', title: 'Orthogonal Curvilinear Coordinates', mastered: false },
    ],
    flashcards: [
      { question: 'State the geometric meaning of the gradient vector ∇f.', answer: 'Points in the direction of greatest spatial rate of increase; magnitude is that rate of change.' }
    ],
    mistakes: [
      'Sign convention in line integrals along clockwise loops'
    ]
  },
  {
    id: 'sub-econ',
    name: 'Behavioral Economics',
    iconName: 'TrendingUp',
    hoursSpent: 18.0,
    targetHours: 30,
    progressPercent: 60,
    weakness: 'Hyperbolic Discounting Euler equations',
    upcomingRevision: 'Wednesday at 11:00 AM',
    notesCount: 19,
    chapters: [
      { id: 'ec1', title: 'Prospect Theory & Loss Aversion', mastered: true },
      { id: 'ec2', title: 'Heuristics, Anchoring & Framing', mastered: true },
      { id: 'ec3', title: 'Intertemporal Choice & Commitment Devices', mastered: false },
    ],
    flashcards: [
      { question: 'How does prospect theory explain the endowment effect?', answer: 'Loss aversion makes giving up an owned item feel psychologically twice as painful as acquiring it feels pleasurable.' }
    ],
    mistakes: []
  },
  {
    id: 'sub-english',
    name: 'Rhetoric & Literature',
    iconName: 'BookOpen',
    hoursSpent: 15.5,
    targetHours: 25,
    progressPercent: 62,
    weakness: 'Metaphor density in post-modern critical prose',
    upcomingRevision: 'Thursday at 04:30 PM',
    notesCount: 14,
    chapters: [
      { id: 'en1', title: 'Aristotelian Ethos, Pathos, Logos', mastered: true },
      { id: 'en2', title: 'Narrative Architecture in Calvino', mastered: true },
      { id: 'en3', title: 'Poetics of Modern Solitude', mastered: false },
    ],
    flashcards: [],
    mistakes: []
  }
];

export const initialProjects: ProjectItem[] = [
  {
    id: 'proj-smartmeds',
    name: 'SmartMeds',
    tagline: 'Intelligent clinical medication scheduling & interaction engine',
    gradient: 'from-amber-400 via-orange-400 to-rose-400',
    deadline: 'Oct 28, 2026',
    progress: 68,
    milestones: [
      { id: 'm-1', title: 'Pharmacokinetics data model specification', completed: true, date: 'Sep 02', elevation: 1200 },
      { id: 'm-2', title: 'Interactive dosage timeline UI prototyping', completed: true, date: 'Sep 15', elevation: 2400 },
      { id: 'm-3', title: 'Adverse drug interaction validation algorithm', completed: true, date: 'Sep 24', elevation: 3600 },
      { id: 'm-4', title: 'Pilot trial with 15 university students', completed: false, date: 'Oct 12', elevation: 4800 },
      { id: 'm-5', title: 'Official Launch & Shark Tank pitch showcase', completed: false, date: 'Oct 28', elevation: 6200 },
    ],
    tasks: [
      { id: 't-1', text: 'Refine micro-dose alert notification audio tone', done: true },
      { id: 't-2', text: 'Export high-res product flow diagrams for pitch', done: true },
      { id: 't-3', text: 'Conduct user interview with Dr. Chen', done: false },
      { id: 't-4', text: 'Optimize offline database synchronization', done: false },
    ],
    resources: [
      { title: 'Clinical Trial Guidelines PDF', url: '#' },
      { title: 'Figma Visual System 2026', url: '#' },
    ],
    notes: 'The core value is peace of mind. Patients should feel zero cognitive load when taking multiple medications.'
  },
  {
    id: 'proj-luma',
    name: 'LUMA Living OS',
    tagline: 'Next-generation personal operating system for human flourishing',
    gradient: 'from-indigo-400 via-purple-400 to-pink-400',
    deadline: 'Nov 15, 2026',
    progress: 82,
    milestones: [
      { id: 'lm-1', title: 'Emotional Coordinate System', completed: true, date: 'Aug 20', elevation: 1500 },
      { id: 'lm-2', title: '3D Identity Architecture Pillars', completed: true, date: 'Sep 08', elevation: 3200 },
      { id: 'lm-3', title: 'Cosmic 365 Year Galaxy Engine', completed: true, date: 'Sep 22', elevation: 4900 },
      { id: 'lm-4', title: 'Apple Design Award Submission Deck', completed: false, date: 'Nov 15', elevation: 6800 },
    ],
    tasks: [
      { id: 'lt-1', text: 'Perfect the physics inertia on mood orb drag', done: true },
      { id: 'lt-2', text: 'Add gentle haptic sounds for milestone completion', done: false },
    ],
    resources: [
      { title: 'Human Interface Guidelines 2026', url: '#' }
    ],
    notes: 'Never let this app feel like a checklist. It is an art gallery of your own life.'
  },
  {
    id: 'proj-sharktank',
    name: 'School Shark Tank',
    tagline: 'Seed venture showcase with Silicon Valley angels',
    gradient: 'from-sky-400 via-indigo-500 to-blue-600',
    deadline: 'Dec 05, 2026',
    progress: 45,
    milestones: [
      { id: 'st-1', title: 'Form cross-functional team of 4', completed: true, date: 'Sep 10', elevation: 1000 },
      { id: 'st-2', title: 'Financial runway & unit economics model', completed: true, date: 'Sep 25', elevation: 2800 },
      { id: 'st-3', title: 'Rehearse 3-minute pitch 50 times', completed: false, date: 'Nov 20', elevation: 4500 },
      { id: 'st-4', title: 'Final stage presentation & demo', completed: false, date: 'Dec 05', elevation: 6000 },
    ],
    tasks: [
      { id: 'st-t1', text: 'Draft 10-slide deck in Keynote', done: false },
      { id: 'st-t2', text: 'Prepare competitor matrix slide', done: false },
    ],
    resources: [],
    notes: 'Investors invest in conviction, velocity, and undeniable product elegance.'
  }
];

export const initialThoughts: ThoughtNode[] = [
  { id: 'th-1', text: 'What if intelligence is simply compression of life experiences into actionable principles?', category: 'vision', x: 260, y: 140, connectedTo: ['th-2', 'th-3'] },
  { id: 'th-2', text: 'Physical health is the multiplier for every cognitive endeavor.', category: 'epiphany', x: 120, y: 280, connectedTo: ['th-1'] },
  { id: 'th-3', text: 'How will medicine look when patients own their continuous biomarker stream?', category: 'question', x: 420, y: 220, connectedTo: ['th-1', 'th-4'] },
  { id: 'th-4', text: 'SmartMeds should feel like calm assurance, not medical alarmism.', category: 'plan', x: 340, y: 380, connectedTo: ['th-3'] },
  { id: 'th-5', text: 'Is overplanning a sophisticated avoidance of raw execution?', category: 'doubt', x: 140, y: 440, connectedTo: ['th-2'] },
];

export const initialSleep: SleepRecord = {
  bedtime: '11:15 PM',
  wakeTime: '07:15 AM',
  durationHours: 8.0,
  qualityScore: 92,
  morningEnergy: 'Grounded',
  dreamNotes: 'Dreamt of building a crystalline observatory on an ocean cliff. The water was luminescent teal and shifted with the tide.',
  moonPhase: 'Waxing Gibbous',
};

export const initialBooks: BookItem[] = [
  {
    id: 'bk-1',
    title: 'The Beginning of Infinity',
    author: 'David Deutsch',
    totalPages: 480,
    currentPage: 312,
    readingTimeMinutes: 420,
    coverGradient: 'from-amber-600 to-indigo-900',
    highlights: [
      'Problems are inevitable. Problems are soluble.',
      'We are at the very beginning of an infinite journey of creating explanations.'
    ],
    quote: 'Optimism is the stance that failure is not inevitable, because problems are solvable by the right knowledge.'
  },
  {
    id: 'bk-2',
    title: 'Finite and Infinite Games',
    author: 'James P. Carse',
    totalPages: 160,
    currentPage: 142,
    readingTimeMinutes: 210,
    coverGradient: 'from-emerald-700 to-slate-900',
    highlights: [
      'There are at least two kinds of games. One could be called finite; the other infinite.',
      'A finite game is played for the purpose of winning, an infinite game for the purpose of continuing the play.'
    ],
    quote: 'To be prepared against surprise is to be trained. To be prepared for surprise is to be educated.'
  },
  {
    id: 'bk-3',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    totalPages: 616,
    currentPage: 410,
    readingTimeMinutes: 580,
    coverGradient: 'from-sky-700 to-blue-950',
    highlights: [
      'Reliability, scalability, and maintainability are not luxuries; they are fundamental foundations.'
    ],
    quote: 'Data outlives code.'
  }
];

export const initialReflections = [
  {
    id: 'ref-1',
    date: 'Saturday, Sep 26',
    q1: 'Deep gratitude for the silent morning hours before the world started texting.',
    q2: 'Learned that friction is where genuine cognitive adaptation occurs.',
    q3: 'Tomorrow, protect 2 unbroken hours for electrodynamics without multi-tasking.',
    moodTone: 'Calm & Grounded'
  },
  {
    id: 'ref-2',
    date: 'Friday, Sep 25',
    q1: 'Shared a long coffee conversation with Maya about healthcare access in rural areas.',
    q2: 'Realized SmartMeds needs high contrast for elderly patients.',
    q3: 'Commitment to sleep early paid off with pristine energy today.',
    moodTone: 'Hopeful & Clear'
  }
];

// Generate 365 deterministic stars for the Year Galaxy
export function generateYearGalaxy(): GalaxyStar[] {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const colors = [
    '#818CF8', // Indigo/Lavender (Calm/Reflective)
    '#34D399', // Emerald (Vital/Grounded)
    '#38BDF8', // Sky (Curious/Sharp)
    '#FBBF24', // Amber (Warm/Driven)
    '#F472B6', // Rose (Connected/Vibrant)
  ];
  const emotions = ['Clear', 'Warm', 'Courageous', 'Grounded', 'Curious', 'Hopeful'];

  const stars: GalaxyStar[] = [];
  for (let i = 1; i <= 365; i++) {
    const monthIndex = Math.min(11, Math.floor((i - 1) / 30.5));
    const dayInMonth = ((i - 1) % 30) + 1;
    const isPast = i <= 270; // Sep 27 is roughly day 270
    
    // Deterministic pseudo-random seed
    const pseudoRand = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const randNorm = Math.abs(pseudoRand - Math.floor(pseudoRand));
    
    const balance = isPast ? Math.floor(65 + randNorm * 35) : Math.floor(20 + randNorm * 25);
    const colorIndex = Math.floor(randNorm * colors.length);
    const emotionIndex = Math.floor(randNorm * emotions.length);

    stars.push({
      dayOfYear: i,
      dateString: `${months[monthIndex]} ${dayInMonth}, 2026`,
      month: months[monthIndex],
      balanceScore: balance,
      primaryEmotion: emotions[emotionIndex],
      color: colors[colorIndex],
      summary: isPast 
        ? `Day ${i}: Steady synthesis. Practiced ${Math.floor(2 + randNorm * 4)} hours with high presence.` 
        : `Day ${i}: Yet unwritten. Waiting for your footprint.`,
      hoursStudied: isPast ? Number((2 + randNorm * 4.5).toFixed(1)) : 0,
      habitsCompleted: isPast ? Math.floor(8 + randNorm * 6) : 0,
    });
  }
  return stars;
}
