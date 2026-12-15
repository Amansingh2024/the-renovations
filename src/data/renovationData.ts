export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'transforms'
  | 'solutions'
  | 'projects'
  | 'planner'
  | 'process'
  | 'contact'
  | 'admin';

export type ServiceId =
  | 'classroom_renovation'
  | 'building_construction'
  | 'modern_labs'
  | 'interior_designing'
  | 'outdoor_infrastructure'
  | 'architectural_planning';

export type InstitutionType =
  | 'Schools Only'
  | 'Schools & Colleges'
  | 'Coaching Institutes'
  | 'Educational Trusts';

export type SpaceId =
  | 'smart_classroom'
  | 'stem_lab'
  | 'washrooms'
  | 'library'
  | 'playground'
  | 'solar_green';

export interface ServiceItem {
  number: string;
  id: ServiceId;
  title: string;
  subtitle: string;
  items: string[];
  typicalDuration: string;
  zoneHint: string;
  mappedZone: SpaceId;
  image: string;
}

export interface TransformationCardItem {
  id: string;
  category: string;
  title: string;
  beforeSummary: string;
  afterSummary: string;
  changesList: string[];
  impactTag: string;
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProjectCase {
  id: string;
  schoolName: string;
  location: string;
  scopeBadge: string;
  duration: string;
  workCompleted: string[];
  feedback: string;
  principalName: string;
  beforeImage: string;
  afterImage: string;
}

export interface SchoolEnquiry {
  id: string;
  createdAt: string;
  schoolName: string;
  city: string;
  contactPerson: string;
  phoneOrEmail: string;
  institutionType: InstitutionType;
  developScope: string;
  customBudget: string;
  projectArea: string;
  additionalNotes: string;
  status: 'New' | 'In Discussion' | 'Planned' | 'Approved';
}

export const BRAND = {
  name: 'THE RENOVATIONS',
  slogan: 'Build. Renovate. Transform.',
  visionStatement: "Every school deserves its dream infrastructure, regardless of its budget.",
  heroHeadline: 'Your Dream School. Our Commitment to Build It.',
  heroDescription:
    'From renovating existing classrooms to building an entirely new school campus, we help educational institutions create inspiring, functional, and future-ready learning environments within their customized budgets.',
  secondaryHeadline: "Let's Build the School of Your Dreams.",
  secondaryTagline: 'Your Vision. Your Budget. Our Commitment.',
  whatsappNumber: '919800000000',
};

export const THREE_PROMISES = [
  {
    number: '01',
    title: "We understand your school's vision.",
    detail: 'Every institution has unique pedagogy, student culture, and growth goals.',
  },
  {
    number: '02',
    title: 'We design according to your available budget.',
    detail: 'Zero rigid price tags—we engineer the highest-impact spaces around your funds.',
  },
  {
    number: '03',
    title: 'We help transform that vision into reality.',
    detail: 'From 2D/3D concepts to turnkey execution timed smoothly with school breaks.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'classroom_renovation',
    title: 'Classroom Renovation',
    subtitle: 'Bright, ergonomic, acoustic learning rooms built for daily focus.',
    items: [
      'Classroom redesign',
      'Flooring and ceiling',
      'Painting and lighting',
      'Furniture and storage',
    ],
    typicalDuration: '15–30 Days',
    zoneHint: 'Main Academic Wing',
    mappedZone: 'smart_classroom',
    image: './images/classroom-after.jpg',
  },
  {
    number: '02',
    id: 'building_construction',
    title: 'School Building Construction',
    subtitle: 'Safe structural expansion from single blocks to full new campuses.',
    items: [
      'New school buildings',
      'Additional floors and blocks',
      'Structural planning',
      'Architectural coordination',
    ],
    typicalDuration: '3–6 Months',
    zoneHint: 'New Academic Block',
    mappedZone: 'washrooms',
    image: './images/school-paint.jpg',
  },
  {
    number: '03',
    id: 'modern_labs',
    title: 'Modern School Laboratories',
    subtitle: 'Future-ready Robotics, Computer, AI & Science labs with safety layouts.',
    items: [
      'Science laboratories',
      'Computer labs',
      'Robotics and AI labs',
      'STEM learning spaces',
    ],
    typicalDuration: '20–35 Days',
    zoneHint: 'STEM & Innovation Wing',
    mappedZone: 'stem_lab',
    image: './images/robotics-lab.jpg',
  },
  {
    number: '04',
    id: 'interior_designing',
    title: 'Interior Designing',
    subtitle: 'Welcoming reception halls, leadership offices, libraries & staff hubs.',
    items: [
      'Principal office',
      'Reception area',
      'Staff rooms',
      'Library and activity rooms',
    ],
    typicalDuration: '20–30 Days',
    zoneHint: 'Library & Admin Pavilion',
    mappedZone: 'library',
    image: './images/school-library.jpg',
  },
  {
    number: '05',
    id: 'outdoor_infrastructure',
    title: 'Outdoor Infrastructure',
    subtitle: 'Safe sports turf, grand entrance gates, greenery & perimeter security.',
    items: [
      'Playgrounds',
      'School boundary and entrance',
      'Landscaping',
      'Sports facilities',
    ],
    typicalDuration: '18–30 Days',
    zoneHint: 'Courtyard & Sports Turf',
    mappedZone: 'playground',
    image: './images/outdoor-after.jpg',
  },
  {
    number: '06',
    id: 'architectural_planning',
    title: 'Architectural Planning',
    subtitle: 'Visualize every square foot in 2D & 3D before breaking ground.',
    items: [
      'School layouts',
      '2D floor plans',
      '3D visualization',
      'Customized infrastructure planning',
    ],
    typicalDuration: '7–14 Days',
    zoneHint: 'Solar & Master Plan',
    mappedZone: 'solar_green',
    image: './images/computer-lab.jpg',
  },
];

export const SCHOOL_TRANSFORMATIONS: TransformationCardItem[] = [
  {
    id: 'tr-classroom',
    category: 'Learning Spaces',
    title: 'Smart Classroom Makeover',
    beforeSummary: 'Dull walls, flickering lights & cramped iron benches',
    afterSummary: 'Acoustic ceilings, ergonomic desks & interactive walls',
    changesList: [
      'Zero-VOC washable wall painting',
      'Glare-free 4000K LED + acoustic ceiling',
      'Ergonomic student desks & bag lockers',
      'Smart board & clean wiring channels',
    ],
    impactTag: 'Higher Student Focus',
    image: './images/classroom-after.jpg',
  },
  {
    id: 'tr-robotics',
    category: 'Innovation Wing',
    title: 'Robotics & AI Lab',
    beforeSummary: 'Unused storage room or outdated hall',
    afterSummary: 'Modular maker benches, 3D printing bay & glass corridor',
    changesList: [
      'Anti-static flooring & safe 24V power drops',
      'Modular robotics & soldering workstations',
      'Glass showcase corridor for parent tours',
      'Dedicated kit storage & display wall',
    ],
    impactTag: 'Future-Ready STEM',
    image: './images/robotics-lab.jpg',
  },
  {
    id: 'tr-computer',
    category: 'Digital Infrastructure',
    title: 'Modern Computer Lab',
    beforeSummary: 'Tangled cables, overheating & rigid desks',
    afterSummary: 'Ergonomic rows, concealed power & acoustic comfort',
    changesList: [
      'Concealed floor/desk cable trunking',
      'Ergonomic dual-tone workstations',
      'Ventilation & glare-free screen lighting',
      'Teacher central control & projector setup',
    ],
    impactTag: 'Clean Digital Hub',
    image: './images/computer-lab.jpg',
  },
  {
    id: 'tr-paint',
    category: 'Exterior & Identity',
    title: 'School Painting & Facade',
    beforeSummary: 'Faded, damp exterior plaster & plain walls',
    afterSummary: 'Weatherproof Navy, White & Orange geometric identity',
    changesList: [
      'Crack-filling & waterproof exterior primer',
      'Custom school-colour geometric facade paint',
      'Illuminated school entrance & signage',
      'Corridor murals & motivational wall graphics',
    ],
    impactTag: 'Instant First Impression',
    image: './images/school-paint.jpg',
  },
  {
    id: 'tr-science',
    category: 'Practical Labs',
    title: 'Physics, Chem & Bio Labs',
    beforeSummary: 'Corroded wooden counters & poor exhaust',
    afterSummary: 'Chemical-resistant tops, fume exhaust & safety showers',
    changesList: [
      'Granite/epoxy chemical-resistant benches',
      'Gas, water & drainage safety lines',
      'Proper exhaust & emergency eyewash station',
      'Lockable glass reagent cabinets',
    ],
    impactTag: 'Certified Lab Safety',
    image: './images/lab-after.jpg',
  },
  {
    id: 'tr-library',
    category: 'Culture & Admin',
    title: 'Library, Reception & Offices',
    beforeSummary: 'Cluttered front desk & dark reading shelves',
    afterSummary: 'Warm oak amphitheater library & welcoming reception',
    changesList: [
      'Tiered wooden reading steps & cozy pods',
      'Custom parent-welcoming reception lounge',
      'Executive Principal office & staff rooms',
      'Colourful pre-primary activity corners',
    ],
    impactTag: 'Warm Campus Pride',
    image: './images/school-library.jpg',
  },
  {
    id: 'tr-outdoor',
    category: 'Sports & Grounds',
    title: 'Playground, Turf & Boundary',
    beforeSummary: 'Muddy uneven yard & broken boundary wall',
    afterSummary: 'Injury-safe synthetic court, shade trees & grand gate',
    changesList: [
      'Shock-absorbent EPDM / synthetic sports court',
      'High-strength boundary wall & security gate',
      'Shaded assembly area & seating planters',
      'Proper monsoon rainwater drainage',
    ],
    impactTag: 'Safe Active Play',
    image: './images/outdoor-after.jpg',
  },
  {
    id: 'tr-hygiene',
    category: 'Health & Sustainability',
    title: 'Washrooms, Ramps & Solar',
    beforeSummary: 'Leaky plumbing, dark washrooms & high power bills',
    afterSummary: 'Touchless hygienic blocks, 1:12 ramps & rooftop solar',
    changesList: [
      'Antibacterial anti-skid tiles & cross-ventilation',
      'Touchless taps & RO drinking water station',
      'Wheelchair-friendly ramps & accessible stalls',
      'Solar roof panels & rainwater harvesting',
    ],
    impactTag: 'Healthy Eco Campus',
    image: './images/school-paint.jpg',
  },
];

export const BUDGET_OPTIONS = [
  'Custom / Flexible Budget (Discuss with Team)',
  'Compact Starter Budget',
  'Mid-Scale Wing Upgrade',
  'Full Campus Expansion Budget',
  'Phased Multi-Term Budget',
];

export const AREA_OPTIONS = [
  'Under 5,000 sq. ft.',
  '5,000–10,000 sq. ft.',
  '10,000–25,000 sq. ft.',
  '25,000+ sq. ft.',
];

export const INSTITUTION_SOLUTIONS = [
  {
    title: 'K-12 & Primary Schools',
    tag: 'Holiday-Synced Execution',
    desc: 'Child-safe zero-VOC classrooms, colourful activity corners, hygienic washrooms, and play-safe EPDM grounds built during summer/winter breaks.',
    highlights: ['Safety-code compliant', 'Phased execution', 'Turnkey furniture'],
  },
  {
    title: 'Colleges & Higher Ed',
    tag: 'High-Capacity Campuses',
    desc: 'Acoustic lecture halls, research laboratories, modern seminar rooms, and landscaped student plazas designed for high daily footfall.',
    highlights: ['Modular lecture seating', 'High-load lab wiring', 'Campus master planning'],
  },
  {
    title: 'Coaching & STEM Academies',
    tag: 'Fast-Track Fit-Outs',
    desc: 'Smart classroom bays, bright reception lobbies, acoustic partitions, and high-visibility exterior facades delivered on rapid schedules.',
    highlights: ['Rapid turnaround', 'Acoustic isolation', 'Brand-aligned interiors'],
  },
  {
    title: 'Trust & Budget-Aided Schools',
    tag: 'Value-Engineered Impact',
    desc: 'Maximum infrastructure value using durable materials, solar energy savings, and ready-to-share CSR/alumni sponsorship proposals.',
    highlights: ['Zero rigid packages', 'Solar power savings', 'CSR proposal ready'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand the School',
    description:
      'Collect school requirements, photographs, site dimensions, and existing infrastructure details.',
    deliverable: 'Site Audit & Vision Brief',
  },
  {
    step: '02',
    title: 'Budget Discussion',
    description:
      "Understand the school's financial capacity, phasing options, and highest-priority spaces.",
    deliverable: 'Custom Budget Alignment',
  },
  {
    step: '03',
    title: 'Design & Planning',
    description:
      'Prepare suitable campus layouts, 2D floor plans, material boards, and 3D visualizations.',
    deliverable: '2D Plans + 3D Walkthrough',
  },
  {
    step: '04',
    title: 'Quotation & Approval',
    description:
      'Share a transparent custom estimate, material specifications, and holiday-aligned timeline.',
    deliverable: 'Custom Scope & Schedule',
  },
  {
    step: '05',
    title: 'Execution & Delivery',
    description:
      'Complete the approved renovation or construction work with qualified civil & interior engineers.',
    deliverable: 'Turnkey Handover & Warranty',
  },
];

export const PROJECT_GALLERY: ProjectCase[] = [
  {
    id: 'proj-1',
    schoolName: 'A.M. Heritage Public School',
    location: 'Jaipur, Rajasthan',
    scopeBadge: 'Custom-Budget Classroom Wing',
    duration: '34 Days (Summer Break)',
    workCompleted: [
      '6 Classrooms redesigned & painted',
      'Acoustic ceiling & 4000K LED lighting',
      'Anti-skid vinyl flooring & storage lockers',
    ],
    feedback:
      '"The Renovations respected our exact sanctioned budget and handed over six bright, modern classrooms before the new term reopened."',
    principalName: 'Mrs. Meenakshi Sharma, Principal',
    beforeImage: './images/classroom-before.jpg',
    afterImage: './images/classroom-after.jpg',
  },
  {
    id: 'proj-2',
    schoolName: 'Sunrise Senior Secondary School',
    location: 'Pune, Maharashtra',
    scopeBadge: 'Robotics, AI & Science Hub',
    duration: '28 Days',
    workCompleted: [
      'Robotics, AI & Composite Science Lab',
      'Glass partition innovation corridor',
      'Certified power & safety stations',
    ],
    feedback:
      '"Parents were amazed during admissions. Our old unused hall became our strongest STEM showcase without exceeding our trust budget."',
    principalName: 'Mr. Rajesh Deshmukh, Trustee',
    beforeImage: './images/lab-before.jpg',
    afterImage: './images/robotics-lab.jpg',
  },
  {
    id: 'proj-3',
    schoolName: 'Springdays Academy Campus',
    location: 'Vellore, Tamil Nadu',
    scopeBadge: 'Facade Paint & Sports Campus',
    duration: '42 Days',
    workCompleted: [
      'New facade paint, boundary wall & entrance arch',
      'Multi-sport green court & landscaping',
      'Reception & Library interior upgrade',
    ],
    feedback:
      '"From 3D visualization to final execution, every material matched what was promised in our consultation meeting."',
    principalName: 'Dr. Kavitha Nair, Director',
    beforeImage: './images/outdoor-before.jpg',
    afterImage: './images/outdoor-after.jpg',
  },
];

export const SEED_ENQUIRIES: SchoolEnquiry[] = [
  {
    id: 'ENQ-1042',
    createdAt: '2026-12-12',
    schoolName: 'Navjyoti International Academy',
    city: 'Lucknow, UP',
    contactPerson: 'Anil Verma (Principal)',
    phoneOrEmail: '+91 98112 44019',
    institutionType: 'Schools Only',
    developScope: 'Classroom Renovation & Wall Painting',
    customBudget: 'Tailored Trust Budget (Phased)',
    projectArea: '5,000–10,000 sq. ft.',
    additionalNotes: '8 classrooms + smart boards + exterior paint before April session.',
    status: 'Planned',
  },
  {
    id: 'ENQ-1043',
    createdAt: '2026-12-14',
    schoolName: 'St. Jude Educational Trust',
    city: 'Indore, MP',
    contactPerson: 'Fr. Thomas Mathew',
    phoneOrEmail: 'trust@stjudeindore.edu',
    institutionType: 'Schools & Colleges',
    developScope: 'Robotics, AI & Computer Lab',
    customBudget: 'Custom Sanctioned Grant',
    projectArea: '10,000–25,000 sq. ft.',
    additionalNotes: 'Robotics & AI lab + 40-seat computer lab on 2nd floor.',
    status: 'In Discussion',
  },
  {
    id: 'ENQ-1044',
    createdAt: '2026-12-15',
    schoolName: 'Apex Scholars Coaching Hub',
    city: 'Kota, Rajasthan',
    contactPerson: 'Rohan Kulkarni',
    phoneOrEmail: '+91 97654 22108',
    institutionType: 'Coaching Institutes',
    developScope: 'Interior Designing & Library',
    customBudget: 'Compact Starter Budget',
    projectArea: 'Under 5,000 sq. ft.',
    additionalNotes: 'Reception, counselling cabins, and acoustic study library.',
    status: 'New',
  },
];
