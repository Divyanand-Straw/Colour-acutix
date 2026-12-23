export type ProductSlug =
  | 'ferticare'
  | 'gympad'
  | 'aculabs'
  | 'motorconsult'
  | 'boxcare'
  | 'thai-seyali'
  | 'acucare';

export interface ProductValueProp {
  number?: string;
  title: string;
  description: string;
}

export interface ProductModule {
  number: string;
  title: string;
  description: string;
  bullets?: string[];
}

export interface ProductRole {
  role: string;
  description: string;
}

export interface ProductWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductLandingData {
  slug: ProductSlug;
  name: string;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  themeColor: 'rose' | 'blue' | 'cyan' | 'amber' | 'purple' | 'emerald';
  deviceVariant: 'laptop' | 'tablet';
  image: string;
  imageFit?: 'cover' | 'contain';
  wideScreen?: boolean;
  statusBadge?: string;
  applicationCategory?: string;
  operatingSystem?: string;
  distinctionNote?: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    descriptions: string[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  valueProposition: {
    heading: string;
    items: ProductValueProp[];
  };
  overview: {
    heading: string;
    paragraphs: string[];
    supportingStatement?: string;
    highlights: string[];
  };
  modules: {
    heading: string;
    items: ProductModule[];
  };
  roles: {
    heading: string;
    items: ProductRole[];
  };
  specialSection:
    | {
        kind: 'bullets';
        heading: string;
        intro?: string;
        bullets: string[];
        note?: string;
      }
    | {
        kind: 'workflow';
        heading: string;
        intro?: string;
        steps: ProductWorkflowStep[];
      };
  secondarySpecialSection?:
    | {
        kind: 'bullets';
        heading: string;
        intro?: string;
        bullets: string[];
        note?: string;
      }
    | {
        kind: 'workflow';
        heading: string;
        intro?: string;
        steps: ProductWorkflowStep[];
      };
  faqs: {
    heading: string;
    items: ProductFAQ[];
  };
  finalCta: {
    headline: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}

export const PRODUCTS_LANDING_DATA: Record<ProductSlug, ProductLandingData> = {
  ferticare: {
    slug: 'ferticare',
    name: 'FertiCare',
    seoTitle: 'FertiCare – Fertility Centre Management Platform | Acutix',
    seoDescription:
      'Complete fertility centre management software connecting patient administration, IVF/ICSI/IUI treatments, embryology laboratories, operation theatres, and multi-branch financials.',
    canonicalPath: '/products/ferticare',
    themeColor: 'rose',
    deviceVariant: 'laptop',
    image: '/images/products/ferticare.jpg',
    imageFit: 'contain',
    wideScreen: true,
    hero: {
      eyebrow: 'FERTILITY CENTRE MANAGEMENT PLATFORM',
      headline:
        'Complete Fertility Centre Management Software for Connected Clinical Operations',
      descriptions: [
        'FertiCare is an integrated fertility centre management platform that brings patient administration, fertility treatment workflows, inpatient management, IVF laboratory operations, operation theatres and financial management together in one connected ecosystem.',
        'Designed to simplify complex fertility centre operations, FertiCare helps healthcare teams maintain organised records, coordinate departments and gain better operational visibility.',
      ],
      primaryCta: {
        label: 'Book a Demo',
        href: '/contact?subject=FertiCare%20Demo',
      },
      secondaryCta: {
        label: 'Explore Features',
        href: '#modules',
      },
    },
    valueProposition: {
      heading: 'Everything Your Fertility Centre Needs. Connected in One Platform.',
      items: [
        {
          number: '01',
          title: 'Unified Patient Management',
          description:
            'Bring patient registration, clinical records, appointments and billing into one organised environment.',
        },
        {
          number: '02',
          title: 'Connected Clinical Operations',
          description:
            'Coordinate fertility treatments, inpatient workflows, IVF laboratories and operation theatres through specialised modules.',
        },
        {
          number: '03',
          title: 'Institutional Control',
          description:
            'Improve visibility into branch operations, pharmacy activities, financial performance and institutional reporting.',
        },
      ],
    },
    overview: {
      heading: 'One Platform. Multiple Connected Workflows.',
      paragraphs: [
        'Running a fertility centre involves multiple departments and specialised processes. FertiCare connects administrative, clinical, laboratory and financial workflows through a centralised management platform.',
        'Front-office teams, fertility specialists, embryologists, operation theatre staff, pharmacy personnel and administrators operate within one connected operational ecosystem—reducing manual handoffs and keeping patient journeys transparent from consultation to procedure and billing.',
      ],
      supportingStatement:
        'Connected departments, organised clinical records, and clear operational oversight.',
      highlights: [
        'Patient Administration & Billing',
        'IVF, ICSI, IUI & OI Workflows',
        'Digital Embryology & Andrology',
        'OT, Day-Care & Multi-Branch Reporting',
      ],
    },
    modules: {
      heading: 'Powerful Modules Built for Fertility Centre Operations',
      items: [
        {
          number: '01',
          title: 'Patient Care & Administration',
          description:
            'Patient registration, unique patient identification, clinical dashboards, appointment scheduling, automated WhatsApp reminders, discharge summaries and consultation, scan, procedure and injection billing.',
        },
        {
          number: '02',
          title: 'Inpatient Management',
          description:
            'Patient admissions, live bed occupancy, ward and recovery-bed tracking, reservations, patient transfers, inpatient billing, treatment packages, additional charges, outstanding balances and ALOS reports.',
        },
        {
          number: '03',
          title: 'Fertility Treatment Management',
          description:
            'Specialised workflows for IVF, ICSI, IUI and ovulation induction, treatment progression tracking, fertility packages, add-on services and fertility analytics.',
        },
        {
          number: '04',
          title: 'IVF Laboratory & Embryology',
          description:
            'Digital embryology registers, andrology records, embryo tracking, cryopreservation management and standardised patient reports.',
        },
        {
          number: '05',
          title: 'Operation Theatre Management',
          description:
            'OT scheduling, daily OT lists, theatre availability, ongoing case tracking, staff coordination, barcode generation, outsourced samples, NABH-related reports and payout management.',
        },
        {
          number: '06',
          title: 'Procedure & Day-Care Management',
          description:
            'In-house and external procedure scheduling, patient lists, external facility management, referral tracking, Cervical Cerclage and D&C workflows, fee tracking and discharge documentation.',
        },
        {
          number: '07',
          title: 'Pharmacy & Financial Management',
          description:
            'Drug inventory, pharmacy operations, service-wise billing, concessions, treatment packages and outstanding balance monitoring.',
        },
        {
          number: '08',
          title: 'Reporting & Analytics',
          description:
            'Pharmacy reports, billing reports, doctor earnings, ALOS, OT, NABH, embryology, andrology and fertility analytics, with visual charts and downloadable reports.',
        },
      ],
    },
    roles: {
      heading: 'Built Around the People Who Run Your Centre',
      items: [
        {
          role: 'Centre Administrators',
          description:
            'Oversee branch-based logins, multi-branch access control, user permissions, institutional configurations and system audit trails.',
        },
        {
          role: 'Fertility Specialists',
          description:
            'Manage IVF, ICSI, IUI and ovulation induction cycles, track treatment progression, review fertility analytics and coordinate lab procedures.',
        },
        {
          role: 'Doctors and Consultants',
          description:
            'Access clinical dashboards, review patient histories, schedule procedures such as Cervical Cerclage and D&C, and track consultation and payout records.',
        },
        {
          role: 'Embryologists and Laboratory Teams',
          description:
            'Maintain digital embryology registers, record andrology data, track embryos and cryopreservation logs, and generate standardised patient reports.',
        },
        {
          role: 'Front-Office and Administrative Teams',
          description:
            'Handle patient registration, unique patient IDs, appointment scheduling, WhatsApp reminders, admissions, bed reservations and service-wise billing.',
        },
        {
          role: 'Centre Management',
          description:
            'Monitor consolidated financial and operational reporting, doctor earnings, ALOS metrics, pharmacy inventory, NABH reports and multi-branch performance.',
        },
      ],
    },
    specialSection: {
      kind: 'bullets',
      heading: 'Manage Multiple Locations with Centralised Visibility',
      intro:
        'FertiCare supports organisations operating across multiple fertility centre locations with location-specific access control and coordinated institutional oversight:',
      bullets: [
        'Branch-based logins',
        'Multi-branch access control',
        'Consolidated financial and operational reporting',
        'Complete system audit trails',
      ],
      note: 'Coordinate clinical standards across every centre while keeping branch data scoped to authorised teams.',
    },
    faqs: {
      heading: 'Frequently Asked Questions About FertiCare',
      items: [
        {
          question: 'What is FertiCare fertility centre management software?',
          answer:
            'FertiCare is an integrated platform designed to manage fertility centre administration, patient records, fertility treatments, inpatient operations, IVF laboratories, operation theatres and financial workflows.',
        },
        {
          question: 'How does FertiCare support IVF and embryology laboratories?',
          answer:
            'It provides dedicated digital embryology and andrology workflows, including laboratory registers, embryo tracking and cryopreservation records.',
        },
        {
          question: 'Can FertiCare manage multiple fertility centre branches?',
          answer:
            'Yes. It supports branch-based logins, access controls and consolidated financial and operational reporting.',
        },
        {
          question: 'Does FertiCare support different fertility treatments?',
          answer:
            'It includes specialised workflows for IVF, ICSI, IUI and ovulation induction, along with treatment progression tracking.',
        },
        {
          question: 'Can FertiCare manage inpatient and operation theatre activities?',
          answer:
            'Yes. It provides inpatient management, bed tracking, OT scheduling, procedure coordination and related reporting capabilities.',
        },
      ],
    },
    finalCta: {
      headline: 'Bring Every Fertility Centre Workflow Together.',
      description:
        'Move towards connected fertility centre operations with FertiCare. Simplify administration, coordinate clinical departments and gain greater visibility across your institution.',
      primaryCta: {
        label: 'Schedule a Demo',
        href: '/contact?subject=FertiCare%20Demo',
      },
      secondaryCta: {
        label: 'Contact Our Team',
        href: '/contact',
      },
    },
  },

  gympad: {
    slug: 'gympad',
    name: 'GymPad',
    seoTitle: 'GymPad – Complete Gym & Fitness Management Software | Acutix',
    seoDescription:
      'GymPad is an integrated gym and fitness management platform connecting member registration, trainer scheduling, session bookings, workout planning, diet plans and membership administration.',
    canonicalPath: '/products/gympad',
    themeColor: 'blue',
    deviceVariant: 'tablet',
    image: '/fithub.png',
    hero: {
      eyebrow: 'FITNESS & GYM MANAGEMENT PLATFORM',
      headline: 'GymPad – Complete Gym & Fitness Management Software',
      descriptions: [
        'GymPad is an integrated gym management platform that connects member registration, trainer scheduling, session bookings, personalised workout planning, diet management and membership administration in one centralised ecosystem.',
        'By replacing manual tracking and disconnected scheduling processes with organised digital workflows, GymPad helps fitness facilities simplify daily operations, improve trainer coordination and deliver a more structured fitness experience.',
      ],
      primaryCta: {
        label: 'Book a Demo',
        href: '/contact?subject=GymPad%20Demo',
      },
      secondaryCta: {
        label: 'Explore Features',
        href: '#modules',
      },
    },
    valueProposition: {
      heading: 'Everything Your Fitness Facility Needs. Connected in One Platform.',
      items: [
        {
          number: '01',
          title: 'Simplified Scheduling',
          description:
            'Replace manual appointment tracking and scattered calendars with structured session requests and trainer scheduling to reduce overlapping bookings and missed appointments.',
        },
        {
          number: '02',
          title: 'Better Trainer Productivity',
          description:
            'Enable trainers to manage up to three trainees per session while organising personalised workout routines and diet plans through dedicated coaching workflows.',
        },
        {
          number: '03',
          title: 'Connected Member Management',
          description:
            'Bring member profiles, membership plans, trainer assignments, session activity and fitness information together to improve operational visibility and member experience.',
        },
      ],
    },
    overview: {
      heading: 'Simplify the Way You Manage Your Fitness Business',
      paragraphs: [
        'Running a fitness facility requires effective coordination between members, trainers, schedules, memberships and personalised fitness programmes.',
        'GymPad brings these essential activities together through a centralised management platform with dedicated user roles, structured booking workflows, trainer management and member progress tracking.',
        'From member onboarding to daily training activities, GymPad helps fitness facilities organise their operations within one connected environment.',
      ],
      supportingStatement:
        'Organised training schedules, personalised coaching plans, and clear member progress visibility.',
      highlights: [
        'Digital Member Onboarding',
        'Up to 3 Trainees Per Session',
        'Personalised Workout & Diet Plans',
        'Weight, BMI & Attendance Logs',
      ],
    },
    modules: {
      heading: 'Powerful Features Designed for Modern Fitness Facilities',
      items: [
        {
          number: '01',
          title: 'Member Registration & Profile Management',
          description:
            'Simplify member onboarding through digital registration and centralised member profiles. Maintain membership status and fitness information, including weight, BMI and attendance history, giving trainers and members an organised view of individual fitness journeys.',
        },
        {
          number: '02',
          title: 'Trainer & Session Management',
          description:
            'Manage trainer profiles, availability, trainee assignments and daily session schedules through dedicated management workflows. Support trainers in managing up to three trainees per session while maintaining organised training schedules.',
        },
        {
          number: '03',
          title: 'Session Booking & Scheduling',
          description:
            'Replace manual appointment tracking with a structured session request and booking process. Allow members to request training sessions while helping trainers organise availability and avoid overlapping appointments.',
        },
        {
          number: '04',
          title: 'Personalised Workout Planning',
          description:
            'Allow trainers to create, customise and assign individual workout routines according to each trainee’s fitness goals. Keep assigned workout plans accessible to members for consistent training.',
        },
        {
          number: '05',
          title: 'Diet & Nutrition Planning',
          description:
            'Support personalised fitness coaching through trainer-created diet plans. Allow members to access their assigned nutrition plans alongside their workout routines.',
        },
        {
          number: '06',
          title: 'Membership Plan Management',
          description:
            'Centralise membership administration through organised membership plans and tiers. Help administrators manage member subscriptions and monitor active membership statuses.',
        },
        {
          number: '07',
          title: 'Member Activity & Progress Tracking',
          description:
            'Maintain fitness-related information such as weight, BMI, attendance and recent workout activity. Give members and trainers better visibility into training activities and fitness progress.',
        },
        {
          number: '08',
          title: 'Administrative & User Management',
          description:
            'Provide administrators with centralised management of trainers, members, membership plans, user access and facility operations. Support dedicated workflows for administrators, trainers and members.',
        },
      ],
    },
    roles: {
      heading: 'One Platform. Three Essential User Experiences.',
      items: [
        {
          role: 'Gym Administrators & Owners',
          description:
            'Manage trainer profiles, membership plans, member registrations, user access and overall gym operations through centralised administration.',
        },
        {
          role: 'Personal Trainers & Coaches',
          description:
            'Manage trainee assignments, handle session requests, organise up to three trainees per session and create personalised workout and diet plans.',
        },
        {
          role: 'Gym Members & Trainees',
          description:
            'Register on the platform, request training sessions, access assigned workout and diet plans, and monitor personal fitness information such as weight, BMI and attendance.',
        },
      ],
    },
    specialSection: {
      kind: 'bullets',
      heading: 'Bring Members, Trainers and Management Together',
      intro:
        'GymPad connects the key activities of a fitness facility through an organised digital workflow that reduces manual coordination and improves everyday facility management:',
      bullets: [
        'Member registration and profile management',
        'Trainer assignments and availability',
        'Structured session requests and scheduling',
        'Personalised workout and diet plans',
        'Membership administration',
        'Member activity and progress visibility',
      ],
    },
    faqs: {
      heading: 'Frequently Asked Questions About GymPad',
      items: [
        {
          question: 'What is GymPad gym management software?',
          answer:
            'GymPad is a gym and fitness management platform designed to organise member registration, trainer scheduling, session bookings, workout planning, diet management and membership administration.',
        },
        {
          question: 'How does GymPad prevent trainer scheduling conflicts?',
          answer:
            'GymPad uses structured session requests and trainer scheduling workflows to organise session availability and help prevent overlapping appointments.',
        },
        {
          question: 'How many trainees can a trainer manage in one session?',
          answer:
            'GymPad supports trainers in managing up to three trainees per session.',
        },
        {
          question: 'Can trainers create personalised workout and diet plans?',
          answer:
            'Yes. Trainers can create and customise workout routines and diet plans for their assigned trainees according to their fitness goals.',
        },
        {
          question: 'How can gym members book training sessions through GymPad?',
          answer:
            'Members can submit training session requests through the platform, helping trainers organise and manage their schedules.',
        },
        {
          question: 'Can gym administrators manage trainers and membership plans?',
          answer:
            'Yes. GymPad provides centralised administrative workflows for managing trainers, members, membership plans and user access.',
        },
        {
          question: 'Can members track their fitness progress through GymPad?',
          answer:
            'Members’ fitness information, including weight, BMI, attendance and recent workout activity, can be maintained to provide visibility into their fitness journey.',
        },
      ],
    },
    finalCta: {
      headline: 'Manage Your Fitness Business. Empower Every Member.',
      description:
        'Bring your trainers, members, memberships and daily fitness operations together with GymPad. Create a more organised training environment through connected gym management workflows.',
      primaryCta: {
        label: 'Schedule a Product Demo',
        href: '/contact?subject=GymPad%20Demo',
      },
      secondaryCta: {
        label: 'Contact Our Team',
        href: '/contact',
      },
    },
  },

  aculabs: {
    slug: 'aculabs',
    name: 'AcuLabs',
    seoTitle: 'AcuLabs – Laboratory Management Platform | Acutix',
    seoDescription:
      'AcuLabs is an integrated laboratory management platform connecting patient registration, test orders, sample tracking, result entry, report verification and billing.',
    canonicalPath: '/products/aculabs',
    themeColor: 'cyan',
    deviceVariant: 'laptop',
    image: '/images/services/data_analytics.png',
    hero: {
      eyebrow: 'LABORATORY MANAGEMENT PLATFORM',
      headline: 'AcuLabs – From Sample Collection to Verified Reports. One Connected Laboratory.',
      descriptions: [
        'AcuLabs is an integrated laboratory management platform that connects patient registration, test orders, sample tracking, result entry, report verification and billing within one centralised ecosystem.',
        'By bringing essential laboratory processes together, AcuLabs helps laboratories reduce manual coordination, organise testing workflows and maintain better visibility throughout the reporting process.',
      ],
      primaryCta: {
        label: 'Book a Demo',
        href: '/contact?subject=AcuLabs%20Demo',
      },
      secondaryCta: {
        label: 'Explore Platform',
        href: '#modules',
      },
    },
    valueProposition: {
      heading: 'A Smarter, More Organised Way to Manage Laboratory Operations',
      items: [
        {
          number: '01',
          title: 'Complete Test Visibility',
          description:
            'Track laboratory tests throughout their lifecycle, from order creation and sample collection to result entry and final report generation.',
        },
        {
          number: '02',
          title: 'Structured Reporting Workflows',
          description:
            'Organise result entry, report review and verification through structured workflows that support accuracy and controlled report approval.',
        },
        {
          number: '03',
          title: 'Connected Laboratory Operations',
          description:
            'Bring patient information, test catalogues, samples, billing and reports together in one organised platform.',
        },
      ],
    },
    overview: {
      heading: 'Your Laboratory. One Connected Management Platform.',
      paragraphs: [
        'Running a laboratory involves coordinating multiple activities, including patient registration, test ordering, sample collection, laboratory processing, result entry and report verification.',
        'AcuLabs brings these activities together through a centralised laboratory management platform.',
        'From the moment a patient registers to the completion of a verified laboratory report, the platform helps teams manage essential processes through connected workflows rather than disconnected systems.',
      ],
      supportingStatement:
        'One platform. Connected processes. Better laboratory management.',
      highlights: [
        'Patient & Test Order Records',
        'Centralised Test Catalogue',
        'Structured Review & Verification',
        'Connected Billing & History',
      ],
    },
    modules: {
      heading: 'Everything Your Laboratory Needs to Operate Efficiently',
      items: [
        {
          number: '01',
          title: 'Patient Management',
          description:
            'Register patients, maintain patient information and access laboratory history through organised digital records. Keep patient details accessible throughout the testing and reporting workflow.',
        },
        {
          number: '02',
          title: 'Test Catalogue Management',
          description:
            'Organise available laboratory tests, maintain test details and manage their associated charges through a centralised test catalogue.',
        },
        {
          number: '03',
          title: 'Test Order Management',
          description:
            'Create laboratory test requests and monitor their progress throughout the testing lifecycle. Maintain organised test orders and improve visibility into pending and completed activities.',
        },
        {
          number: '04',
          title: 'Sample Management',
          description:
            'Manage sample collection and monitor sample processing stages through structured sample management workflows.',
        },
        {
          number: '05',
          title: 'Result Entry & Management',
          description:
            'Enter laboratory test results using structured report templates. Maintain organised result records and support consistent documentation across laboratory activities.',
        },
        {
          number: '06',
          title: 'Report Review & Verification',
          description:
            'Provide structured review and verification workflows to ensure reports are checked and approved before final release.',
        },
        {
          number: '07',
          title: 'Report Generation',
          description:
            'Generate professional laboratory reports and provide access to completed patient reports through organised reporting workflows.',
        },
        {
          number: '08',
          title: 'Billing & Payments',
          description:
            'Manage test charges, patient billing and payment records alongside laboratory operations, keeping financial activities connected to test management.',
        },
        {
          number: '09',
          title: 'Dashboard & History',
          description:
            'Access an overview of laboratory activities and retrieve previous test records and reports through centralised dashboards and history management.',
        },
      ],
    },
    roles: {
      heading: 'Designed Around Every Role in Your Laboratory',
      items: [
        {
          role: 'Laboratory Administrators',
          description:
            'Manage laboratory operations, user access, test catalogues and overall platform activities.',
        },
        {
          role: 'Reception & Front-Office Teams',
          description:
            'Handle patient registration, create test orders and manage billing activities.',
        },
        {
          role: 'Laboratory Technicians',
          description:
            'Manage samples, perform assigned laboratory tests and enter test results through structured workflows.',
        },
        {
          role: 'Reviewing Professionals',
          description:
            'Review laboratory results, verify reports and approve them for final release.',
        },
        {
          role: 'Laboratory Management',
          description:
            'Monitor laboratory operations, track activities and maintain visibility across different operational processes.',
        },
      ],
    },
    specialSection: {
      kind: 'workflow',
      heading: 'Follow Every Test Through Its Complete Journey',
      intro:
        'See how AcuLabs connects every laboratory stage—from patient registration through verified report release and billing.',
      steps: [
        {
          step: '01',
          title: 'Patient Registration',
          description: 'Register patients and maintain their information.',
        },
        {
          step: '02',
          title: 'Test Ordering',
          description: 'Create and manage laboratory test requests.',
        },
        {
          step: '03',
          title: 'Sample Collection',
          description: 'Record and monitor collected samples.',
        },
        {
          step: '04',
          title: 'Result Entry',
          description: 'Enter test results using structured templates.',
        },
        {
          step: '05',
          title: 'Review & Verification',
          description: 'Review results and approve reports before release.',
        },
        {
          step: '06',
          title: 'Report Generation',
          description: 'Generate and provide access to completed laboratory reports.',
        },
        {
          step: '07',
          title: 'Billing Management',
          description: 'Manage associated test charges and payment records.',
        },
      ],
    },
    faqs: {
      heading: 'Frequently Asked Questions About AcuLabs',
      items: [
        {
          question: 'What is AcuLabs?',
          answer:
            'AcuLabs is a laboratory management platform designed to organise patient registration, test orders, sample management, result entry, report verification, report generation and billing.',
        },
        {
          question: 'Can AcuLabs manage the complete laboratory testing workflow?',
          answer:
            'Yes. AcuLabs connects key laboratory processes, from patient registration and test ordering to sample tracking, result entry and final report generation.',
        },
        {
          question: 'Can laboratory reports be reviewed before release?',
          answer:
            'Yes. AcuLabs includes structured report review and verification workflows to support checking and approval before final report release.',
        },
        {
          question: 'Can we manage different laboratory tests?',
          answer:
            'Yes. AcuLabs provides test catalogue management to organise available laboratory tests, their details and associated charges.',
        },
        {
          question: 'Does AcuLabs support laboratory report generation?',
          answer:
            'Yes. The platform supports professional laboratory report generation and access to completed patient reports.',
        },
        {
          question: 'Can we manage billing within the platform?',
          answer:
            'Yes. AcuLabs includes billing and payment management for test charges, patient bills and payment records.',
        },
        {
          question: 'Can different laboratory staff members have different access?',
          answer:
            'AcuLabs supports dedicated workflows for administrators, reception teams, laboratory technicians, reviewing professionals and laboratory management.',
        },
      ],
    },
    finalCta: {
      headline: 'Bring Your Entire Laboratory Workflow Together with AcuLabs.',
      description:
        'Simplify laboratory operations, organise testing workflows and manage reports with greater visibility through one connected laboratory management platform.',
      primaryCta: {
        label: 'Schedule a Product Demo',
        href: '/contact?subject=AcuLabs%20Demo',
      },
      secondaryCta: {
        label: 'Contact Our Team',
        href: '/contact',
      },
    },
  },

  motorconsult: {
    slug: 'motorconsult',
    name: 'MotorConsult',
    seoTitle: 'MotorConsult – Motor Insurance Management Platform | Acutix',
    seoDescription:
      'MotorConsult is a motor insurance management platform currently in development to centralise customer records, policy administration, renewal monitoring, claims tracking and commission management.',
    canonicalPath: '/products/motorconsult',
    themeColor: 'amber',
    deviceVariant: 'tablet',
    image: '/02.jpg',
    statusBadge: 'Currently in Development',
    hero: {
      eyebrow: 'MOTOR INSURANCE MANAGEMENT PLATFORM',
      headline: 'MotorConsult – Complete Motor Insurance Management Software',
      descriptions: [
        'MotorConsult is a motor insurance management platform designed to connect customer management, policy administration, renewal tracking, claims processing, document management and commission tracking within one organised workspace.',
        'By centralising insurance-related information and workflows, MotorConsult aims to help insurance professionals simplify administrative activities, manage customer relationships and maintain better visibility into policy lifecycles and business operations.',
      ],
      primaryCta: {
        label: 'Enquire About the Platform',
        href: '/contact?subject=MotorConsult%20Platform%20Enquiry',
      },
      secondaryCta: {
        label: 'Explore Features',
        href: '#modules',
      },
    },
    valueProposition: {
      heading: 'Simplify Every Stage of Motor Insurance Management',
      items: [
        {
          number: '01',
          title: 'Centralised Customer & Policy Management',
          description:
            'Bring customer profiles, policy details, insurance history and supporting records together in one organised system, reducing dependency on scattered spreadsheets and documents.',
        },
        {
          number: '02',
          title: 'Proactive Renewal Management',
          description:
            'Identify upcoming policy renewals, monitor renewal dates and organise customer follow-ups to support continuity throughout the insurance policy lifecycle.',
        },
        {
          number: '03',
          title: 'Connected Claims & Financial Tracking',
          description:
            'Organise claim registration, supporting documents, claim progress, settlement records, commissions and service charges to improve operational and financial visibility.',
        },
      ],
    },
    overview: {
      heading: 'A Connected Workspace for Modern Motor Insurance Operations',
      paragraphs: [
        'Managing motor insurance involves much more than issuing policies. Insurance professionals must maintain customer relationships, monitor policy validity, coordinate renewals, manage claims, organise supporting documents and track commissions and payments.',
        'As insurance businesses grow, managing these activities through separate spreadsheets, messages and documents can become increasingly difficult.',
        'MotorConsult is being developed to bring these essential activities together through a centralised platform with dedicated workflows for customer management, policy administration, renewal monitoring, claims tracking, document organisation and commission management.',
      ],
      supportingStatement:
        'One connected workspace. Organised insurance operations. Better business visibility.',
      highlights: [
        'Policy & Renewal Management',
        'Claims Lifecycle Coordination',
        'Commission & Service Charges',
        'Currently in Active Development',
      ],
    },
    modules: {
      heading: 'Essential Tools for Complete Motor Insurance Management',
      items: [
        {
          number: '01',
          title: 'Customer Management',
          description:
            'Maintain centralised customer profiles containing contact information, customer details and associated insurance records. Help insurance professionals organise customer relationships and access relevant information when required.',
        },
        {
          number: '02',
          title: 'Policy Management',
          description:
            'Organise motor insurance policy records, customer-policy associations, policy details and insurance history. Maintain visibility into issued policies and make relevant insurance information easier to access.',
        },
        {
          number: '03',
          title: 'Renewal Management & Customer Alerts',
          description:
            'Monitor upcoming policy renewal dates and identify policies approaching expiry. Organise customer alerts and follow-up activities to help insurance professionals manage renewal opportunities and reduce missed follow-ups.',
        },
        {
          number: '04',
          title: 'Claims Management & Tracking',
          description:
            'Organise the claims lifecycle through claim registration, claim details, supporting documentation, progress monitoring and settlement records. Keep claim-related information connected to the relevant customer and policy.',
        },
        {
          number: '05',
          title: 'Document Management',
          description:
            'Maintain organised customer, policy and claim-related documents. Make supporting records easier to access during policy servicing and claims coordination.',
        },
        {
          number: '06',
          title: 'Commission & Service Charge Management',
          description:
            'Maintain records of policy-related commissions and service charges. Provide better visibility into commission information and associated financial records.',
        },
        {
          number: '07',
          title: 'Payment & Financial Tracking',
          description:
            'Organise payment records, service charges and commission-related financial activities. Support monitoring of outstanding payments and related transactions.',
        },
        {
          number: '08',
          title: 'Business Analytics & Reporting',
          description:
            'Organise policy, renewal, claims and financial information into business reports. Help insurance professionals review business activities, monitor policy-related revenue and understand operational performance.',
        },
      ],
    },
    roles: {
      heading: 'Designed for Every Role in Motor Insurance Operations',
      items: [
        {
          role: 'Insurance Agents',
          description:
            'Manage customer information, maintain policy records, monitor upcoming renewals and coordinate customer follow-ups.',
        },
        {
          role: 'Insurance Brokers',
          description:
            'Organise multiple customer and policy records, track claims, maintain supporting documents and monitor commission-related activities.',
        },
        {
          role: 'Insurance Agency Administrators',
          description:
            'Oversee customer records, policy administration, renewal activities, claims information and financial operations through centralised management.',
        },
        {
          role: 'Customer Relationship Teams',
          description:
            'Monitor renewal schedules, manage customer follow-ups and maintain organised customer and policy histories.',
        },
        {
          role: 'Claims Coordinators',
          description:
            'Register claims, organise supporting documents, monitor claim progress and maintain settlement records.',
        },
        {
          role: 'Agency Management',
          description:
            'Review policy activities, renewal performance, claim records, commission information and financial reports to understand overall business performance.',
        },
      ],
    },
    specialSection: {
      kind: 'workflow',
      heading: 'From Policy Administration to Claims and Renewals',
      intro:
        'MotorConsult is being designed around a seven-stage intended operational workflow connecting customer records, policies, renewals, claims and financial tracking:',
      steps: [
        {
          step: '01',
          title: 'Customer Registration',
          description: 'Organise customer information and insurance records.',
        },
        {
          step: '02',
          title: 'Policy Administration',
          description: 'Maintain customer-linked motor insurance policy details.',
        },
        {
          step: '03',
          title: 'Renewal Monitoring',
          description: 'Identify upcoming renewals and organise customer follow-ups.',
        },
        {
          step: '04',
          title: 'Claims Coordination',
          description: 'Register claims and monitor claim-related activities.',
        },
        {
          step: '05',
          title: 'Document Organisation',
          description: 'Maintain supporting customer, policy and claims documents.',
        },
        {
          step: '06',
          title: 'Commission & Payment Tracking',
          description: 'Organise service charges, commissions and financial records.',
        },
        {
          step: '07',
          title: 'Business Reporting',
          description: 'Review policy, renewal, claims and financial activities.',
        },
      ],
    },
    faqs: {
      heading: 'Frequently Asked Questions About MotorConsult',
      items: [
        {
          question: 'What is MotorConsult motor insurance management software?',
          answer:
            'MotorConsult is a motor insurance management platform being developed to organise customer records, policy administration, renewals, claims, document management and commission tracking.',
        },
        {
          question: 'Can MotorConsult track motor insurance policy renewals?',
          answer:
            'Renewal management is one of the platform’s intended capabilities, designed to help insurance professionals identify upcoming renewal dates and organise customer follow-ups.',
        },
        {
          question: 'Does MotorConsult support motor insurance claims management?',
          answer:
            'The planned claims management capabilities include claim registration, claim details, supporting documentation, progress monitoring and settlement records.',
        },
        {
          question: 'Can insurance professionals maintain customer and policy history?',
          answer:
            'Yes. Customer and policy management are key areas of the platform, designed to keep customer profiles, policy details and associated insurance records organised.',
        },
        {
          question: 'How does MotorConsult manage insurance-related documents?',
          answer:
            'The planned document management functionality focuses on organising customer, policy and claim-related supporting documents in one accessible workspace.',
        },
        {
          question: 'Can MotorConsult track commissions and service charges?',
          answer:
            'Commission and service charge management are among the platform’s primary planned capabilities, alongside payment and financial record tracking.',
        },
        {
          question: 'Who can use MotorConsult?',
          answer:
            'The platform is intended for insurance agents, brokers, agency administrators, customer relationship teams, claims coordinators and insurance agency management.',
        },
        {
          question: 'Is MotorConsult currently available?',
          answer:
            'MotorConsult is currently in development. Its development is focused on three primary areas: policy and renewal management, claims tracking and commission management.',
        },
      ],
    },
    finalCta: {
      headline: 'Simplify Motor Insurance Operations with MotorConsult.',
      description:
        'Bring customer information, policy records, renewal activities, claims and commission management into one organised workspace. Discover how MotorConsult is being developed to support more connected motor insurance operations.',
      primaryCta: {
        label: 'Enquire About MotorConsult',
        href: '/contact?subject=MotorConsult%20Enquiry',
      },
      secondaryCta: {
        label: 'Contact Our Team',
        href: '/contact',
      },
    },
  },

  boxcare: {
    slug: 'boxcare',
    name: 'Box Care',
    seoTitle: 'Box Care – Packaging & E-Commerce Platform | Acutix',
    seoDescription:
      'Box Care is an integrated packaging procurement and e-commerce platform uniting standard corrugated cartons, custom-printed packaging, interactive 3D box sizing, pricing and order tracking.',
    canonicalPath: '/products/boxcare',
    themeColor: 'purple',
    deviceVariant: 'laptop',
    image: '/images/products/boxcare.jpg',
    hero: {
      eyebrow: 'PACKAGING & E-COMMERCE PLATFORM',
      headline:
        'Box Care – From Factory Floor to Your Customer’s Doorstep. Packaging, Made Effortless.',
      descriptions: [
        'Box Care is an integrated packaging procurement and e-commerce platform that brings standard corrugated cartons, custom-printed packaging, interactive 3D box sizing, product pricing and order tracking into one connected experience.',
        'From selecting ready-to-ship packaging to designing custom-sized boxes and managing bulk orders, Box Care helps businesses simplify packaging procurement and create a more consistent branded delivery experience.',
      ],
      primaryCta: {
        label: 'Shop Custom Boxes',
        href: '/contact?subject=Box%20Care%20Custom%20Boxes',
      },
      secondaryCta: {
        label: 'Launch 3D Builder',
        href: '#box-builder',
      },
    },
    valueProposition: {
      heading: 'A Smarter Way to Source, Design and Manage Your Packaging',
      items: [
        {
          number: '01',
          title: 'Get the Perfect Packaging Fit',
          description:
            'Create packaging based on your product dimensions using an interactive 3D preview. Review the box structure and dimensions before confirming production requirements.',
        },
        {
          number: '02',
          title: 'Flexible Packaging for Every Order Size',
          description:
            'Explore standard and custom-printed packaging options, with pricing suited to different order requirements and available volume-based pricing.',
        },
        {
          number: '03',
          title: 'Order Visibility from Production to Delivery',
          description:
            'Follow packaging orders through artwork confirmation, production, dispatch and delivery with organised order tracking.',
        },
      ],
    },
    overview: {
      heading: 'Your Packaging Supply Chain. One Connected Experience.',
      paragraphs: [
        'Packaging is more than a container. It protects products during transit, creates a memorable unboxing experience and communicates a brand’s identity to customers.',
        'Box Care connects e-commerce brands, retailers, cloud kitchens and manufacturers with packaging procurement and production through one digital storefront.',
        'From selecting the right box dimensions and previewing packaging in 3D to placing bulk orders and coordinating delivery, Box Care simplifies the packaging journey.',
      ],
      supportingStatement:
        'One platform. Factory-direct quality. Better protection in transit.',
      highlights: [
        'Interactive 3D Box Sizing',
        'Multi-Category Packaging Store',
        'Custom Logo & Brand Printing',
        'Artwork-to-Delivery Tracking',
      ],
    },
    modules: {
      heading: 'Everything Your Business Needs for End-to-End Packaging',
      items: [
        {
          number: '01',
          title: 'Interactive 3D Box Builder',
          description:
            'Enter length, width and height to configure custom box dimensions. Preview the box structure in an interactive 3D environment and review applicable pricing before placing an order.',
        },
        {
          number: '02',
          title: 'Find My Size',
          description:
            'Explore ready-to-ship corrugated boxes and mailers using product dimensions or industry-based filtering. Help businesses identify suitable packaging options without starting every order from scratch.',
        },
        {
          number: '03',
          title: 'Custom Logo & Brand Printing',
          description:
            'Personalise packaging with custom logos and brand printing. Review available printing and finishing options before confirming production requirements.',
        },
        {
          number: '04',
          title: 'Multi-Category Packaging Catalogue',
          description:
            'Explore a range of packaging products through one centralised catalogue:',
          bullets: [
            'Mailer boxes',
            'Shipping cartons',
            'Pizza boxes',
            'Mono-cartons',
            'Bubble wrap',
            'Courier bags',
            'Packaging tapes',
          ],
        },
        {
          number: '05',
          title: 'Wholesale Volume Pricing',
          description:
            'Explore pricing options for larger packaging orders. Review applicable order quantities, pricing tiers and current purchasing terms.',
        },
        {
          number: '06',
          title: 'Sample & Material Review',
          description:
            'Contact Box Care to check sample availability and review material characteristics, board strength, folding quality and print finishes before committing to bulk production.',
        },
        {
          number: '07',
          title: 'Fulfilment Coordination',
          description:
            'Coordinate packaging order fulfilment through the available dispatch and delivery network. Maintain visibility into the fulfilment process.',
        },
        {
          number: '08',
          title: 'Checkout & Payments',
          description:
            'Review selected products, order quantities, pricing, order totals and payment details through the checkout process.',
        },
        {
          number: '09',
          title: 'Order Tracking',
          description:
            'Monitor packaging orders through key fulfilment stages, including artwork confirmation, production, dispatch and delivery.',
        },
      ],
    },
    roles: {
      heading: 'Built for Every Scale. Designed for Every Packaging Need.',
      items: [
        {
          role: 'E-Commerce & D2C Founders',
          description:
            'Explore branded packaging options, customise box dimensions and create a more consistent unboxing experience for customers.',
        },
        {
          role: 'Warehouse & Fulfilment Managers',
          description:
            'Find packaging options for everyday shipping requirements and coordinate packaging orders through fulfilment.',
        },
        {
          role: 'Procurement & Operations Heads',
          description:
            'Review packaging options, order details, quantities and invoice information to support purchasing workflows.',
        },
        {
          role: 'Creative & Packaging Designers',
          description:
            'Configure custom box dimensions and preview packaging structures in 3D before confirming production requirements.',
        },
        {
          role: 'Retail & Cloud Kitchen Operators',
          description:
            'Explore packaging solutions suitable for retail products, food delivery and takeaway operations.',
        },
      ],
    },
    specialSection: {
      kind: 'workflow',
      heading: 'From Box Design to Doorstep Delivery',
      intro:
        'Follow the connected Box Care packaging procurement journey from discovery and 3D configuration through production and delivery tracking:',
      steps: [
        {
          step: '01',
          title: 'Discover Packaging',
          description:
            'Explore the product catalogue and identify suitable packaging options.',
        },
        {
          step: '02',
          title: 'Configure Your Box',
          description:
            'Enter custom dimensions or use the Find My Size functionality to identify suitable packaging.',
        },
        {
          step: '03',
          title: 'Preview & Customise',
          description:
            'Review the 3D box preview and explore available logo printing and branding options.',
        },
        {
          step: '04',
          title: 'Review Pricing & Place Your Order',
          description:
            'Check applicable pricing, quantities and order details before checkout.',
        },
        {
          step: '05',
          title: 'Production & Fulfilment',
          description: 'Coordinate artwork confirmation, production and dispatch.',
        },
        {
          step: '06',
          title: 'Track Your Delivery',
          description:
            'Follow order progress through the available tracking process until delivery.',
        },
      ],
    },
    faqs: {
      heading: 'Frequently Asked Questions About Box Care',
      items: [
        {
          question: 'What is Box Care?',
          answer:
            'Box Care is a packaging procurement and e-commerce platform that helps businesses explore standard and custom packaging, configure box dimensions, preview designs in 3D and manage packaging orders.',
        },
        {
          question: 'What is the minimum order quantity?',
          answer:
            'Minimum order quantities depend on the selected packaging product and customisation requirements. Contact Box Care to confirm the applicable quantity before placing an order.',
        },
        {
          question: 'Can I design a custom-sized box and preview it in 3D?',
          answer:
            'Yes. Box Care provides an interactive 3D box builder where users can enter length, width and height to preview their configured packaging dimensions.',
        },
        {
          question: 'How long do production and delivery take?',
          answer:
            'Production and delivery timelines depend on the selected product, order quantity, customisation requirements and delivery location. Confirm the estimated timeline with Box Care before ordering.',
        },
        {
          question: 'Are Box Care materials recyclable?',
          answer:
            'Material recyclability depends on the packaging product and its material composition. Contact Box Care to confirm the material specifications of a particular product.',
        },
        {
          question: 'Can I order samples before placing a bulk order?',
          answer:
            'Customers can contact Box Care to check sample availability and review material quality, board strength, folding quality and printing finishes before bulk ordering.',
        },
        {
          question: 'Do you provide GST invoices?',
          answer:
            'Refer to the applicable checkout and invoicing information or contact Box Care to confirm GST invoice availability for your order.',
        },
      ],
    },
    finalCta: {
      headline: 'Better Packaging Starts with the Right Box.',
      description:
        'Find the right fit, customise your packaging and manage orders through one connected platform. Give your products the protection and brand presentation they deserve with Box Care.',
      primaryCta: {
        label: 'Explore Packaging',
        href: '#modules',
      },
      secondaryCta: {
        label: 'Launch 3D Builder',
        href: '#box-builder',
      },
    },
  },
  'thai-seyali': {
    slug: 'thai-seyali',
    name: 'Thai Seyali',
    seoTitle: 'Thai Seyali – ASCAS Fertility Clinic Patient Mobile App | Acutix',
    seoDescription:
      'Thai Seyali is a patient-focused mobile application for ASCAS Fertility Clinic, helping patients access appointments, IVF/IUI milestones, prescriptions, medication reminders, and medical reports.',
    canonicalPath: '/products/thai-seyali',
    themeColor: 'rose',
    deviceVariant: 'tablet',
    image: '/images/products/thai-seyali.jpg',
    statusBadge: 'Patient Mobile App',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Android, iOS',
    distinctionNote: {
      title: 'Patient-Facing Mobile Application — Not a Doctor or Hospital Admin System',
      description:
        'Thai Seyali is built exclusively for patients to stay informed and organised alongside ASCAS Fertility Clinic care. Doctors and clinical staff continue using the clinic’s designated clinical EMR systems for medical records, prescriptions, and treatment decisions, and patients cannot independently alter clinical records.',
    },
    hero: {
      eyebrow: 'ASCAS FERTILITY CARE | PATIENT MOBILE APPLICATION',
      headline: 'Thai Seyali – Your Fertility Care Journey, Connected.',
      descriptions: [
        'Thai Seyali is a patient-focused mobile application designed to make fertility care more accessible, organised and convenient. It connects patients with their fertility treatment journey by bringing appointments, prescriptions, medical reports, treatment updates and important healthcare information into one convenient mobile experience.',
        'Designed to complement ASCAS Fertility Clinic’s existing digital healthcare ecosystem, Thai Seyali helps patients stay informed, follow their care schedules and access important treatment-related information.',
      ],
      primaryCta: {
        label: 'Explore the App',
        href: '#modules',
      },
      secondaryCta: {
        label: 'Contact ASCAS',
        href: '/contact?subject=Thai%20Seyali%20Patient%20Mobile%20App',
      },
    },
    valueProposition: {
      heading: 'Your Fertility Care. Everything You Need in One Place.',
      items: [
        {
          number: '01',
          title: 'Stay Connected with Your Treatment',
          description:
            'Access relevant treatment information, IVF and IUI journey updates, appointment details and clinic-provided records through a centralised patient experience.',
        },
        {
          number: '02',
          title: 'Never Miss Important Care Activities',
          description:
            'Stay informed about appointments, prescribed medication schedules and important treatment-related notifications through organised reminders.',
        },
        {
          number: '03',
          title: 'Access Your Healthcare Information',
          description:
            'View clinic-released prescriptions, laboratory reports, scan records, discharge summaries and other authorised medical documents from your mobile device.',
        },
      ],
    },
    overview: {
      heading: 'A More Connected Experience for Every Step of Your Fertility Journey',
      paragraphs: [
        'Fertility treatment involves multiple appointments, consultations, investigations, medications and important milestones. Keeping track of all this information can become challenging for patients.',
        'Thai Seyali aims to simplify this experience by providing a dedicated mobile platform that connects patients with their fertility care information from ASCAS Fertility Clinic.',
        'From appointment details and treatment updates to prescriptions and medical reports, the application brings important patient-facing information into one accessible environment. It complements the clinic’s existing website and clinical record systems, helping patients stay informed without replacing the clinical systems used by healthcare professionals.',
      ],
      supportingStatement:
        'Your treatment journey. Your healthcare information. One connected experience.',
      highlights: [
        'Patient-focused mobile experience (not a doctor management portal)',
        'Authorised access to clinic-released records & PDFs',
        'Clinic-approved IVF & IUI journey milestones',
        'English & Tamil language support planned for accessibility',
      ],
    },
    modules: {
      heading: 'Everything You Need to Stay Connected with Your Fertility Care',
      items: [
        {
          number: '01',
          title: 'Patient Registration & Secure Login',
          description:
            'Designed to provide a dedicated patient onboarding and authentication experience, supporting phone-based OTP authentication and account sessions with patient identity linked to the clinic’s existing patient records.',
        },
        {
          number: '02',
          title: 'Personalised Patient Dashboard',
          description:
            'Designed as a centralised home screen where patients can access upcoming appointments, recent updates, available reports, prescribed medications and relevant treatment activities.',
        },
        {
          number: '03',
          title: 'Fertility Journey & Treatment Tracking',
          description:
            'Helps patients understand their fertility care journey through organised treatment milestones and clinic-approved IVF and IUI progress updates presented in an easy-to-follow timeline.',
        },
        {
          number: '04',
          title: 'Appointment Management',
          description:
            'Designed to let patients view upcoming appointments and access appointment history through a connected experience with the clinic’s existing website and scheduling system.',
        },
        {
          number: '05',
          title: 'Prescriptions & Medication Reminders',
          description:
            'Supports authorised access to clinic-issued prescriptions and prescribed medication schedules, along with reminders based on clinic-authorised instructions to help patients stay on schedule.',
        },
        {
          number: '06',
          title: 'Medical Reports & Documents',
          description:
            'Provides authorised patient access to clinic-released laboratory reports, scan reports, IVF/IUI records, discharge summaries and medical documents with PDF viewing and downloads where available.',
        },
        {
          number: '07',
          title: 'Billing & Invoice Access',
          description:
            'Planned capability to provide a patient-facing view of available bills and invoices generated through the clinic’s existing billing system, with downloadable documents subject to clinic integration.',
        },
        {
          number: '08',
          title: 'Notifications & Important Updates',
          description:
            'Designed to keep patients informed about upcoming appointments, prescribed medication reminders, newly released reports and clinic-related updates through organised notifications.',
        },
        {
          number: '09',
          title: 'Language & Patient Accessibility',
          description:
            'Designed to support English and Tamil language options so patients can access and understand their fertility care information more comfortably.',
        },
      ],
    },
    roles: {
      heading: 'Designed Around the Needs of Every Patient',
      items: [
        {
          role: 'Patients Undergoing Fertility Treatment',
          description:
            'Access relevant treatment updates, appointments, prescriptions and clinic-released medical reports through one dedicated patient mobile application.',
        },
        {
          role: 'Patients Undergoing IVF & IUI',
          description:
            'Follow clinic-provided treatment milestones and access relevant updates throughout their IVF and IUI fertility care journey.',
        },
        {
          role: 'Patients Managing Regular Appointments',
          description:
            'View upcoming appointment details, access appointment history and stay informed about upcoming visits to ASCAS Fertility Clinic.',
        },
        {
          role: 'Patients Following Medication Schedules',
          description:
            'Access prescribed medication instructions and receive authorised reminders designed to help maintain consistent medication routines.',
        },
      ],
    },
    specialSection: {
      kind: 'workflow',
      heading: 'From Your First Login to Every Important Treatment Milestone',
      intro:
        'A connected patient experience structured step by step around authorised ASCAS Fertility Clinic records.',
      steps: [
        {
          step: '01',
          title: 'Get Started',
          description:
            'Access the application through secure login and connect with your registered clinic identity.',
        },
        {
          step: '02',
          title: 'Explore Your Dashboard',
          description:
            'View upcoming appointments, recent updates, available reports and key patient information.',
        },
        {
          step: '03',
          title: 'Follow Your Fertility Journey',
          description:
            'Access clinic-provided IVF and IUI treatment milestones and relevant journey updates.',
        },
        {
          step: '04',
          title: 'Stay on Top of Appointments',
          description:
            'View upcoming appointment schedules and access previous clinic visit history.',
        },
        {
          step: '05',
          title: 'Access Prescriptions & Reports',
          description:
            'View authorised prescriptions, laboratory reports, scan records and released medical documents.',
        },
        {
          step: '06',
          title: 'Follow Medication Schedules',
          description:
            'Receive reminders based on prescribed medication instructions authorised by the clinic.',
        },
        {
          step: '07',
          title: 'Stay Informed',
          description:
            'Receive important updates and notifications related to your fertility care journey.',
        },
      ],
    },
    secondarySpecialSection: {
      kind: 'bullets',
      heading: 'Your Mobile App, Connected with ASCAS Clinic Services',
      intro:
        'Thai Seyali is designed to complement the existing ASCAS Fertility Clinic website and clinical information systems, subject to clinic integration and authorised patient access.',
      bullets: [
        'Patient registration and identity synchronisation',
        'Appointment information synchronisation',
        'Access to clinic-released prescriptions and medical records',
        'Availability of laboratory and scan reports',
        'Discharge summary and document access',
        'Billing and invoice visibility (subject to integration)',
        'Medication schedule and notification coordination',
      ],
      note: 'Important: The existing ASCAS clinic EMR remains the authoritative source for clinical records, prescriptions and treatment decisions. Thai Seyali presents authorised patient-facing information without independently modifying clinical records or prescriptions.',
    },
    faqs: {
      heading: 'Frequently Asked Questions About Thai Seyali',
      items: [
        {
          question: 'What is Thai Seyali?',
          answer:
            'Thai Seyali is a patient-facing mobile application for ASCAS Fertility Clinic, designed to help patients access appointments, treatment information, prescriptions, reports and important healthcare updates.',
        },
        {
          question: 'Can patients track their fertility treatment journey?',
          answer:
            'The application is designed to provide access to clinic-approved IVF and IUI treatment milestones and relevant journey updates.',
        },
        {
          question: 'Can patients view their medical reports through the application?',
          answer:
            'Yes. The planned patient experience includes access to authorised laboratory reports, scan records, discharge summaries and other clinic-released medical documents.',
        },
        {
          question: 'Can patients access their prescriptions?',
          answer:
            'Patients can access prescriptions issued by the clinic through the connected patient experience, subject to record availability and authorised access.',
        },
        {
          question: 'Does Thai Seyali provide medication reminders?',
          answer:
            'The application is designed to support medication reminders based on schedules and instructions authorised by the clinic.',
        },
        {
          question: 'Can patients manage their appointments?',
          answer:
            'The application is designed to connect with ASCAS appointment information so patients can view upcoming appointments and appointment history.',
        },
        {
          question: 'Does the application support Tamil?',
          answer:
            'Tamil and English language support are part of the intended patient experience to improve accessibility.',
        },
        {
          question: 'Is Thai Seyali a doctor management application?',
          answer:
            'No. Thai Seyali is specifically designed for patients. Doctors and clinical staff continue using the clinic’s designated clinical systems to manage medical records, prescriptions and treatment decisions.',
        },
      ],
    },
    finalCta: {
      headline: 'Your Fertility Journey Deserves a More Connected Experience.',
      description:
        'Stay informed, access important healthcare information and keep track of your fertility care journey with Thai Seyali, the patient-focused mobile application from ASCAS Fertility Clinic.',
      primaryCta: {
        label: 'Discover Thai Seyali',
        href: '#app-preview',
      },
      secondaryCta: {
        label: 'Contact ASCAS Fertility Clinic',
        href: '/contact?subject=Thai%20Seyali%20ASCAS%20Fertility%20Clinic',
      },
    },
  },
  acucare: {
    slug: 'acucare',
    name: 'Acucare',
    seoTitle: 'Acucare – Digital Clinic Management Software | Acutix',
    seoDescription:
      'Acucare is a role-based clinic management platform connecting patient onboarding, appointment scheduling, verified document sharing, billing records, and clinic administration.',
    canonicalPath: '/products/acucare',
    themeColor: 'emerald',
    deviceVariant: 'laptop',
    image: '/01.jpg',
    imageFit: 'cover',
    applicationCategory: 'MedicalApplication',
    operatingSystem: 'Web',
    hero: {
      eyebrow: 'CLINIC MANAGEMENT & PATIENT ADMINISTRATION PLATFORM',
      headline:
        'Acucare – Role-Based Clinic Management for Streamlined Outpatient Operations.',
      descriptions: [
        'Acucare is an integrated clinic management platform designed to unify patient onboarding, appointment scheduling, consultation documentation, billing administration, and verified document access in one connected environment.',
        'Built for modern outpatient clinics and multi-specialty practices, Acucare replaces scattered files and manual coordination with clear role-based workflows.',
      ],
      primaryCta: {
        label: 'Book a Demo',
        href: '/contact?subject=Acucare%20Demo%20Request',
      },
      secondaryCta: {
        label: 'Explore Modules',
        href: '#modules',
      },
    },
    valueProposition: {
      heading: 'Everything Your Clinic Needs. Organised in One Platform.',
      items: [
        {
          number: '01',
          title: 'Unified Patient Onboarding',
          description:
            'Centralise digital patient registration, demographic profiles, visit history, and self-service intake within structured records.',
        },
        {
          number: '02',
          title: 'Structured Appointment Coordination',
          description:
            'Manage doctor consultation schedules, daily patient queues, and follow-up visits cleanly across reception and clinical teams.',
        },
        {
          number: '03',
          title: 'Role-Based Clinic Governance',
          description:
            'Maintain strict access boundaries between reception staff, doctors, administrators, and patient portals with organised audit visibility.',
        },
      ],
    },
    overview: {
      heading: 'One Connected Workspace for Everyday Clinic Operations',
      paragraphs: [
        'Running an outpatient clinic requires smooth coordination between front-office desks, consulting doctors, administrative staff, and patients returning for follow-up care.',
        'Acucare brings registration, appointment queues, consultation records, verified document sharing, and billing administration together inside a single cohesive platform—helping teams spend less time searching for records and more time supporting patients.',
      ],
      supportingStatement:
        'Structured patient intake. Connected consultation records. Better clinic control.',
      highlights: [
        'Client & Patient Self-Service Portal',
        'Structured Appointment & Queue Control',
        'Verified Prescription & Record Sharing',
        'Consultation & Procedure Billing Logs',
        'Dedicated Doctor & Staff Workspaces',
        'Role-Based Permissions & Data Security',
      ],
    },
    modules: {
      heading: 'Powerful Modules Built for Outpatient Clinics',
      items: [
        {
          number: '01',
          title: 'Patient Registration & Profiles',
          description:
            'Digital patient onboarding with unique identifiers, demographics, caregiver details, and complete visit history in one profile.',
          bullets: [
            'Unique patient ID generation',
            'Self-service & front-desk onboarding',
            'Searchable patient directory',
          ],
        },
        {
          number: '02',
          title: 'Appointment & Queue Scheduling',
          description:
            'Organise daily doctor calendars, consultation slots, walk-in queues, and follow-up bookings without double-booking conflicts.',
          bullets: [
            'Doctor-wise slot management',
            'Scheduled & walk-in tracking',
            'Follow-up visit visibility',
          ],
        },
        {
          number: '03',
          title: 'Consultation & Clinical Records',
          description:
            'Capture structured visit notes, presenting complaints, clinical observations, and historical consultation timelines accurately.',
          bullets: [
            'Chronological visit summaries',
            'Doctor-ready consultation views',
            'Clean historical comparison',
          ],
        },
        {
          number: '04',
          title: 'Verified Document & Report Sharing',
          description:
            'Store and share consultation summaries, diagnostic reports, and authorised clinical documents cleanly with patients and staff.',
          bullets: [
            'Centralised document repository',
            'Controlled patient access',
            'Fast visit-linked retrieval',
          ],
        },
        {
          number: '05',
          title: 'Billing & Payment Administration',
          description:
            'Generate consultation invoices, track service charges, manage fee concessions, and monitor payment status directly alongside visits.',
          bullets: [
            'Consultation & service billing',
            'Digital receipts & invoices',
            'Daily collection summaries',
          ],
        },
        {
          number: '06',
          title: 'Staff & Role Access Management',
          description:
            'Define granular permissions for doctors, receptionists, billing teams, and practice administrators inside one unified portal.',
          bullets: [
            'Role-based workspace views',
            'Controlled record visibility',
            'Staff activity accountability',
          ],
        },
        {
          number: '07',
          title: 'Follow-Up & Visit Tracking',
          description:
            'Monitor upcoming patient revisits, missed appointments, and ongoing care schedules to keep clinic continuity high.',
          bullets: [
            'Upcoming revisit lists',
            'Attendance status tracking',
            'Organised care coordination',
          ],
        },
        {
          number: '08',
          title: 'Clinic Dashboards & Summaries',
          description:
            'Give clinic owners and managers real-time operational clarity into daily footfall, consultation load, and billing summaries.',
          bullets: [
            'Daily appointment overview',
            'Doctor-wise consultation logs',
            'Downloadable operational reports',
          ],
        },
      ],
    },
    roles: {
      heading: 'Built Around Every Role in Your Clinic',
      items: [
        {
          role: 'Clinic Administrators & Owners',
          description:
            'Oversee staff access permissions, daily appointment volumes, billing summaries, and overall clinic efficiency from a centralised dashboard.',
        },
        {
          role: 'Doctors & Consultants',
          description:
            'Review scheduled patient queues, access complete consultation histories, record clinical visit notes, and authorise patient-facing documents.',
        },
        {
          role: 'Front-Office & Reception Teams',
          description:
            'Handle patient onboarding, book consultations, manage clinic check-ins, and issue consultation bills and receipts quickly.',
        },
        {
          role: 'Patients & Caregivers',
          description:
            'Benefit from streamlined clinic registration, organised visit schedules, and authorised access to verified visit documents.',
        },
      ],
    },
    specialSection: {
      kind: 'workflow',
      heading: 'Follow Every Patient Visit Through a Connected Workflow',
      intro:
        'Acucare connects every stage of an outpatient visit so administrative and clinical teams always stay synchronised.',
      steps: [
        {
          step: '01',
          title: 'Patient Onboarding',
          description:
            'New or returning patients are registered cleanly via front-desk intake or self-service onboarding with a unique record ID.',
        },
        {
          step: '02',
          title: 'Appointment & Check-In',
          description:
            'Front-office staff assign available consultation slots, track arrival status, and route patients to the consulting doctor.',
        },
        {
          step: '03',
          title: 'Doctor Consultation & Records',
          description:
            'Clinicians review past visit summaries and log current clinical observations and treatment instructions inside one structured screen.',
        },
        {
          step: '04',
          title: 'Verified Document Access',
          description:
            'Authorised summaries and clinical documents are linked cleanly to the patient profile for quick reference and sharing.',
        },
        {
          step: '05',
          title: 'Billing & Follow-Up Scheduling',
          description:
            'Consultation invoices and receipts are completed transparently while upcoming follow-up dates are logged cleanly.',
        },
      ],
    },
    faqs: {
      heading: 'Frequently Asked Questions About Acucare',
      items: [
        {
          question: 'What is Acucare clinic management software?',
          answer:
            'Acucare is a role-based digital clinic management platform designed to unify patient registration, appointment scheduling, consultation documentation, verified document sharing, and clinic billing in one workspace.',
        },
        {
          question: 'How does Acucare protect patient and clinic records?',
          answer:
            'Acucare enforces role-based access control so doctors, front-office coordinators, administrators, and patients only view the records and workflows relevant to their permissions.',
        },
        {
          question: 'Can Acucare handle both appointments and clinic billing?',
          answer:
            'Yes. Acucare connects consultation scheduling and visit tracking directly with consultation invoices, service charges, and payment summaries.',
        },
        {
          question: 'Who is Acucare built for?',
          answer:
            'Acucare is designed for outpatient clinics, specialty practices, doctors, front-desk teams, and clinic administrators seeking to replace manual logs with organised digital workflows.',
        },
        {
          question: 'How is Acucare different from FertiCare and AcuLabs?',
          answer:
            'FertiCare focuses specifically on specialised fertility centres and IVF embryology labs, and AcuLabs serves diagnostic pathology laboratories, whereas Acucare is tailored for streamlined outpatient clinic and patient administration workflows.',
        },
      ],
    },
    finalCta: {
      headline: 'Bring Clarity and Speed to Everyday Clinic Operations.',
      description:
        'Unify patient onboarding, doctor schedules, verified records, and clinic billing with Acucare by Acutix Soft LLP.',
      primaryCta: {
        label: 'Schedule a Demo',
        href: '/contact?subject=Acucare%20Demo%20Request',
      },
      secondaryCta: {
        label: 'Contact Our Team',
        href: '/contact?subject=Acucare%20Enquiry',
      },
    },
  },
};
