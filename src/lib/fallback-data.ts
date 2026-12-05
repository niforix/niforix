import type {
  Article,
  ArticleCategory,
  Author,
  HeroContent,
  HomepageSection,
  Industry,
  NavigationItem,
  Partner,
  Project,
  Service,
  TeamMember,
  Testimonial,
  WebsiteSettings,
} from '@/types/cms';

/**
 * Safe development fallback content used ONLY when Supabase is not yet configured
 * or returns empty tables. All placeholder projects/articles are clearly labelled
 * as development samples and must be replaced with verified content via /admin.
 */

export const FALLBACK_WEBSITE_SETTINGS: WebsiteSettings = {
  id: 'fallback-settings',
  site_name: 'Niforix',
  tagline: 'Engineering Technology. Enabling Possibilities.',
  logo_light_url: '/images/niforix-logo.png',
  logo_dark_url: null,
  favicon_url: null,
  contact_email: 'hello@niforix.com',
  contact_phone: '+234 (0) 800 000 0000',
  office_address: 'Lagos, Nigeria — Update Office Address in CMS Settings',
  business_hours: 'Monday – Friday, 8:00 AM – 6:00 PM WAT',
  social_links: {
    linkedin: 'https://linkedin.com/company/niforix',
    facebook: 'https://facebook.com/niforix',
    instagram: 'https://instagram.com/niforix',
    twitter: 'https://x.com/niforix',
  },
  default_seo_title: 'Niforix — Websites, Apps, Cloud & Smart Technology',
  default_seo_description:
    'Niforix builds custom websites and business apps, sets up reliable cloud hosting, creates helpful AI tools, protects your data, and supports your everyday technology.',
  default_og_image_url: '/images/hero-architecture.png',
  footer_text:
    'Building reliable websites, business apps, cloud systems, and practical digital tools for growing organisations.',
  about_intro:
    'Niforix is a technology company that builds websites, business apps, cloud systems, and smart digital tools—explained simply and built to help your organisation run smoothly.',
  about_mission:
    'To build reliable, easy-to-use, and secure technology that helps businesses and institutions solve everyday problems and grow.',
  about_vision:
    'To be the technology partner organisations trust for clear advice, dependable work, and tools that make everyday work easier.',
  about_values: [
    {
      title: 'Built to Last',
      description:
        'We build tools that work reliably every day, are easy to update, and can grow as your business grows.',
    },
    {
      title: 'Plain, Honest Talk',
      description:
        'We explain everything in everyday language, keep you updated, and take full ownership from idea to launch.',
    },
    {
      title: 'Safety & Privacy First',
      description:
        'Keeping your customer details, staff accounts, and business records safe is built into everything we make.',
    },
    {
      title: 'Real Partnership',
      description:
        'We work closely with your team, show you how everything works, and focus on what actually helps your business.',
    },
  ],
  about_approach: [
    {
      step: '01',
      title: 'Listen & Plan',
      description:
        'We learn how your business works, look at the tools you already use, and agree on a clear plan before starting.',
    },
    {
      step: '02',
      title: 'Build Step by Step',
      description:
        'We build your system in clear stages and show you progress along the way, so there are never any surprises.',
    },
    {
      step: '03',
      title: 'Safe Launch',
      description:
        'Before anything goes live, we check that it is fast, easy to use, and backed up safely.',
    },
    {
      step: '04',
      title: 'Stay Supported',
      description:
        'After launch, we watch over your system, keep it updated, and help whenever your team needs changes.',
    },
  ],
};

export const FALLBACK_HERO: HeroContent = {
  id: 'fallback-hero',
  eyebrow: null,
  headline: 'Engineering Technology.',
  headline_accent: 'Enabling Possibilities.',
  supporting_text:
    'We build custom websites, business apps, reliable cloud hosting, and helpful AI tools that make everyday work faster and easier.',
  primary_cta_label: 'Explore Our Services',
  primary_cta_href: '/services',
  primary_cta_enabled: true,
  secondary_cta_label: 'Talk to Our Team',
  secondary_cta_href: '/contact',
  secondary_cta_enabled: false,
  image_url: '/images/hero-slide-1.svg',
  image_url_light: '/images/hero-slide-1-light.svg',
  image_alt: 'Architectural 3D node lattice illustration representing connected technology systems',
  media_type: 'illustration',
  image_position: 'center',
  background_treatment: 'immersive',
  text_alignment: 'center',
  layout_variant: 'floating-immersive',
  overlay_opacity: 48,
  floating_scroll: true,
  autoplay_seconds: 6,
  slides: [
    {
      id: 'slide-1',
      eyebrow: null,
      headline: 'Engineering Technology.',
      headline_accent: 'Enabling Possibilities.',
      supporting_text:
        'We build custom websites, business apps, reliable cloud hosting, and helpful AI tools that make everyday work faster and easier.',
      primary_cta_label: 'Explore Our Services',
      primary_cta_href: '/services',
      primary_cta_enabled: true,
      secondary_cta_label: 'Talk to Our Team',
      secondary_cta_href: '/contact',
      secondary_cta_enabled: false,
      image_url: '/images/hero-slide-1.svg',
      image_url_light: '/images/hero-slide-1-light.svg',
      image_alt: 'Architectural node lattice illustration representing connected technology systems',
      media_type: 'illustration',
      image_position: 'center',
    },
    {
      id: 'slide-2',
      eyebrow: null,
      headline: 'Move to Reliable Cloud.',
      headline_accent: 'Stay Ahead.',
      supporting_text:
        'Keep your business online around the clock with fast cloud servers, automatic backups, and zero stress over downtime.',
      primary_cta_label: 'Explore Cloud Solutions',
      primary_cta_href: '/services/it-infrastructure',
      primary_cta_enabled: true,
      secondary_cta_label: 'Start a Project',
      secondary_cta_href: '/contact?service=it-infrastructure',
      secondary_cta_enabled: false,
      image_url: '/images/hero-slide-2.svg',
      image_url_light: '/images/hero-slide-2-light.svg',
      image_alt: 'Layered architectural planes representing reliable cloud systems',
      media_type: 'illustration',
      image_position: 'center',
    },
    {
      id: 'slide-3',
      eyebrow: null,
      headline: 'Smart Tools.',
      headline_accent: 'Safe by Design.',
      supporting_text:
        'Use AI to save hours of repetitive work while keeping your company files and customer details private and protected.',
      primary_cta_label: 'Explore AI & Privacy',
      primary_cta_href: '/services/artificial-intelligence',
      primary_cta_enabled: true,
      secondary_cta_label: 'Speak With Advisors',
      secondary_cta_href: '/contact',
      secondary_cta_enabled: false,
      image_url: '/images/hero-slide-3.svg',
      image_url_light: '/images/hero-slide-3-light.svg',
      image_alt: 'Geometric security lattice illustration with subtle focal node',
      media_type: 'illustration',
      image_position: 'center',
    },
  ],
  is_enabled: true,
  status: 'published',
  published_at: new Date().toISOString(),
};

export const FALLBACK_HOMEPAGE_SECTIONS: HomepageSection[] = [
  {
    id: 'sec-intro',
    section_key: 'company_intro',
    eyebrow: null,
    title:
      'Niforix helps businesses and institutions turn everyday problems into simple, reliable technology. From custom websites and apps to cloud hosting and helpful AI, we help you',
    subtitle: 'work smarter and grow with confidence.',
    description: null,
    cta_label: null,
    cta_href: null,
    image_url: null,
    image_alt: null,
    is_enabled: true,
    display_order: 1,
    config: {},
    status: 'published',
  },
  {
    id: 'sec-services',
    section_key: 'services',
    eyebrow: null,
    title: 'How we can help your business.',
    subtitle: null,
    description:
      'Six clear services—from building your website or app and helpful AI tools to setting up cloud servers, protecting customer data, and supporting your team.',
    cta_label: 'View All Services',
    cta_href: '/services',
    image_url: null,
    image_alt: null,
    is_enabled: true,
    display_order: 2,
    config: {},
    status: 'published',
  },
  {
    id: 'sec-industries',
    section_key: 'industries',
    eyebrow: null,
    title: 'Solutions shaped around your industry.',
    subtitle: null,
    description:
      'Every business is different. We build tools that fit your rules, your staff workflows, and what your customers expect.',
    cta_label: 'Explore Industries',
    cta_href: '/industries',
    image_url: null,
    image_alt: null,
    is_enabled: true,
    display_order: 3,
    config: {},
    status: 'published',
  },
  {
    id: 'sec-projects',
    section_key: 'featured_projects',
    eyebrow: null,
    title: 'Examples of What We Build',
    subtitle: null,
    description:
      'Sample projects showing how we bring scattered tools together, move systems safely to the cloud, and save teams hours of manual work.',
    cta_label: 'View All Work',
    cta_href: '/work',
    image_url: null,
    image_alt: null,
    is_enabled: true,
    display_order: 4,
    config: {},
    status: 'published',
  },
  {
    id: 'sec-why',
    section_key: 'why_choose_us',
    eyebrow: null,
    title: 'Why businesses like working with us.',
    subtitle: null,
    description:
      'People come to us when they want technology explained clearly, delivered on time, and supported properly after launch.',
    cta_label: null,
    cta_href: null,
    image_url: null,
    image_alt: null,
    is_enabled: true,
    display_order: 5,
    config: {
      items: [
        {
          title: 'A Clear Plan From Day One',
          description:
            'Before we build anything, we walk you through what we are making, why it helps, and what each step involves.',
          icon: 'Layers',
        },
        {
          title: 'Safety & Privacy Built In',
          description:
            'Strong login protection, safe data storage, and regular backups are included as standard in everything we deliver.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Everything Under One Roof',
          description:
            'App builders, cloud specialists, data privacy advisors, and support staff work together as one connected team.',
          icon: 'Cpu',
        },
        {
          title: 'Support After Launch',
          description:
            'We never disappear once your project goes live—we stay available to maintain, update, and improve it as you grow.',
          icon: 'Activity',
        },
      ],
    },
    status: 'published',
  },
  {
    id: 'sec-insights',
    section_key: 'insights',
    eyebrow: null,
    title: 'Stories & Guides From Our Team',
    subtitle: null,
    description:
      'Easy-to-read guides on building better software, keeping your business safe online, and using new technology wisely.',
    cta_label: 'Read All Blog Posts',
    cta_href: '/blog',
    image_url: null,
    image_alt: null,
    is_enabled: true,
    display_order: 6,
    config: {},
    status: 'published',
  },
  {
    id: 'sec-cta',
    section_key: 'final_cta',
    eyebrow: null,
    title: 'Ready to start your next project?',
    subtitle: null,
    description:
      'Tell us what you want to build, fix, or improve. We will listen carefully and walk you through simple, practical options.',
    cta_label: 'Talk to Our Team',
    cta_href: '/contact',
    image_url: null,
    image_alt: null,
    is_enabled: true,
    display_order: 7,
    config: {},
    status: 'published',
  },
];

export const FALLBACK_SERVICES: Service[] = [
  {
    id: 'srv-ai',
    title: 'Artificial Intelligence & Emerging Technologies',
    slug: 'artificial-intelligence',
    short_description:
      'Smart tools that answer questions, handle repetitive paperwork, and save your team hours every week.',
    hero_description:
      'Put modern AI to work inside your business—saving staff time while keeping your private information safe.',
    hero_image_url: '/images/about-engineering.png',
    hero_image_alt: 'Clean modern technology studio representing applied AI solutions',
    icon_name: 'Cpu',
    overview:
      'We build practical AI tools around real everyday tasks. Whether helping your staff find answers inside company files in seconds, sorting customer requests, or turning messy spreadsheets into clear summaries, we keep everything simple, accurate, and under your team’s control.',
    problems_addressed: [
      'Staff spending hours every week on repetitive typing and manual paperwork',
      'Important files, guides, and records buried across folders where nobody can find them',
      'AI tools that look impressive in a demo but make mistakes in everyday work',
      'Worries about company or customer information leaking to public AI websites',
    ],
    capabilities: [
      'Helpful AI Assistants & Task Automation',
      'Fast Search Across Company Files',
      'Automatic Reports & Data Summaries',
      'Reading & Sorting Invoices, Forms, and PDFs',
      'Safety Rules & Accuracy Checks',
      'Simple Dashboards for Better Decisions',
    ],
    delivery_approach: [
      { step: '01', title: 'Find Time-Savers', description: 'Pick the everyday tasks where automation saves your team the most hours.' },
      { step: '02', title: 'Lock Down Privacy', description: 'Keep company files private so only the right staff can see each answer.' },
      { step: '03', title: 'Connect to Your Tools', description: 'Plug the AI tool straight into the software your team already uses.' },
      { step: '04', title: 'Check Quality Daily', description: 'Review accuracy, speed, and running costs so the tool stays helpful.' },
    ],
    cta_label: 'Ask About AI Tools',
    cta_href: '/contact?service=artificial-intelligence',
    is_featured: true,
    display_order: 1,
    status: 'published',
  },
  {
    id: 'srv-software',
    title: 'Software Engineering & Development',
    slug: 'software-engineering',
    short_description:
      'Custom websites, customer portals, and business apps built to fit the exact way you work.',
    hero_description:
      'Get reliable websites and business software designed for real people—fast, easy to use, and simple to update later.',
    hero_image_url: '/images/work-systems.png',
    hero_image_alt: 'Architectural precision representing software development',
    icon_name: 'Code2',
    overview:
      'Off-the-shelf software rarely fits every part of a growing business. We build custom websites, customer self-service portals, internal dashboards, and tools that connect your existing apps together—so your staff stop copying data by hand.',
    problems_addressed: [
      'Old, clunky software slowing down your team every single day',
      'Having to copy customer details manually from one app or spreadsheet into another',
      'Websites and apps that break whenever small updates are made',
      'Pages that load slowly or feel awkward to use on a mobile phone',
    ],
    capabilities: [
      'Custom Websites & Customer Portals',
      'Connecting Your Existing Apps Together',
      'Upgrading Old & Slow Business Software',
      'Built-In Testing So Updates Stay Safe',
      'Clean, Fast Databases & Speed Tuning',
      'Simple Designs Easy to Use on Any Screen',
    ],
    delivery_approach: [
      { step: '01', title: 'Understand Your Work', description: 'Listen to your staff and customers so we build only what you truly need.' },
      { step: '02', title: 'Design Every Screen', description: 'Plan simple layouts, user permissions, and clear flows before building.' },
      { step: '03', title: 'Build With Previews', description: 'Share working versions in stages so you can test and give feedback early.' },
      { step: '04', title: 'Launch & Train', description: 'Go live smoothly with simple guides and ongoing support for your team.' },
    ],
    cta_label: 'Ask About Custom Software',
    cta_href: '/contact?service=software-engineering',
    is_featured: true,
    display_order: 2,
    status: 'published',
  },
  {
    id: 'srv-cyber',
    title: 'Internet Governance & Data Privacy',
    slug: 'internet-governance-data-privacy',
    short_description:
      'Keep customer and company records safe, follow privacy laws, and earn lasting trust online.',
    hero_description:
      'Protect sensitive records, meet data privacy rules without confusion, and give your customers peace of mind.',
    hero_image_url: '/images/work-systems.png',
    hero_image_alt: 'Structured modern facade representing governance and data privacy',
    icon_name: 'ShieldCheck',
    overview:
      'Customers and regulators expect you to take good care of personal information. We help you see where your data is stored, tighten staff login permissions, meet local and international privacy rules, and prevent costly leaks before they happen.',
    problems_addressed: [
      'Not knowing where customer or staff personal files are stored or who has copies',
      'Employees or former contractors still having access to systems they do not need',
      'Confusion over how to meet local and international data privacy laws',
      'No clear checklist for preventing or handling a security or data leak',
    ],
    capabilities: [
      'Customer & Company Data Protection Plans',
      'Privacy Checks for Your Websites & Apps',
      'Safe Staff Logins & Access Permissions',
      'Clear Company Data & Internet Policies',
      'Website & Cloud Security Checkups',
      'Incident Planning & Readiness Guides',
    ],
    delivery_approach: [
      { step: '01', title: 'Check Your Data', description: 'See what information you collect, where it lives, and who can open it.' },
      { step: '02', title: 'Clear Fix List', description: 'Focus first on the biggest risks and legal requirements.' },
      { step: '03', title: 'Put Protections In', description: 'Set up safer logins, encrypted storage, and clear data rules.' },
      { step: '04', title: 'Regular Checkups', description: 'Review permissions and policies regularly so you stay protected.' },
    ],
    cta_label: 'Ask About Data Privacy',
    cta_href: '/contact?service=internet-governance-data-privacy',
    is_featured: true,
    display_order: 3,
    status: 'published',
  },
  {
    id: 'srv-consulting',
    title: 'IT Consulting & Digital Transformation',
    slug: 'it-consulting',
    short_description:
      'Honest, plain-English advice on which software to choose, what to upgrade, and how to plan your budget.',
    hero_description:
      'Make smart technology choices without getting lost in sales pitches—with clear, independent guidance built around your budget.',
    hero_image_url: '/images/about-engineering.png',
    hero_image_alt: 'Executive workspace representing IT consulting',
    icon_name: 'Compass',
    overview:
      'Not sure whether to buy off-the-shelf software or build your own? Stuck with tools that do not talk to each other? We give business leaders straightforward advice, clear cost breakdowns, and a realistic step-by-step plan.',
    problems_addressed: [
      'Spending money every month on software that your team barely uses',
      'Upgrade projects getting stuck because nobody owns a clear plan',
      'Feeling trapped with an expensive vendor who is slow to make changes',
      'Wanting an honest second opinion before signing a big IT contract',
    ],
    capabilities: [
      'Clear Technology Planning & Budgets',
      'Step-by-Step Digital Upgrades',
      'Help Choosing & Comparing Vendors',
      'Independent Checkups on Current Tools',
      'Simple IT Rules & Team Workflows',
      'Guiding Projects From Start to Finish',
    ],
    delivery_approach: [
      { step: '01', title: 'Review What You Have', description: 'Talk with your team and spot where time and money are being wasted.' },
      { step: '02', title: 'Build a Clear Plan', description: 'Lay out practical steps, honest costs, and realistic timelines.' },
      { step: '03', title: 'Set Simple Standards', description: 'Agree on goals, roles, and how success will be measured.' },
      { step: '04', title: 'Stay Beside You', description: 'Support your team while changes roll out so nothing drifts.' },
    ],
    cta_label: 'Ask About Tech Advice',
    cta_href: '/contact?service=it-consulting',
    is_featured: true,
    display_order: 4,
    status: 'published',
  },
  {
    id: 'srv-managed',
    title: 'Managed Technology Services',
    slug: 'managed-services',
    short_description:
      'Daily monitoring, regular updates, backups, and fast help whenever anything goes wrong.',
    hero_description:
      'Keep your websites, apps, and servers fast, updated, and dependable—without hiring a huge in-house IT team.',
    hero_image_url: '/images/hero-architecture.png',
    hero_image_alt: 'Minimalist corporate environment representing managed operations',
    icon_name: 'Activity',
    overview:
      'Building a website or app is just step one. Our support team keeps watch every day, installs security updates, checks your backups, and fixes issues quickly so your staff can focus on running the business.',
    problems_addressed: [
      'Your staff losing work time fixing recurring tech glitches and bugs',
      'Important updates getting skipped and backups never actually tested',
      'Waiting days for help when an important business app slows down or stops',
      'Too expensive to hire full-time specialists for every piece of software',
    ],
    capabilities: [
      'Ongoing App Updates & Bug Fixes',
      'Round-the-Clock System Watching',
      'Fast Help & Problem Solving',
      'Timely Security Updates & Patches',
      'Database Care & Backup Testing',
      'Simple Monthly Health Reports',
    ],
    delivery_approach: [
      { step: '01', title: 'System Check & Setup', description: 'Review your setup, organise logins, and turn on health alerts.' },
      { step: '02', title: 'Clear Response Times', description: 'Agree on how fast we respond and who to contact anytime.' },
      { step: '03', title: 'Daily Care & Backups', description: 'Run regular updates, speed checks, and backup tests automatically.' },
      { step: '04', title: 'Monthly Catch-Ups', description: 'Send plain-English updates and tips to keep things running smoothly.' },
    ],
    cta_label: 'Ask About Ongoing Support',
    cta_href: '/contact?service=managed-services',
    is_featured: true,
    display_order: 5,
    status: 'published',
  },
  {
    id: 'srv-infra',
    title: 'IT Infrastructure & Cloud Solutions',
    slug: 'it-infrastructure',
    short_description:
      'Reliable cloud hosting, safe file transfers, office-to-cloud networks, and automatic backups.',
    hero_description:
      'Keep your business tools online and fast with well-organised cloud servers, clear monthly costs, and automatic backups.',
    hero_image_url: '/images/hero-architecture.png',
    hero_image_alt: 'Modern architectural space representing cloud infrastructure',
    icon_name: 'Server',
    overview:
      'We set up, move, and look after the servers your websites and business tools run on. Whether moving away from an unreliable server or lowering bloated monthly cloud bills, we build a steady setup you do not have to worry about.',
    problems_addressed: [
      'Websites or internal tools crashing right when customers or staff need them',
      'Manual server changes causing bugs between test versions and live sites',
      'Monthly cloud bills creeping higher with no clear explanation why',
      'Office computers and cloud files needing cleaner, safer organisation',
    ],
    capabilities: [
      'Cloud Setup & Safe Moves',
      'Clean, Repeatable Server Setup',
      'Faster, Safer Website & App Updates',
      'Safe Office & Cloud Connections',
      'Automatic Backups & Quick Recovery',
      'Lowering Monthly Cloud Bills',
    ],
    delivery_approach: [
      { step: '01', title: 'Check Current Setup', description: 'Inspect your servers, downtime risks, and monthly hosting bills.' },
      { step: '02', title: 'Plan the Move', description: 'Design a cleaner, safer cloud setup and step-by-step move plan.' },
      { step: '03', title: 'Build & Test Safely', description: 'Set everything up and test thoroughly before touching your live site.' },
      { step: '04', title: 'Smooth Switch & Alerts', description: 'Move over without disruption, backed by live alerts and backups.' },
    ],
    cta_label: 'Ask About Cloud Hosting',
    cta_href: '/contact?service=it-infrastructure',
    is_featured: true,
    display_order: 6,
    status: 'published',
  },
];

export const FALLBACK_INDUSTRIES: Industry[] = [
  {
    id: 'ind-fsi',
    name: 'Financial Services',
    slug: 'financial-services',
    short_description:
      'Safe customer apps, smooth connections to existing banking tools, and strong record-keeping.',
    description:
      'Banks, lenders, and finance teams need systems that stay online, keep clear records, and protect every transaction. We build and support tools that customers and regulators can trust.',
    icon_name: 'Landmark',
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Financial services technology environment',
    challenges: [
      'Strict financial rules and detailed record-keeping requirements',
      'Connecting older banking software safely to modern mobile and web apps',
      'Keeping payment and customer platforms available around the clock',
    ],
    solutions: [
      'Modern customer portals connected safely to existing finance tools',
      'Reliable cloud hosting with strict staff login permissions',
      'Automatic reporting and verified daily backups',
    ],
    is_featured: true,
    display_order: 1,
    status: 'published',
  },
  {
    id: 'ind-edu',
    name: 'Education',
    slug: 'education',
    short_description:
      'Simple school portals, online learning tools, and reliable systems for busy registration periods.',
    description:
      'Schools and universities need easy-to-use websites and portals for students, teachers, and admin staff. We bring records together and make sure sites stay fast even on exam and registration days.',
    icon_name: 'GraduationCap',
    cover_image_url: '/images/about-engineering.png',
    cover_image_alt: 'Modern educational institution technology environment',
    challenges: [
      'Student records, admissions, and exam results scattered across separate tools',
      'Websites slowing down or crashing during busy registration and result days',
      'Small internal IT teams stretched thin managing growing school portals',
    ],
    solutions: [
      'All-in-one portals for students, lecturers, and school administrators',
      'Flexible cloud hosting that handles sudden traffic spikes smoothly',
      'Ongoing support and strong protection for student records',
    ],
    is_featured: true,
    display_order: 2,
    status: 'published',
  },
  {
    id: 'ind-health',
    name: 'Healthcare',
    slug: 'healthcare',
    short_description:
      'Private, easy-to-use systems for clinics and hospitals where patient details stay strictly protected.',
    description:
      'Clinics and healthcare providers need fast access to accurate patient information while keeping private medical records strictly confidential. We build dependable systems with clear staff access controls.',
    icon_name: 'HeartPulse',
    cover_image_url: '/images/hero-architecture.png',
    cover_image_alt: 'Clean modern healthcare technology architecture',
    challenges: [
      'Strict patient privacy rules and sensitive medical record protection',
      'Separate tools at reception, billing, and care desks not sharing updates',
      'Zero room for system downtime while caring for patients',
    ],
    solutions: [
      'Staff portals where each person sees only what their role allows',
      'Dependable cloud hosting with encrypted daily backups',
      'Connected booking, billing, and clinic workflows',
    ],
    is_featured: true,
    display_order: 3,
    status: 'published',
  },
  {
    id: 'ind-gov',
    name: 'Government & Public Sector',
    slug: 'government-public-sector',
    short_description:
      'Clear online public services, digital records, and dependable tools built for everyone.',
    description:
      'Public agencies serve thousands of everyday citizens. We help move slow paper forms online, organise records cleanly, and build public portals that work smoothly on any phone or computer.',
    icon_name: 'Building2',
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Public sector infrastructure',
    challenges: [
      'Slow paper-based requests causing long queues and delays for citizens',
      'Making online services easy for everyone to use on basic phones and computers',
      'Keeping public records safe, organised, and easy to audit',
    ],
    solutions: [
      'Clean, mobile-friendly public service portals',
      'Digital forms and organised records management',
      'Clear technology planning and long-term support',
    ],
    is_featured: true,
    display_order: 4,
    status: 'published',
  },
  {
    id: 'ind-telco',
    name: 'Telecommunications',
    slug: 'telecommunications',
    short_description:
      'Fast staff portals, automated customer support tools, and dependable cloud support.',
    description:
      'Telecoms teams handle huge volumes of daily customer and service requests where speed matters. We build internal tools, connect separate billing and support apps, and automate routine checks.',
    icon_name: 'Radio',
    cover_image_url: '/images/hero-architecture.png',
    cover_image_alt: 'Telecommunications systems',
    challenges: [
      'Handling large amounts of daily customer and service activity',
      'Connecting billing, customer support, and internal service tools',
      'Launching new online customer features faster without breaking old ones',
    ],
    solutions: [
      'Reliable connections between existing apps and clear staff dashboards',
      'Automated software checks, updates, and live system alerts',
      'Helpful AI tools that sort and speed up customer support requests',
    ],
    is_featured: true,
    display_order: 5,
    status: 'published',
  },
  {
    id: 'ind-retail',
    name: 'Retail & Commerce',
    slug: 'retail-commerce',
    short_description:
      'Fast online stores, accurate stock counts, and smooth checkout experiences for shoppers.',
    description:
      'Retail businesses lose sales when websites are slow or stock counts do not match. We build fast online shops and order portals that keep your stock, payments, and deliveries in sync.',
    icon_name: 'ShoppingBag',
    cover_image_url: '/images/about-engineering.png',
    cover_image_alt: 'Modern retail and commerce technology',
    challenges: [
      'Stock numbers and orders getting out of sync between online and physical shops',
      'Slow product pages causing shoppers to leave before paying',
      'Holiday or promo sales spikes crashing the website',
    ],
    solutions: [
      'Fast, mobile-friendly online stores and custom ordering portals',
      'Live stock and order syncing across all your sales channels',
      'Cloud hosting ready to handle big promo and holiday traffic smoothly',
    ],
    is_featured: true,
    display_order: 6,
    status: 'published',
  },
  {
    id: 'ind-startups',
    name: 'Startups & Technology',
    slug: 'startups-technology',
    short_description:
      'Turn your product idea into a reliable app ready for real paying customers.',
    description:
      'New tech companies need to launch fast without building messy software they have to throw away and rewrite later. We work alongside founders to build clean, reliable products ready to grow.',
    icon_name: 'Rocket',
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Modern technology startup foundation',
    challenges: [
      'Turning an early idea or demo into a dependable product for paying customers',
      'Adding new features quickly without breaking what already works',
      'Meeting the security and privacy standards bigger business buyers expect',
    ],
    solutions: [
      'Complete web and mobile-ready app development',
      'Clean cloud setup with automatic tests and daily backups',
      'Security, privacy, and code checkups as your user base grows',
    ],
    is_featured: true,
    display_order: 7,
    status: 'published',
  },
];

// Clearly labelled development placeholder projects (no fabricated clients or metrics)
export const FALLBACK_PROJECTS: Project[] = [
  {
    id: 'proj-placeholder-1',
    title: 'All-in-One Company Operations Portal (Sample Placeholder)',
    slug: 'enterprise-operations-platform-sample',
    client_name: null,
    client_authorized: false,
    short_description:
      'Sample project showing how Niforix brings separate company spreadsheets and tools into one simple web portal.',
    description:
      'This entry is a clearly labelled sample placeholder. Replace or archive this item in the Admin Dashboard (/admin/projects) once verified client case studies are ready.',
    challenge:
      'Teams working across several separate tools often spend hours copying data by hand, juggling different logins, and waiting for basic reports.',
    solution:
      'One central web portal where every staff member signs in safely, updates sync automatically, and managers see live progress.',
    deliverables: [
      'Project Plan & Screen Designs',
      'Staff & Manager Web Portal',
      'Connected App Syncing',
      'Testing & Daily Health Alerts',
    ],
    technologies: ['Web Portal', 'Next.js', 'PostgreSQL', 'App Connections', 'Cloud Hosting'],
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Modern architectural structure representing unified business software',
    industry_id: 'ind-fsi',
    industry: FALLBACK_INDUSTRIES[0],
    service_ids: ['srv-software', 'srv-infra'],
    services: [FALLBACK_SERVICES[1], FALLBACK_SERVICES[5]],
    images: [],
    project_url: null,
    is_featured: true,
    display_order: 1,
    status: 'published',
    published_at: new Date().toISOString(),
  },
  {
    id: 'proj-placeholder-2',
    title: 'Cloud Move & Data Safety Upgrade (Sample Placeholder)',
    slug: 'cloud-infrastructure-modernisation-sample',
    client_name: null,
    client_authorized: false,
    short_description:
      'Sample project showing a safe move to reliable cloud hosting with automatic backups and tighter login security.',
    description:
      'This entry is a clearly labelled sample placeholder. Publish verified cloud and privacy projects through /admin/projects when authorised.',
    challenge:
      'Manually managed servers and loose staff permissions raise the risk of unexpected downtime and make privacy audits stressful.',
    solution:
      'A clean cloud hosting setup with automatic daily backups, clear staff access limits, and a tested recovery plan.',
    deliverables: [
      'Cloud Hosting Setup',
      'Login & Privacy Controls',
      'Automatic Backup Plan',
      'Simple Staff Handover Guide',
    ],
    technologies: ['Cloud Hosting', 'PostgreSQL', 'Linux', 'Automatic Backups', 'Login Security'],
    cover_image_url: '/images/hero-architecture.png',
    cover_image_alt: 'Architectural atrium representing dependable cloud systems',
    industry_id: 'ind-gov',
    industry: FALLBACK_INDUSTRIES[3],
    service_ids: ['srv-infra', 'srv-cyber'],
    services: [FALLBACK_SERVICES[5], FALLBACK_SERVICES[2]],
    images: [],
    project_url: null,
    is_featured: true,
    display_order: 2,
    status: 'published',
    published_at: new Date().toISOString(),
  },
  {
    id: 'proj-placeholder-3',
    title: 'Private Company Document Search & Automation (Sample Placeholder)',
    slug: 'governed-knowledge-retrieval-sample',
    client_name: null,
    client_authorized: false,
    short_description:
      'Sample project showing how private AI helps staff find company files and speed up routine tasks safely.',
    description:
      'This entry is a clearly labelled sample placeholder. Update with authorised production case studies via /admin/projects.',
    challenge:
      'Staff often waste hours digging through policy PDFs, manuals, and old folders just to answer a quick question.',
    solution:
      'A private AI search bar that answers questions in seconds, links back to the exact source document, and respects staff permissions.',
    deliverables: [
      'Private Document Library Setup',
      'Simple Search & Question Screen',
      'Answer Accuracy Checks',
      'Staff Permission Controls',
    ],
    technologies: ['AI Search', 'Python', 'PostgreSQL', 'Next.js', 'Login Security'],
    cover_image_url: '/images/about-engineering.png',
    cover_image_alt: 'Minimalist studio workspace representing smart workplace tools',
    industry_id: 'ind-edu',
    industry: FALLBACK_INDUSTRIES[1],
    service_ids: ['srv-ai', 'srv-software'],
    services: [FALLBACK_SERVICES[0], FALLBACK_SERVICES[1]],
    images: [],
    project_url: null,
    is_featured: true,
    display_order: 3,
    status: 'published',
    published_at: new Date().toISOString(),
  },
];

export const FALLBACK_CATEGORIES: ArticleCategory[] = [
  { id: 'cat-arch', name: 'Software & Apps', slug: 'software-architecture', description: 'Plain-English guides to building reliable software.', display_order: 1 },
  { id: 'cat-cloud', name: 'Cloud & Hosting', slug: 'cloud-infrastructure', description: 'Keeping websites and business apps online and affordable.', display_order: 2 },
  { id: 'cat-sec', name: 'Privacy & Safety', slug: 'governance-privacy', description: 'Practical ways to protect customer and company data.', display_order: 3 },
  { id: 'cat-ai', name: 'AI & Data', slug: 'ai-data', description: 'Using AI tools safely in everyday work.', display_order: 4 },
  { id: 'cat-news', name: 'News & Events', slug: 'news-events', description: 'Company news, events attended, and milestones.', display_order: 5 },
  { id: 'cat-partnerships', name: 'Partnerships', slug: 'partnerships', description: 'Company partnerships and collaborations.', display_order: 6 },
];

export const FALLBACK_AUTHORS: Author[] = [
  {
    id: 'auth-niforix',
    name: 'Niforix Team',
    slug: 'niforix-engineering',
    role: 'Product & Engineering Team',
    bio: 'Practical stories and guides from the Niforix software, cloud, and data privacy teams.',
  },
];

export const FALLBACK_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Why Well-Built Software Saves You Money Years Later',
    slug: 'designing-enterprise-software-for-maintainability',
    excerpt:
      'A look at why taking time to build software cleanly from the start prevents costly breakdowns, delays, and rewrites as your business grows.',
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Structured modern architecture representing software maintainability',
    category_id: 'cat-arch',
    category: FALLBACK_CATEGORIES[0],
    author_id: 'auth-niforix',
    author: FALLBACK_AUTHORS[0],
    reading_time_minutes: 4,
    is_featured: true,
    status: 'published',
    published_at: '2026-11-18T09:00:00Z',
    content_blocks: [
      {
        id: 'b1',
        type: 'paragraph',
        text: 'Most business software does not break on launch day. Problems usually show up two or three years later, when the business has grown, needs have changed, and every small update suddenly causes something else to stop working.',
      },
      {
        id: 'b2',
        type: 'heading',
        level: 2,
        text: 'Keep Every Part Clear and Easy to Update',
      },
      {
        id: 'b3',
        type: 'paragraph',
        text: 'Reliable software keeps screens, business rules, and saved records neatly separated. When each piece has one clear job, new developers can understand it quickly and make improvements without breaking what already works.',
      },
      {
        id: 'b4',
        type: 'list',
        style: 'unordered',
        items: [
          'Check information carefully before saving it so messy records never pile up.',
          'Organise customer, order, and account tables cleanly instead of dumping everything into one place.',
          'Run automatic checks before every update goes live so customers do not hit surprise bugs.',
          'Write clear, simple notes explaining how things work so your team is never locked into guesswork.',
        ],
      },
      {
        id: 'b5',
        type: 'quote',
        text: 'Good software feels effortless to improve—even years after the first version launches.',
        attribution: 'Niforix Team',
      },
    ],
  },
  {
    id: 'art-2',
    title: 'Keeping Cloud Costs Predictable Without Slowing Your Team Down',
    slug: 'pragmatic-cloud-governance',
    excerpt:
      'Simple habits that help businesses stay fast and online in the cloud while avoiding surprise monthly server bills and security gaps.',
    cover_image_url: '/images/hero-architecture.png',
    cover_image_alt: 'Modern architectural atrium representing cloud governance',
    category_id: 'cat-cloud',
    category: FALLBACK_CATEGORIES[1],
    author_id: 'auth-niforix',
    author: FALLBACK_AUTHORS[0],
    reading_time_minutes: 4,
    is_featured: true,
    status: 'published',
    published_at: '2026-11-04T09:00:00Z',
    content_blocks: [
      {
        id: 'c1',
        type: 'paragraph',
        text: 'Moving to the cloud makes it quick to launch new websites and apps, but without clear rules, teams can easily end up paying for unused servers and losing track of who has access to what.',
      },
      {
        id: 'c2',
        type: 'heading',
        level: 2,
        text: 'Three Simple Habits That Keep Things Under Control',
      },
      {
        id: 'c3',
        type: 'list',
        style: 'ordered',
        items: [
          'Keep a written template for your server setup so test and live sites always match.',
          'Give each staff member only the permissions they actually need for their daily job.',
          'Turn on automatic spending alerts and health checks before moving busy apps online.',
        ],
      },
    ],
  },
  {
    id: 'art-3',
    title: 'How to Use AI Safely in Everyday Business Work',
    slug: 'moving-applied-ai-to-governed-production',
    excerpt:
      'What separates genuinely helpful AI tools from unreliable demos: clean company files, staff permission checks, and regular human review.',
    cover_image_url: '/images/about-engineering.png',
    cover_image_alt: 'Minimalist studio interior representing governed AI engineering',
    category_id: 'cat-ai',
    category: FALLBACK_CATEGORIES[3],
    author_id: 'auth-niforix',
    author: FALLBACK_AUTHORS[0],
    reading_time_minutes: 4,
    is_featured: false,
    status: 'published',
    published_at: '2026-10-21T09:00:00Z',
    content_blocks: [
      {
        id: 'd1',
        type: 'paragraph',
        text: 'Anyone can put together an AI demo in an afternoon. Building an AI tool that respects who is allowed to see private files, points to real sources, and avoids making things up takes careful planning.',
      },
      {
        id: 'd2',
        type: 'heading',
        level: 2,
        text: 'Test Accuracy Before Going Live',
      },
      {
        id: 'd3',
        type: 'paragraph',
        text: 'Before letting an AI tool handle real work, test it with real company questions, show clear links back to your original documents, and keep a person in charge of important approvals.',
      },
    ],
  },
];

export const FALLBACK_NAVIGATION: NavigationItem[] = [
  { id: 'nav-1', location: 'header', label: 'Home', href: '/', is_external: false, is_enabled: true, display_order: 1 },
  { id: 'nav-2', location: 'header', label: 'About', href: '/about', is_external: false, is_enabled: true, display_order: 2 },
  { id: 'nav-3', location: 'header', label: 'Services', href: '/services', is_external: false, is_enabled: true, display_order: 3 },
  { id: 'nav-4', location: 'header', label: 'Industries', href: '/industries', is_external: false, is_enabled: true, display_order: 4 },
  { id: 'nav-5', location: 'header', label: 'Our Work', href: '/work', is_external: false, is_enabled: true, display_order: 5 },
  { id: 'nav-6', location: 'header', label: 'Media', href: '/media', is_external: false, is_enabled: true, display_order: 6 },
];

// Intentionally empty by default so we never fabricate team members, partners, or testimonials.
// Administrators add verified records via /admin.
export const FALLBACK_TEAM: TeamMember[] = [];
export const FALLBACK_PARTNERS: Partner[] = [];
export const FALLBACK_TESTIMONIALS: Testimonial[] = [];
