-- Niforix Corporate Website & CMS
-- Development Seed Data (Clearly labelled development placeholders — replace with verified production content via /admin)

INSERT INTO public.website_settings (
  site_name,
  tagline,
  logo_light_url,
  contact_email,
  contact_phone,
  office_address,
  business_hours,
  social_links,
  default_seo_title,
  default_seo_description,
  footer_text,
  about_intro,
  about_mission,
  about_vision,
  about_values,
  about_approach
) VALUES (
  'Niforix',
  'Engineering Technology. Enabling Possibilities.',
  '/images/niforix-logo.png',
  'hello@niforix.com',
  '+234 (0) 800 000 0000',
  'Development Placeholder Address — Update in Admin Settings',
  'Monday – Friday, 8:00 AM – 6:00 PM',
  '{"linkedin": "https://linkedin.com/company/niforix", "facebook": "https://facebook.com/niforix", "instagram": "https://instagram.com/niforix", "twitter": "https://x.com/niforix"}'::jsonb,
  'Niforix — Websites, Apps, Cloud & Smart Technology',
  'Niforix builds custom websites and business apps, sets up reliable cloud hosting, creates helpful AI tools, protects your data, and supports your everyday technology.',
  'Building reliable websites, business apps, cloud systems, and practical digital tools for growing organisations.',
  'Niforix is a technology company that builds websites, business apps, cloud systems, and smart digital tools—explained simply and built to help your organisation run smoothly.',
  'To build reliable, easy-to-use, and secure technology that helps businesses and institutions solve everyday problems and grow.',
  'To be the technology partner organisations trust for clear advice, dependable work, and tools that make everyday work easier.',
  '[
    {"title": "Built to Last", "description": "We build tools that work reliably every day, are easy to update, and can grow as your business grows."},
    {"title": "Plain, Honest Talk", "description": "We explain everything in everyday language, keep you updated, and take full ownership from idea to launch."},
    {"title": "Safety & Privacy First", "description": "Keeping your customer details, staff accounts, and business records safe is built into everything we make."},
    {"title": "Real Partnership", "description": "We work closely with your team, show you how everything works, and focus on what actually helps your business."}
  ]'::jsonb,
  '[
    {"step": "01", "title": "Listen & Plan", "description": "We learn how your business works, look at the tools you already use, and agree on a clear plan before starting."},
    {"step": "02", "title": "Build Step by Step", "description": "We build your system in clear stages and show you progress along the way, so there are never any surprises."},
    {"step": "03", "title": "Safe Launch", "description": "Before anything goes live, we check that it is fast, easy to use, and backed up safely."},
    {"step": "04", "title": "Stay Supported", "description": "After launch, we watch over your system, keep it updated, and help whenever your team needs changes."}
  ]'::jsonb
) ON CONFLICT DO NOTHING;

-- CMS-Controlled Multi-Slide Floating Hero
INSERT INTO public.hero_content (
  eyebrow,
  headline,
  headline_accent,
  supporting_text,
  primary_cta_label,
  primary_cta_href,
  primary_cta_enabled,
  secondary_cta_label,
  secondary_cta_href,
  secondary_cta_enabled,
  image_url,
  image_url_light,
  image_alt,
  media_type,
  image_position,
  background_treatment,
  text_alignment,
  layout_variant,
  overlay_opacity,
  floating_scroll,
  autoplay_seconds,
  slides,
  is_enabled,
  status,
  published_at
) VALUES (
  NULL,
  'Engineering Technology.',
  'Enabling Possibilities.',
  'We build custom websites, business apps, reliable cloud hosting, and helpful AI tools that make everyday work faster and easier.',
  'Explore Our Services',
  '/services',
  TRUE,
  'Talk to Our Team',
  '/contact',
  FALSE,
  '/images/hero-slide-1.svg',
  '/images/hero-slide-1-light.svg',
  'Architectural node lattice illustration representing connected technology systems',
  'illustration',
  'center',
  'immersive',
  'center',
  'floating-immersive',
  48,
  TRUE,
  6,
  '[
    {
      "id": "slide-1",
      "eyebrow": null,
      "headline": "Engineering Technology.",
      "headline_accent": "Enabling Possibilities.",
      "supporting_text": "We build custom websites, business apps, reliable cloud hosting, and helpful AI tools that make everyday work faster and easier.",
      "primary_cta_label": "Explore Our Services",
      "primary_cta_href": "/services",
      "primary_cta_enabled": true,
      "secondary_cta_label": "Talk to Our Team",
      "secondary_cta_href": "/contact",
      "secondary_cta_enabled": false,
      "image_url": "/images/hero-slide-1.svg",
      "image_url_light": "/images/hero-slide-1-light.svg",
      "image_alt": "Architectural node lattice illustration representing connected technology systems",
      "media_type": "illustration",
      "image_position": "center"
    },
    {
      "id": "slide-2",
      "eyebrow": null,
      "headline": "Move to Reliable Cloud.",
      "headline_accent": "Stay Ahead.",
      "supporting_text": "Keep your business online around the clock with fast cloud servers, automatic backups, and zero stress over downtime.",
      "primary_cta_label": "Explore Cloud Solutions",
      "primary_cta_href": "/services/it-infrastructure",
      "primary_cta_enabled": true,
      "secondary_cta_label": "Start a Project",
      "secondary_cta_href": "/contact?service=it-infrastructure",
      "secondary_cta_enabled": false,
      "image_url": "/images/hero-slide-2.svg",
      "image_url_light": "/images/hero-slide-2-light.svg",
      "image_alt": "Layered architectural planes representing reliable cloud systems",
      "media_type": "illustration",
      "image_position": "center"
    },
    {
      "id": "slide-3",
      "eyebrow": null,
      "headline": "Smart Tools.",
      "headline_accent": "Safe by Design.",
      "supporting_text": "Use AI to save hours of repetitive work while keeping your company files and customer details private and protected.",
      "primary_cta_label": "Explore AI & Privacy",
      "primary_cta_href": "/services/artificial-intelligence",
      "primary_cta_enabled": true,
      "secondary_cta_label": "Speak With Advisors",
      "secondary_cta_href": "/contact",
      "secondary_cta_enabled": false,
      "image_url": "/images/hero-slide-3.svg",
      "image_url_light": "/images/hero-slide-3-light.svg",
      "image_alt": "Geometric security lattice illustration with subtle focal node",
      "media_type": "illustration",
      "image_position": "center"
    }
  ]'::jsonb,
  TRUE,
  'published',
  NOW()
);

-- Homepage Sections Configuration
INSERT INTO public.homepage_sections (section_key, eyebrow, title, subtitle, description, cta_label, cta_href, is_enabled, display_order, status) VALUES
  ('company_intro', NULL, 'Niforix helps businesses and institutions turn everyday problems into simple, reliable technology. From custom websites and apps to cloud hosting and helpful AI, we help you', 'work smarter and grow with confidence.', NULL, NULL, NULL, TRUE, 1, 'published'),
  ('services', NULL, 'How we can help your business.', NULL, 'Six clear services—from building your website or app and helpful AI tools to setting up cloud servers, protecting customer data, and supporting your team.', 'View All Services', '/services', TRUE, 2, 'published'),
  ('industries', NULL, 'Solutions shaped around your industry.', NULL, 'Every business is different. We build tools that fit your rules, your staff workflows, and what your customers expect.', 'Explore Industries', '/industries', TRUE, 3, 'published'),
  ('featured_projects', NULL, 'Examples of What We Build', NULL, 'Sample projects showing how we bring scattered tools together, move systems safely to the cloud, and save teams hours of manual work.', 'View All Work', '/work', TRUE, 4, 'published'),
  ('why_choose_us', NULL, 'Why businesses like working with us.', NULL, 'People come to us when they want technology explained clearly, delivered on time, and supported properly after launch.', NULL, NULL, TRUE, 5, 'published'),
  ('insights', NULL, 'Stories & Guides From Our Team', NULL, 'Easy-to-read guides on building better software, keeping your business safe online, and using new technology wisely.', 'Read All Blog Posts', '/blog', TRUE, 6, 'published'),
  ('final_cta', NULL, 'Ready to start your next project?', NULL, 'Tell us what you want to build, fix, or improve. We will listen carefully and walk you through simple, practical options.', 'Talk to Our Team', '/contact', TRUE, 7, 'published')
ON CONFLICT (section_key) DO NOTHING;

-- Services (6 Core Practice Areas)
INSERT INTO public.services (
  title, slug, short_description, hero_description, icon_name, overview,
  problems_addressed, capabilities, delivery_approach, is_featured, display_order, status, published_at
) VALUES
(
  'Artificial Intelligence & Emerging Technologies',
  'artificial-intelligence',
  'Smart tools that answer questions, handle repetitive paperwork, and save your team hours every week.',
  'Put modern AI to work inside your business—saving staff time while keeping your private information safe.',
  'Cpu',
  'We build practical AI tools around real everyday tasks. Whether helping your staff find answers inside company files in seconds, sorting customer requests, or turning messy spreadsheets into clear summaries, we keep everything simple, accurate, and under your team’s control.',
  '["Staff spending hours every week on repetitive typing and manual paperwork", "Important files, guides, and records buried across folders where nobody can find them", "AI tools that look impressive in a demo but make mistakes in everyday work", "Worries about company or customer information leaking to public AI websites"]'::jsonb,
  '["Helpful AI Assistants & Task Automation", "Fast Search Across Company Files", "Automatic Reports & Data Summaries", "Reading & Sorting Invoices, Forms, and PDFs", "Safety Rules & Accuracy Checks", "Simple Dashboards for Better Decisions"]'::jsonb,
  '[{"step": "01", "title": "Find Time-Savers", "description": "Pick the everyday tasks where automation saves your team the most hours."}, {"step": "02", "title": "Lock Down Privacy", "description": "Keep company files private so only the right staff can see each answer."}, {"step": "03", "title": "Connect to Your Tools", "description": "Plug the AI tool straight into the software your team already uses."}, {"step": "04", "title": "Check Quality Daily", "description": "Review accuracy, speed, and running costs so the tool stays helpful."}]'::jsonb,
  TRUE, 1, 'published', NOW()
),
(
  'Software Engineering & Development',
  'software-engineering',
  'Custom websites, customer portals, and business apps built to fit the exact way you work.',
  'Get reliable websites and business software designed for real people—fast, easy to use, and simple to update later.',
  'Code2',
  'Off-the-shelf software rarely fits every part of a growing business. We build custom websites, customer self-service portals, internal dashboards, and tools that connect your existing apps together—so your staff stop copying data by hand.',
  '["Old, clunky software slowing down your team every single day", "Having to copy customer details manually from one app or spreadsheet into another", "Websites and apps that break whenever small updates are made", "Pages that load slowly or feel awkward to use on a mobile phone"]'::jsonb,
  '["Custom Websites & Customer Portals", "Connecting Your Existing Apps Together", "Upgrading Old & Slow Business Software", "Built-In Testing So Updates Stay Safe", "Clean, Fast Databases & Speed Tuning", "Simple Designs Easy to Use on Any Screen"]'::jsonb,
  '[{"step": "01", "title": "Understand Your Work", "description": "Listen to your staff and customers so we build only what you truly need."}, {"step": "02", "title": "Design Every Screen", "description": "Plan simple layouts, user permissions, and clear flows before building."}, {"step": "03", "title": "Build With Previews", "description": "Share working versions in stages so you can test and give feedback early."}, {"step": "04", "title": "Launch & Train", "description": "Go live smoothly with simple guides and ongoing support for your team."}]'::jsonb,
  TRUE, 2, 'published', NOW()
),
(
  'Internet Governance & Data Privacy',
  'internet-governance-data-privacy',
  'Keep customer and company records safe, follow privacy laws, and earn lasting trust online.',
  'Protect sensitive records, meet data privacy rules without confusion, and give your customers peace of mind.',
  'ShieldCheck',
  'Customers and regulators expect you to take good care of personal information. We help you see where your data is stored, tighten staff login permissions, meet local and international privacy rules, and prevent costly leaks before they happen.',
  '["Not knowing where customer or staff personal files are stored or who has copies", "Employees or former contractors still having access to systems they do not need", "Confusion over how to meet local and international data privacy laws", "No clear checklist for preventing or handling a security or data leak"]'::jsonb,
  '["Customer & Company Data Protection Plans", "Privacy Checks for Your Websites & Apps", "Safe Staff Logins & Access Permissions", "Clear Company Data & Internet Policies", "Website & Cloud Security Checkups", "Incident Planning & Readiness Guides"]'::jsonb,
  '[{"step": "01", "title": "Check Your Data", "description": "See what information you collect, where it lives, and who can open it."}, {"step": "02", "title": "Clear Fix List", "description": "Focus first on the biggest risks and legal requirements."}, {"step": "03", "title": "Put Protections In", "description": "Set up safer logins, encrypted storage, and clear data rules."}, {"step": "04", "title": "Regular Checkups", "description": "Review permissions and policies regularly so you stay protected."}]'::jsonb,
  TRUE, 3, 'published', NOW()
),
(
  'IT Consulting & Digital Transformation',
  'it-consulting',
  'Honest, plain-English advice on which software to choose, what to upgrade, and how to plan your budget.',
  'Make smart technology choices without getting lost in sales pitches—with clear, independent guidance built around your budget.',
  'Compass',
  'Not sure whether to buy off-the-shelf software or build your own? Stuck with tools that do not talk to each other? We give business leaders straightforward advice, clear cost breakdowns, and a realistic step-by-step plan.',
  '["Spending money every month on software that your team barely uses", "Upgrade projects getting stuck because nobody owns a clear plan", "Feeling trapped with an expensive vendor who is slow to make changes", "Wanting an honest second opinion before signing a big IT contract"]'::jsonb,
  '["Clear Technology Planning & Budgets", "Step-by-Step Digital Upgrades", "Help Choosing & Comparing Vendors", "Independent Checkups on Current Tools", "Simple IT Rules & Team Workflows", "Guiding Projects From Start to Finish"]'::jsonb,
  '[{"step": "01", "title": "Review What You Have", "description": "Talk with your team and spot where time and money are being wasted."}, {"step": "02", "title": "Build a Clear Plan", "description": "Lay out practical steps, honest costs, and realistic timelines."}, {"step": "03", "title": "Set Simple Standards", "description": "Agree on goals, roles, and how success will be measured."}, {"step": "04", "title": "Stay Beside You", "description": "Support your team while changes roll out so nothing drifts."}]'::jsonb,
  TRUE, 4, 'published', NOW()
),
(
  'Managed Technology Services',
  'managed-services',
  'Daily monitoring, regular updates, backups, and fast help whenever anything goes wrong.',
  'Keep your websites, apps, and servers fast, updated, and dependable—without hiring a huge in-house IT team.',
  'Activity',
  'Building a website or app is just step one. Our support team keeps watch every day, installs security updates, checks your backups, and fixes issues quickly so your staff can focus on running the business.',
  '["Your staff losing work time fixing recurring tech glitches and bugs", "Important updates getting skipped and backups never actually tested", "Waiting days for help when an important business app slows down or stops", "Too expensive to hire full-time specialists for every piece of software"]'::jsonb,
  '["Ongoing App Updates & Bug Fixes", "Round-the-Clock System Watching", "Fast Help & Problem Solving", "Timely Security Updates & Patches", "Database Care & Backup Testing", "Simple Monthly Health Reports"]'::jsonb,
  '[{"step": "01", "title": "System Check & Setup", "description": "Review your setup, organise logins, and turn on health alerts."}, {"step": "02", "title": "Clear Response Times", "description": "Agree on how fast we respond and who to contact anytime."}, {"step": "03", "title": "Daily Care & Backups", "description": "Run regular updates, speed checks, and backup tests automatically."}, {"step": "04", "title": "Monthly Catch-Ups", "description": "Send plain-English updates and tips to keep things running smoothly."}]'::jsonb,
  TRUE, 5, 'published', NOW()
),
(
  'IT Infrastructure & Cloud Solutions',
  'it-infrastructure',
  'Reliable cloud hosting, safe file transfers, office-to-cloud networks, and automatic backups.',
  'Keep your business tools online and fast with well-organised cloud servers, clear monthly costs, and automatic backups.',
  'Server',
  'We set up, move, and look after the servers your websites and business tools run on. Whether moving away from an unreliable server or lowering bloated monthly cloud bills, we build a steady setup you do not have to worry about.',
  '["Websites or internal tools crashing right when customers or staff need them", "Manual server changes causing bugs between test versions and live sites", "Monthly cloud bills creeping higher with no clear explanation why", "Office computers and cloud files needing cleaner, safer organisation"]'::jsonb,
  '["Cloud Setup & Safe Moves", "Clean, Repeatable Server Setup", "Faster, Safer Website & App Updates", "Safe Office & Cloud Connections", "Automatic Backups & Quick Recovery", "Lowering Monthly Cloud Bills"]'::jsonb,
  '[{"step": "01", "title": "Check Current Setup", "description": "Inspect your servers, downtime risks, and monthly hosting bills."}, {"step": "02", "title": "Plan the Move", "description": "Design a cleaner, safer cloud setup and step-by-step move plan."}, {"step": "03", "title": "Build & Test Safely", "description": "Set everything up and test thoroughly before touching your live site."}, {"step": "04", "title": "Smooth Switch & Alerts", "description": "Move over without disruption, backed by live alerts and backups."}]'::jsonb,
  TRUE, 6, 'published', NOW()
)
ON CONFLICT (slug) DO NOTHING;

-- Industries
INSERT INTO public.industries (
  name, slug, short_description, description, icon_name, challenges, solutions, is_featured, display_order, status, published_at
) VALUES
(
  'Financial Services',
  'financial-services',
  'Safe customer apps, smooth connections to existing banking tools, and strong record-keeping.',
  'Banks, lenders, and finance teams need systems that stay online, keep clear records, and protect every transaction. We build and support tools that customers and regulators can trust.',
  'Landmark',
  '["Strict financial rules and detailed record-keeping requirements", "Connecting older banking software safely to modern mobile and web apps", "Keeping payment and customer platforms available around the clock"]'::jsonb,
  '["Modern customer portals connected safely to existing finance tools", "Reliable cloud hosting with strict staff login permissions", "Automatic reporting and verified daily backups"]'::jsonb,
  TRUE, 1, 'published', NOW()
),
(
  'Education',
  'education',
  'Simple school portals, online learning tools, and reliable systems for busy registration periods.',
  'Schools and universities need easy-to-use websites and portals for students, teachers, and admin staff. We bring records together and make sure sites stay fast even on exam and registration days.',
  'GraduationCap',
  '["Student records, admissions, and exam results scattered across separate tools", "Websites slowing down or crashing during busy registration and result days", "Small internal IT teams stretched thin managing growing school portals"]'::jsonb,
  '["All-in-one portals for students, lecturers, and school administrators", "Flexible cloud hosting that handles sudden traffic spikes smoothly", "Ongoing support and strong protection for student records"]'::jsonb,
  TRUE, 2, 'published', NOW()
),
(
  'Healthcare',
  'healthcare',
  'Private, easy-to-use systems for clinics and hospitals where patient details stay strictly protected.',
  'Clinics and healthcare providers need fast access to accurate patient information while keeping private medical records strictly confidential. We build dependable systems with clear staff access controls.',
  'HeartPulse',
  '["Strict patient privacy rules and sensitive medical record protection", "Separate tools at reception, billing, and care desks not sharing updates", "Zero room for system downtime while caring for patients"]'::jsonb,
  '["Staff portals where each person sees only what their role allows", "Dependable cloud hosting with encrypted daily backups", "Connected booking, billing, and clinic workflows"]'::jsonb,
  TRUE, 3, 'published', NOW()
),
(
  'Government & Public Sector',
  'government-public-sector',
  'Clear online public services, digital records, and dependable tools built for everyone.',
  'Public agencies serve thousands of everyday citizens. We help move slow paper forms online, organise records cleanly, and build public portals that work smoothly on any phone or computer.',
  'Building2',
  '["Slow paper-based requests causing long queues and delays for citizens", "Making online services easy for everyone to use on basic phones and computers", "Keeping public records safe, organised, and easy to audit"]'::jsonb,
  '["Clean, mobile-friendly public service portals", "Digital forms and organised records management", "Clear technology planning and long-term support"]'::jsonb,
  TRUE, 4, 'published', NOW()
),
(
  'Telecommunications',
  'telecommunications',
  'Fast staff portals, automated customer support tools, and dependable cloud support.',
  'Telecoms teams handle huge volumes of daily customer and service requests where speed matters. We build internal tools, connect separate billing and support apps, and automate routine checks.',
  'Radio',
  '["Handling large amounts of daily customer and service activity", "Connecting billing, customer support, and internal service tools", "Launching new online customer features faster without breaking old ones"]'::jsonb,
  '["Reliable connections between existing apps and clear staff dashboards", "Automated software checks, updates, and live system alerts", "Helpful AI tools that sort and speed up customer support requests"]'::jsonb,
  TRUE, 5, 'published', NOW()
),
(
  'Retail & Commerce',
  'retail-commerce',
  'Fast online stores, accurate stock counts, and smooth checkout experiences for shoppers.',
  'Retail businesses lose sales when websites are slow or stock counts do not match. We build fast online shops and order portals that keep your stock, payments, and deliveries in sync.',
  'ShoppingBag',
  '["Stock numbers and orders getting out of sync between online and physical shops", "Slow product pages causing shoppers to leave before paying", "Holiday or promo sales spikes crashing the website"]'::jsonb,
  '["Fast, mobile-friendly online stores and custom ordering portals", "Live stock and order syncing across all your sales channels", "Cloud hosting ready to handle big promo and holiday traffic smoothly"]'::jsonb,
  TRUE, 6, 'published', NOW()
),
(
  'Startups & Technology',
  'startups-technology',
  'Turn your product idea into a reliable app ready for real paying customers.',
  'New tech companies need to launch fast without building messy software they have to throw away and rewrite later. We work alongside founders to build clean, reliable products ready to grow.',
  'Rocket',
  '["Turning an early idea or demo into a dependable product for paying customers", "Adding new features quickly without breaking what already works", "Meeting the security and privacy standards bigger business buyers expect"]'::jsonb,
  '["Complete web and mobile-ready app development", "Clean cloud setup with automatic tests and daily backups", "Security, privacy, and code checkups as your user base grows"]'::jsonb,
  TRUE, 7, 'published', NOW()
)
ON CONFLICT (slug) DO NOTHING;

-- Article Categories & Authors (Development Placeholders)
INSERT INTO public.article_categories (name, slug, description, display_order) VALUES
  ('Software & Apps', 'software-architecture', 'Plain-English guides to building reliable software.', 1),
  ('Cloud & Hosting', 'cloud-infrastructure', 'Keeping websites and business apps online and affordable.', 2),
  ('Privacy & Safety', 'governance-privacy', 'Practical ways to protect customer and company data.', 3),
  ('AI & Data', 'ai-data', 'Using AI tools safely in everyday work.', 4),
  ('News & Events', 'news-events', 'Company news, events attended, and milestones.', 5),
  ('Partnerships', 'partnerships', 'Company partnerships and collaborations.', 6)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.authors (name, slug, role, bio) VALUES
  ('Niforix Team', 'niforix-engineering', 'Product & Engineering Team', 'Practical stories and guides from the Niforix software, cloud, and data privacy teams.')
ON CONFLICT (slug) DO NOTHING;
