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
  default_seo_title: 'Niforix — Technology Solutions & IT Consulting',
  default_seo_description:
    'Niforix delivers software development, cloud and IT infrastructure, artificial intelligence, internet governance and data privacy, IT consulting, and managed technology services.',
  default_og_image_url: '/images/hero-architecture.png',
  footer_text:
    'Building dependable software, cloud systems, and practical digital solutions for businesses and institutions.',
  about_intro:
    'Niforix is a technology company that builds reliable software, dependable cloud systems, and practical digital tools—explained clearly and built to help your business run better.',
  about_mission:
    'To build dependable, secure, and practical technology solutions that help businesses, institutions, and individuals solve real problems.',
  about_vision:
    'To be a trusted long-term technology partner known for clear thinking, reliable delivery, and lasting quality.',
  about_values: [
    {
      title: 'Built to Last',
      description:
        'We build systems that are reliable, easy to maintain, and ready to grow with your organisation over time.',
    },
    {
      title: 'Clear Communication',
      description:
        'We explain options in plain language, share progress openly, and take responsibility from planning through launch.',
    },
    {
      title: 'Privacy & Security First',
      description:
        'Protecting your data, user access, and system uptime is part of everything we design and support.',
    },
    {
      title: 'True Partnership',
      description:
        'We work closely alongside your team, share knowledge openly, and focus on solutions that fit your real goals.',
    },
  ],
  about_approach: [
    {
      step: '01',
      title: 'Understand & Plan',
      description:
        'We review your goals, existing tools, and security needs before putting together a clear, practical plan.',
    },
    {
      step: '02',
      title: 'Build in Clear Steps',
      description:
        'We develop your system in steady stages with regular reviews and thorough testing so there are no surprises.',
    },
    {
      step: '03',
      title: 'Safe Launch',
      description:
        'Every launch is checked for speed, data protection, and backup recovery before going live to your users.',
    },
    {
      step: '04',
      title: 'Ongoing Support',
      description:
        'We monitor, update, and improve your systems after launch so your technology keeps running smoothly.',
    },
  ],
};

export const FALLBACK_HERO: HeroContent = {
  id: 'fallback-hero',
  eyebrow: null,
  headline: 'Engineering Technology.',
  headline_accent: 'Enabling Possibilities.',
  supporting_text:
    'We build dependable software, cloud systems, and practical AI solutions that help businesses and institutions work smarter.',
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
        'We build dependable software, cloud systems, and practical AI solutions that help businesses and institutions work smarter.',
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
        'Move your systems to the cloud safely, improve reliability, and keep your everyday operations running smoothly.',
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
      headline: 'Practical Intelligence.',
      headline_accent: 'Protected by Design.',
      supporting_text:
        'Helpful AI tools, organised data systems, and strong privacy protection built so your customers and team can trust them.',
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
      'Niforix is a technology partner built to solve real business problems. We build software, set up reliable cloud systems, and put practical AI to work—helping organisations',
    subtitle: 'grow with confidence.',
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
    title: 'How we help your business grow with technology.',
    subtitle: null,
    description:
      'Six practical ways we help—from custom software and smart AI tools to cloud hosting, data privacy, planning, and everyday IT support.',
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
    title: 'Technology tailored to the way your industry works.',
    subtitle: null,
    description:
      'Every sector has its own rules, workflows, and customer expectations. We design solutions that fit your everyday operations.',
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
    title: 'Selected Work',
    subtitle: null,
    description:
      'Examples showing how we solve real business and technology problems. Sample placeholders below can be updated in the admin dashboard.',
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
    title: 'Why organisations work with Niforix.',
    subtitle: null,
    description:
      'Clients choose us when they want clear communication, dependable systems, and technology that keeps working.',
    cta_label: null,
    cta_href: null,
    image_url: null,
    image_alt: null,
    is_enabled: true,
    display_order: 5,
    config: {
      items: [
        {
          title: 'Clear Planning First',
          description:
            'Every project starts with a simple, well-structured plan so your team knows what is being built and why.',
          icon: 'Layers',
        },
        {
          title: 'Privacy & Security Built In',
          description:
            'Data protection, controlled user access, and regular quality checks are standard in everything we build.',
          icon: 'ShieldCheck',
        },
        {
          title: 'One Accountable Team',
          description:
            'Software developers, cloud engineers, privacy specialists, and advisors work together under one roof.',
          icon: 'Cpu',
        },
        {
          title: 'Long-Term Support & Care',
          description:
            'We build systems that are easy for your team to run—and offer ongoing maintenance and monitoring after launch.',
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
    title: 'Recent articles from our team.',
    subtitle: null,
    description:
      'Clear, practical guides on software, cloud systems, data privacy, and artificial intelligence.',
    cta_label: 'Read All Articles',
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
    title: 'Ready to start your next technology project?',
    subtitle: null,
    description:
      'Talk to our team about what you need to build, upgrade, or support—we will help you plan the right next step.',
    cta_label: 'Start a Project',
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
      'Practical AI tools, workflow automation, and smart data systems that save your team time.',
    hero_description:
      'Put artificial intelligence to work in your everyday operations—accurately, safely, and with clear business value.',
    hero_image_url: '/images/about-engineering.png',
    hero_image_alt: 'Clean modern technology studio representing applied AI solutions',
    icon_name: 'Cpu',
    overview:
      'We build practical AI tools designed around real business needs. Whether helping staff find answers faster across company documents, automating repetitive tasks, or turning raw data into clear reports, we focus on accuracy and human control.',
    problems_addressed: [
      'Staff spending hours on repetitive manual tasks and data entry',
      'Important company documents scattered across folders and hard to search',
      'AI experiments that look good in demos but fail in daily work',
      'Concerns about keeping private company and customer data safe',
    ],
    capabilities: [
      'AI Assistants & Workflow Automation',
      'Smart Company Document Search',
      'Automated Report & Data Pipelines',
      'Document Reading & Data Extraction',
      'AI Safety Rules & Quality Checks',
      'Decision Support Dashboards',
    ],
    delivery_approach: [
      { step: '01', title: 'Identify High-Value Tasks', description: 'Find where automation or AI saves the most time with reliable data.' },
      { step: '02', title: 'Data & Privacy Setup', description: 'Ensure company data stays protected with clear access permissions.' },
      { step: '03', title: 'Smooth Integration', description: 'Connect the tools directly into the software your team already uses.' },
      { step: '04', title: 'Quality Monitoring', description: 'Track accuracy, speed, and cost continuously after launch.' },
    ],
    cta_label: 'Discuss AI Solutions',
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
      'Custom websites, business applications, and connected systems built for reliable daily use.',
    hero_description:
      'We design and build reliable software platforms that fit your operations and are easy for your team to grow over time.',
    hero_image_url: '/images/work-systems.png',
    hero_image_alt: 'Architectural precision representing software development',
    icon_name: 'Code2',
    overview:
      'Our software team builds customer portals, internal business tools, and system integrations tailored to how your organisation works. We write clean, well-tested code so your platform stays fast, secure, and straightforward to maintain.',
    problems_addressed: [
      'Older software slowing down your team and daily operations',
      'Disconnected business tools that force staff to copy data manually',
      'Buggy systems that break whenever small updates are made',
      'Websites and portals that feel slow or hard to use on mobile',
    ],
    capabilities: [
      'Custom Web & Customer Portals',
      'Connecting Existing Business Systems (APIs)',
      'Upgrading Older Software Platforms',
      'Automated Testing & Safe Releases',
      'Database Setup & Speed Improvements',
      'Clean, Accessible User Interfaces',
    ],
    delivery_approach: [
      { step: '01', title: 'Discovery & Scoping', description: 'Understand your users, workflows, and goals before writing code.' },
      { step: '02', title: 'Clear System Design', description: 'Plan screens, data structure, and security access clearly.' },
      { step: '03', title: 'Milestone Delivery', description: 'Build in regular stages with demos and testing along the way.' },
      { step: '04', title: 'Launch & Handover', description: 'Verify performance, share clear guides, and support your team.' },
    ],
    cta_label: 'Discuss Software Development',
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
      'Keep your customer and company data safe, follow privacy laws, and build lasting trust online.',
    hero_description:
      'Protect sensitive records, meet data privacy laws, and give your customers confidence that their information is in safe hands.',
    hero_image_url: '/images/work-systems.png',
    hero_image_alt: 'Structured modern facade representing governance and data privacy',
    icon_name: 'ShieldCheck',
    overview:
      'Customers and regulators expect organisations to handle data responsibly. Our Internet Governance & Data Privacy practice helps you map how data is stored and shared, tighten user permissions, meet privacy laws, and protect your digital platforms.',
    problems_addressed: [
      'Unclear visibility over where personal or sensitive data is stored',
      'Staff or external accounts having more system access than they need',
      'Gaps in meeting local and international data protection rules',
      'Lack of clear policies and checks to prevent or handle data incidents',
    ],
    capabilities: [
      'Customer & Company Data Protection Plans',
      'Privacy Checks for Your Websites & Apps',
      'Safe Staff Login & Access Controls',
      'Clear Data & Digital Policy Guidance',
      'Website & Cloud Security Reviews',
      'Preparing for & Handling Data Incidents',
    ],
    delivery_approach: [
      { step: '01', title: 'Privacy & Data Review', description: 'Check what data you collect, where it lives, and who can access it.' },
      { step: '02', title: 'Action Plan', description: 'Prioritise fixes based on real risk and compliance requirements.' },
      { step: '03', title: 'Put Controls in Place', description: 'Set up safer login rules, encryption, and data retention policies.' },
      { step: '04', title: 'Ongoing Checks', description: 'Regular reviews and clear reporting to keep your organisation compliant.' },
    ],
    cta_label: 'Discuss Governance & Privacy',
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
      'Clear technology roadmaps, software selection advice, and practical modernisation planning.',
    hero_description:
      'Make confident technology decisions that match your budget and business goals—with clear, independent advice.',
    hero_image_url: '/images/about-engineering.png',
    hero_image_alt: 'Executive workspace representing IT consulting',
    icon_name: 'Compass',
    overview:
      'We help business leaders and technical teams make smart choices about technology—whether deciding whether to buy or build software, reviewing existing vendors, or planning a step-by-step digital upgrade.',
    problems_addressed: [
      'Technology spending that does not deliver clear business results',
      'Digital upgrade projects stalling because of unclear plans',
      'Being locked into expensive or inflexible software vendors',
      'Needing an independent expert view before major IT investments',
    ],
    capabilities: [
      'Technology Strategy & Planning',
      'Step-by-Step Digital Upgrades',
      'Software & Vendor Selection Advice',
      'Independent System Reviews',
      'IT Rules & Team Workflows',
      'Project Delivery Oversight',
    ],
    delivery_approach: [
      { step: '01', title: 'Review Current Setup', description: 'Talk with your team and inspect existing tools and bottlenecks.' },
      { step: '02', title: 'Practical Roadmap', description: 'Create a realistic step-by-step plan with clear costs and timelines.' },
      { step: '03', title: 'Set Clear Standards', description: 'Agree on goals, responsibilities, and quality checks.' },
      { step: '04', title: 'Guide Delivery', description: 'Stay involved as advisors to keep implementation on track.' },
    ],
    cta_label: 'Discuss IT Consulting',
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
      'Proactive monitoring, regular updates, technical support, and reliable daily care for your systems.',
    hero_description:
      'Keep your business applications and servers fast, updated, and dependable with structured ongoing support.',
    hero_image_url: '/images/hero-architecture.png',
    hero_image_alt: 'Minimalist corporate environment representing managed operations',
    icon_name: 'Activity',
    overview:
      'Launching a system is only the beginning. Our managed services team handles daily health monitoring, software updates, backups, and fast issue resolution so your internal team can focus on your core business.',
    problems_addressed: [
      'Internal teams overwhelmed by constant support requests and fixes',
      'Missed software updates, security patches, and unverified backups',
      'Slow response when critical systems go down',
      'Difficulty keeping full-time specialists for every technology tool',
    ],
    capabilities: [
      'Ongoing Application Care & Updates',
      '24/7 System Health Monitoring',
      'Fast Issue Response & Fixes',
      'Security Updates & Patch Management',
      'Database Care & Backup Verification',
      'Monthly Health & Uptime Reports',
    ],
    delivery_approach: [
      { step: '01', title: 'System Handover Check', description: 'Document your setup, access controls, and monitoring alerts.' },
      { step: '02', title: 'Response Agreements', description: 'Set clear response times and escalation contacts.' },
      { step: '03', title: 'Daily Monitoring & Care', description: 'Run health checks, backups, and scheduled updates automatically.' },
      { step: '04', title: 'Regular Reviews', description: 'Share simple reliability reports and improvement tips.' },
    ],
    cta_label: 'Discuss Managed Services',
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
      'Reliable cloud hosting, safe migrations, secure networks, and automatic backups that keep you online.',
    hero_description:
      'Move your apps and files to reliable cloud servers with predictable costs, strong uptime, and automatic backups.',
    hero_image_url: '/images/hero-architecture.png',
    hero_image_alt: 'Modern architectural space representing cloud infrastructure',
    icon_name: 'Server',
    overview:
      'We help organisations set up, move to, and manage cloud and office-to-cloud systems. From reliable server hosting and automated deployments to disaster backups and cost reviews, we build foundations your business can depend on.',
    problems_addressed: [
      'Unexpected server downtime interrupting staff and customers',
      'Manual server setup causing errors between test and live systems',
      'Rising monthly cloud bills without clear tracking',
      'Office and cloud networks needing cleaner, safer organisation',
    ],
    capabilities: [
      'Cloud Setup & Safe Migration',
      'Repeatable Automated Server Setup',
      'Faster, Safer Software Releases',
      'Secure Office & Cloud Networking',
      'Automated Backups & Disaster Recovery',
      'Cloud Cost & Speed Optimisation',
    ],
    delivery_approach: [
      { step: '01', title: 'System Checkup', description: 'Review your current servers, reliability risks, and monthly costs.' },
      { step: '02', title: 'Cloud Plan', description: 'Design a clean, secure cloud setup and safe migration steps.' },
      { step: '03', title: 'Build & Test', description: 'Set up automated environments and test thoroughly before moving.' },
      { step: '04', title: 'Smooth Move & Alerts', description: 'Switch over cleanly with live monitoring and backup checks.' },
    ],
    cta_label: 'Discuss Cloud & Infrastructure',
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
      'Reliable customer platforms, secure system connections, and strong compliance controls.',
    description:
      'Financial institutions need dependable systems, clear audit trails, and strict security across customer apps and internal operations. We build and support platforms designed for high trust.',
    icon_name: 'Landmark',
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Financial services technology environment',
    challenges: [
      'Strict financial regulations and audit reporting rules',
      'Connecting older core banking systems safely to modern digital apps',
      'Keeping payment and customer platforms available at all times',
    ],
    solutions: [
      'Secure system integration and modern customer portals',
      'Safe cloud hosting and strict user access controls',
      'Automated reporting and reliable data backups',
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
      'Easy-to-use school portals, digital learning tools, and dependable campus systems.',
    description:
      'Schools and universities rely on accessible, steady digital platforms for students, lecturers, and staff. We build unified portals and cloud systems that simplify daily administration.',
    icon_name: 'GraduationCap',
    cover_image_url: '/images/about-engineering.png',
    cover_image_alt: 'Modern educational institution technology environment',
    challenges: [
      'Student records, admissions, and academic results spread across separate tools',
      'Heavy website traffic during registration and exam periods',
      'Limited internal IT staff to maintain growing digital platforms',
    ],
    solutions: [
      'Unified portals for students, faculty, and administration',
      'Flexible cloud hosting that handles peak registration traffic smoothly',
      'Ongoing technical support and data privacy protection',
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
      'Privacy-focused operational systems and reliable infrastructure for care providers.',
    description:
      'Healthcare organisations need quick access to accurate records while keeping sensitive patient details completely private. We build systems with strong access controls and dependable uptime.',
    icon_name: 'HeartPulse',
    cover_image_url: '/images/hero-architecture.png',
    cover_image_alt: 'Clean modern healthcare technology architecture',
    challenges: [
      'Strict patient privacy rules and sensitive medical record protection',
      'Different tools across reception, billing, and care teams not talking to each other',
      'Zero tolerance for system downtime during patient care',
    ],
    solutions: [
      'Role-based staff platforms with clear activity logs',
      'Dependable hosting with encrypted daily backups',
      'Connected scheduling and administrative workflows',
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
      'Accessible public service portals, digital records, and transparent systems.',
    description:
      'Public institutions serve large, diverse communities. We help agencies bring citizen services online, digitise paper workflows, and build secure systems that are easy to maintain.',
    icon_name: 'Building2',
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Public sector infrastructure',
    challenges: [
      'Slow paper-based processes causing delays for citizens and staff',
      'Making online services simple to use on both phones and computers',
      'Keeping public data protected and clearly governed',
    ],
    solutions: [
      'Clean, accessible public service portals',
      'Digital workflow and records management systems',
      'Independent technology advice and system planning',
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
      'Fast operational portals, service automation, and reliable cloud support.',
    description:
      'Telecommunications companies manage large, busy operations where speed and reliability directly affect customers. We support engineering and cloud projects built for high demand.',
    icon_name: 'Radio',
    cover_image_url: '/images/hero-architecture.png',
    cover_image_alt: 'Telecommunications systems',
    challenges: [
      'Managing high volumes of customer and service data every day',
      'Connecting billing, support, and internal network tools',
      'Launching new digital customer services faster',
    ],
    solutions: [
      'Reliable system connections and internal staff portals',
      'Automated software updates and system monitoring',
      'Practical AI tools for faster customer support triage',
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
      'Fast online stores, clear stock visibility, and smooth customer checkout.',
    description:
      'Modern retail depends on fast websites backed by accurate stock, order, and delivery tracking. We build commerce platforms designed for reliability and growth.',
    icon_name: 'ShoppingBag',
    cover_image_url: '/images/about-engineering.png',
    cover_image_alt: 'Modern retail and commerce technology',
    challenges: [
      'Stock numbers and orders not matching between online and in-store sales',
      'Slow pages causing shoppers to leave before checkout',
      'Promotional sales spikes overloading website servers',
    ],
    solutions: [
      'Fast, mobile-friendly storefronts and custom ordering portals',
      'Real-time stock and order syncing across sales channels',
      'Cloud hosting built to handle busy sales periods smoothly',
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
      'Clean product development, scalable cloud setup, and practical technical guidance.',
    description:
      'Growing technology companies need to launch quickly without building messy systems they will have to rebuild later. We partner with founders to build reliable products ready for business customers.',
    icon_name: 'Rocket',
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Modern technology startup foundation',
    challenges: [
      'Turning an early prototype into a dependable product for paying customers',
      'Adding new features quickly without breaking existing ones',
      'Meeting privacy and security expectations of larger business clients',
    ],
    solutions: [
      'Full-stack web and application development',
      'Clean cloud setup with automated testing and backups',
      'Security, privacy, and architecture reviews as you scale',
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
    title: 'Business Operations & Portal Platform (Sample Placeholder)',
    slug: 'enterprise-operations-platform-sample',
    client_name: null,
    client_authorized: false,
    short_description:
      'Sample case study showing how Niforix brings disconnected company tools into one clear web portal.',
    description:
      'This entry is a clearly labelled sample placeholder. Replace or archive this item in the Admin Dashboard (/admin/projects) once verified client case studies are ready.',
    challenge:
      'Teams working across several separate tools often spend too much time copying data by hand, managing scattered logins, and waiting for reports.',
    solution:
      'A unified web portal with role-based permissions, connected data syncing, and clear activity tracking.',
    deliverables: [
      'System Plan & Screen Design',
      'Role-Based Web Operations Portal',
      'Connected System Integration',
      'Testing & Monitoring Setup',
    ],
    technologies: ['Web Portal', 'Next.js', 'PostgreSQL', 'REST API', 'Cloud Hosting'],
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
    title: 'Cloud Migration & Data Privacy Upgrade (Sample Placeholder)',
    slug: 'cloud-infrastructure-modernisation-sample',
    client_name: null,
    client_authorized: false,
    short_description:
      'Sample case study illustrating safe cloud migration, automated backups, and stronger access protection.',
    description:
      'This entry is a clearly labelled sample placeholder. Publish verified cloud and privacy projects through /admin/projects when authorised.',
    challenge:
      'Manually managed servers and scattered user permissions increase downtime risk and make compliance audits harder.',
    solution:
      'Clean cloud hosting setup with automated daily backups, stricter login controls, and clear recovery procedures.',
    deliverables: [
      'Cloud Hosting Setup',
      'Access & Privacy Controls',
      'Automated Backup Plan',
      'Staff Handover Guide',
    ],
    technologies: ['Cloud Hosting', 'PostgreSQL', 'Linux', 'Automated Backups', 'Access Control'],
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
    title: 'Smart Document Search & Workflow Automation (Sample Placeholder)',
    slug: 'governed-knowledge-retrieval-sample',
    client_name: null,
    client_authorized: false,
    short_description:
      'Sample case study showing how practical AI helps teams find documents and automate repetitive work safely.',
    description:
      'This entry is a clearly labelled sample placeholder. Update with authorised production case studies via /admin/projects.',
    challenge:
      'Staff often spend hours searching through policy files, manuals, and historical records stored in different folders.',
    solution:
      'A private document search tool that answers questions with clear source links while respecting staff access permissions.',
    deliverables: [
      'Document Indexing Setup',
      'Private Search Interface',
      'Accuracy & Safety Checks',
      'Access & Audit Controls',
    ],
    technologies: ['AI Search', 'Python', 'PostgreSQL', 'Next.js', 'Access Control'],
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
  { id: 'cat-arch', name: 'Software Architecture', slug: 'software-architecture', description: 'Resilient software engineering patterns.', display_order: 1 },
  { id: 'cat-cloud', name: 'Cloud & Infrastructure', slug: 'cloud-infrastructure', description: 'Cloud reliability and DevOps governance.', display_order: 2 },
  { id: 'cat-sec', name: 'Governance & Privacy', slug: 'governance-privacy', description: 'Internet governance, data protection, and security practices.', display_order: 3 },
  { id: 'cat-ai', name: 'AI & Data', slug: 'ai-data', description: 'Applied AI and institutional data systems.', display_order: 4 },
  { id: 'cat-news', name: 'News & Events', slug: 'news-events', description: 'Company news, industry events attended, and milestones.', display_order: 5 },
  { id: 'cat-partnerships', name: 'Partnerships', slug: 'partnerships', description: 'Strategic technology alliances and institutional partnerships.', display_order: 6 },
];

export const FALLBACK_AUTHORS: Author[] = [
  {
    id: 'auth-niforix',
    name: 'Niforix Engineering Editorial',
    slug: 'niforix-engineering',
    role: 'Architecture & Engineering Practice',
    bio: 'Technical perspectives authored by the Niforix software, cloud, and cybersecurity teams.',
  },
];

export const FALLBACK_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Designing Enterprise Software Systems for Five-Year Maintainability',
    slug: 'designing-enterprise-software-for-maintainability',
    excerpt:
      'Why clear domain boundaries, strict contracts, and boring reliability patterns outperform trend-driven architectures over the full lifecycle of a platform.',
    cover_image_url: '/images/work-systems.png',
    cover_image_alt: 'Structured modern architecture representing software maintainability',
    category_id: 'cat-arch',
    category: FALLBACK_CATEGORIES[0],
    author_id: 'auth-niforix',
    author: FALLBACK_AUTHORS[0],
    reading_time_minutes: 5,
    is_featured: true,
    status: 'published',
    published_at: '2026-11-18T09:00:00Z',
    content_blocks: [
      {
        id: 'b1',
        type: 'paragraph',
        text: 'Most enterprise software does not fail during its first release. It fails three years later when the original implementation team has moved on, business requirements have shifted, and every small modification introduces regressions across unrelated workflows.',
      },
      {
        id: 'b2',
        type: 'heading',
        level: 2,
        text: 'Prioritise Explicit Boundaries Over Premature Abstraction',
      },
      {
        id: 'b3',
        type: 'paragraph',
        text: 'Maintainable platforms treat data models, validation schemas, and service interfaces as first-class contracts. Separating presentation components from database queries and domain rules makes systems dramatically easier to test, audit, and evolve.',
      },
      {
        id: 'b4',
        type: 'list',
        style: 'unordered',
        items: [
          'Enforce end-to-end type safety across database schemas, API routes, and UI components.',
          'Keep relational data properly normalised rather than hiding core entities inside opaque JSON blobs.',
          'Automate linting, type checking, and build verification on every change.',
          'Document architectural decisions alongside the codebase so future engineers understand trade-offs.',
        ],
      },
      {
        id: 'b5',
        type: 'quote',
        text: 'Good enterprise architecture reduces the cognitive load required to make the next safe change.',
        attribution: 'Niforix Engineering Practice',
      },
    ],
  },
  {
    id: 'art-2',
    title: 'Pragmatic Cloud Governance: Balancing Velocity, Security, and Cost',
    slug: 'pragmatic-cloud-governance',
    excerpt:
      'A practical framework for establishing repeatable cloud landing zones, least-privilege IAM, and predictable infrastructure expenditure.',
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
        text: 'Cloud adoption delivers agility only when paired with operational discipline. Without infrastructure-as-code, tagging standards, and clear identity boundaries, organisations quickly accumulate configuration drift and unpredictable monthly bills.',
      },
      {
        id: 'c2',
        type: 'heading',
        level: 2,
        text: 'Start With Three Foundational Guardrails',
      },
      {
        id: 'c3',
        type: 'list',
        style: 'ordered',
        items: [
          'Provision every environment declaratively so staging and production remain reproducible.',
          'Enforce least-privilege access policies and short-lived credentials across human and service identities.',
          'Instrument observability and cost alerts before migrating mission-critical workloads.',
        ],
      },
    ],
  },
  {
    id: 'art-3',
    title: 'Moving Applied AI From Isolated Prototypes to Governed Production',
    slug: 'moving-applied-ai-to-governed-production',
    excerpt:
      'What separates reliable enterprise AI workflows from brittle demos: data hygiene, permission-aware retrieval, and continuous evaluation.',
    cover_image_url: '/images/about-engineering.png',
    cover_image_alt: 'Minimalist studio interior representing governed AI engineering',
    category_id: 'cat-ai',
    category: FALLBACK_CATEGORIES[3],
    author_id: 'auth-niforix',
    author: FALLBACK_AUTHORS[0],
    reading_time_minutes: 5,
    is_featured: false,
    status: 'published',
    published_at: '2026-10-21T09:00:00Z',
    content_blocks: [
      {
        id: 'd1',
        type: 'paragraph',
        text: 'Demonstrating an AI prototype takes hours. Deploying an AI-assisted workflow that respects institutional access controls, cites verifiable sources, and degrades gracefully takes disciplined systems engineering.',
      },
      {
        id: 'd2',
        type: 'heading',
        level: 2,
        text: 'Treat Evaluation as Part of the Product',
      },
      {
        id: 'd3',
        type: 'paragraph',
        text: 'Before integrating language models into operational processes, teams should define representative test datasets, clear failure modes, and human review checkpoints for high-impact actions.',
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
