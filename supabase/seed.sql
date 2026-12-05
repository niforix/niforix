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
  'Niforix — Enterprise Technology & Digital Transformation',
  'We deliver software engineering, IT infrastructure, artificial intelligence, cybersecurity, IT consulting and managed technology services.',
  'Delivering resilient technology systems, cloud infrastructure and digital transformation for modern organisations.',
  'Niforix is a technology solutions company focused on engineering reliable software, resilient cloud infrastructure, and practical digital systems for organisations navigating complex operational challenges.',
  'To engineer dependable, secure, and scalable technology solutions that empower organisations and institutions to operate with clarity and confidence.',
  'To be a trusted long-term technology partner known for architectural rigour, operational excellence, and measurable impact.',
  '[
    {"title": "Engineering Rigour", "description": "We design systems for maintainability, security, and long-term operational resilience rather than short-term expediency."},
    {"title": "Clarity & Accountability", "description": "We communicate plainly, document decisions thoroughly, and take ownership of outcomes from architecture through production."},
    {"title": "Security by Default", "description": "Data protection, access governance, and reliability are embedded into every layer of our engineering and infrastructure delivery."},
    {"title": "Collaborative Partnership", "description": "We work closely alongside client teams, transferring knowledge and aligning technology decisions with organisational goals."}
  ]'::jsonb,
  '[
    {"step": "01", "title": "Discovery & Architecture", "description": "We assess existing systems, operational constraints, and security requirements before proposing a clear technical roadmap."},
    {"step": "02", "title": "Iterative Engineering", "description": "We build in disciplined, transparent delivery cycles with automated testing, code reviews, and continuous validation."},
    {"step": "03", "title": "Resilient Deployment", "description": "Every release is backed by observability, infrastructure-as-code, and controlled rollout procedures."},
    {"step": "04", "title": "Managed Evolution", "description": "We support, optimise, and evolve systems post-launch so technology scales smoothly alongside your organisation."}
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
  'Enterprise software engineering, cloud infrastructure, artificial intelligence and cybersecurity built for mission-critical organisations.',
  'Explore Our Services',
  '/services',
  TRUE,
  'Talk to Our Team',
  '/contact',
  FALSE,
  '/images/hero-slide-1.svg',
  'Architectural node lattice illustration representing connected enterprise systems',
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
      "supporting_text": "Enterprise software engineering, cloud infrastructure, artificial intelligence and cybersecurity built for mission-critical organisations.",
      "primary_cta_label": "Explore Our Services",
      "primary_cta_href": "/services",
      "primary_cta_enabled": true,
      "secondary_cta_label": "Talk to Our Team",
      "secondary_cta_href": "/contact",
      "secondary_cta_enabled": false,
      "image_url": "/images/hero-slide-1.svg",
      "image_url_light": "/images/hero-slide-1-light.svg",
      "image_alt": "Architectural node lattice illustration representing connected enterprise systems",
      "media_type": "illustration",
      "image_position": "center"
    },
    {
      "id": "slide-2",
      "eyebrow": null,
      "headline": "Move to Resilient Cloud.",
      "headline_accent": "Stay Ahead.",
      "supporting_text": "Strategic cloud architecture, migration, DevOps automation and high-availability operations tailored to modern workloads.",
      "primary_cta_label": "Explore Cloud Solutions",
      "primary_cta_href": "/services/it-infrastructure",
      "primary_cta_enabled": true,
      "secondary_cta_label": "Start a Project",
      "secondary_cta_href": "/contact?service=it-infrastructure",
      "secondary_cta_enabled": false,
      "image_url": "/images/hero-slide-2.svg",
      "image_url_light": "/images/hero-slide-2-light.svg",
      "image_alt": "Layered architectural monolith planes representing resilient cloud infrastructure",
      "media_type": "illustration",
      "image_position": "center"
    },
    {
      "id": "slide-3",
      "eyebrow": null,
      "headline": "Applied Intelligence.",
      "headline_accent": "Secured by Design.",
      "supporting_text": "Governed AI workflows, enterprise data pipelines and defence-in-depth cybersecurity engineered for institutional trust.",
      "primary_cta_label": "Explore AI & Security",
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
  ('company_intro', NULL, 'Niforix is a technology and consulting company built to solve real business challenges. We work across software, cloud infrastructure, and artificial intelligence — helping organisations', 'build for what comes next.', NULL, NULL, NULL, TRUE, 1, 'published'),
  ('services', NULL, 'Comprehensive technology services engineered for scale.', NULL, 'Six core practice areas designed to take organisations from technical strategy to resilient production operations.', 'View All Services', '/services', TRUE, 2, 'published'),
  ('industries', NULL, 'Sector-aware solutions for complex operating environments.', NULL, 'We adapt architectural standards, regulatory controls, and delivery models to the distinct realities of each sector.', 'Explore Industries', '/industries', TRUE, 3, 'published'),
  ('featured_projects', NULL, 'Engineering outcomes in practice.', NULL, 'Explore representative technical engagements illustrating our approach to architecture, delivery, and operational quality. Development placeholder entries below can be replaced in the CMS.', 'View All Work', '/work', TRUE, 4, 'published'),
  ('why_choose_us', NULL, 'Technical depth paired with disciplined execution.', NULL, 'Organisations partner with us when system reliability, security, and long-term maintainability matter more than short-term hype.', NULL, NULL, TRUE, 5, 'published'),
  ('insights', NULL, 'Technical thinking from our engineering and advisory teams.', NULL, 'Practical perspectives on software architecture, cloud infrastructure, cybersecurity, and digital transformation.', 'Read All Insights', '/insights', TRUE, 6, 'published'),
  ('final_cta', NULL, 'Ready to architect your next technology initiative?', NULL, 'Speak with our engineering and consulting leads to scope your requirements, modernise existing systems, or establish ongoing managed support.', 'Start a Project', '/contact', TRUE, 7, 'published')
ON CONFLICT (section_key) DO NOTHING;

-- Services (6 Core Practice Areas)
INSERT INTO public.services (
  title, slug, short_description, hero_description, icon_name, overview,
  problems_addressed, capabilities, delivery_approach, is_featured, display_order, status, published_at
) VALUES
(
  'Software Engineering & Development',
  'software-engineering',
  'Custom web platforms, enterprise applications, APIs and system integrations engineered for longevity.',
  'We design and build mission-critical software platforms with clean architecture, strong type safety, and maintainable codebases.',
  'Code2',
  'Our software engineering practice delivers tailored digital platforms, internal operational systems, and high-throughput APIs. We focus on clear domain modelling, automated quality assurance, and architectures that your teams can confidently evolve over years.',
  '["Legacy monolithic applications slowing down operational velocity", "Fragmented business systems lacking reliable API integration", "Unmaintainable codebases with high defect rates and deployment risk", "Customer-facing platforms struggling with performance and accessibility"]'::jsonb,
  '["Enterprise Web & Portal Engineering", "API Design & Systems Integration", "Legacy Application Modernisation", "Automated Testing & CI/CD Pipelines", "Database Architecture & Performance Tuning", "Design Systems & Frontend Engineering"]'::jsonb,
  '[{"step": "01", "title": "Technical Discovery", "description": "Domain mapping, architecture review, and non-functional requirements definition."}, {"step": "02", "title": "System Architecture", "description": "Data modelling, API contracts, security boundaries, and interface prototyping."}, {"step": "03", "title": "Iterative Delivery", "description": "Milestone-driven implementation with automated testing and stakeholder reviews."}, {"step": "04", "title": "Production Readiness", "description": "Observability setup, load validation, documentation, and handover or ongoing support."}]'::jsonb,
  TRUE, 2, 'published', NOW()
),
(
  'IT Infrastructure & Cloud Solutions',
  'it-infrastructure',
  'Resilient cloud architecture, migration, networking and DevOps foundations built for high availability.',
  'Modernise infrastructure with predictable cost governance, automated provisioning, and resilient multi-environment operations.',
  'Server',
  'We help organisations design, migrate, and operate cloud and hybrid infrastructure environments. From infrastructure-as-code to disaster recovery and observability, our engineers build dependable foundations for critical workloads.',
  '["Unpredictable infrastructure downtime and single points of failure", "Manual server provisioning creating configuration drift", "Escalating cloud expenditure without workload visibility", "Complex hybrid environments requiring secure network segmentation"]'::jsonb,
  '["Cloud Architecture & Migration", "Infrastructure as Code (IaC)", "Container Orchestration & DevOps", "Hybrid Network & Identity Foundations", "Backup, Disaster Recovery & Continuity", "Cloud Cost & Performance Optimisation"]'::jsonb,
  '[{"step": "01", "title": "Infrastructure Audit", "description": "Assessment of workloads, dependencies, resilience gaps, and cost profile."}, {"step": "02", "title": "Target Architecture", "description": "Landing zone design, security controls, and phased migration blueprint."}, {"step": "03", "title": "Automated Build", "description": "Repeatable provisioning, CI/CD integration, and staging verification."}, {"step": "04", "title": "Cutover & Monitoring", "description": "Controlled workload transition backed by telemetry and runbooks."}]'::jsonb,
  TRUE, 6, 'published', NOW()
),
(
  'Artificial Intelligence & Emerging Technologies',
  'artificial-intelligence',
  'Practical AI integration, workflow automation, data pipelines and intelligent enterprise tooling.',
  'Move beyond isolated prototypes to governed, reliable AI workflows integrated into real organisational processes.',
  'Cpu',
  'We architect applied artificial intelligence solutions grounded in data quality, governance, and measurable utility. Whether building document intelligence, retrieval-augmented knowledge systems, or automated operational workflows, we prioritise accuracy and control.',
  '["Manual, repetitive knowledge workflows consuming specialist time", "Unstructured institutional data locked across disconnected repositories", "AI pilots lacking evaluation frameworks, guardrails, or production reliability", "Uncertainty around data privacy and model governance"]'::jsonb,
  '["Applied AI & LLM Workflow Integration", "Enterprise Knowledge Search & Retrieval", "Data Engineering & Analytics Pipelines", "Intelligent Document Processing", "AI Governance, Evaluation & Guardrails", "Process Automation & Decision Support"]'::jsonb,
  '[{"step": "01", "title": "Use-Case Feasibility", "description": "Identifying high-leverage workflows with clear data availability and evaluation criteria."}, {"step": "02", "title": "Data & Guardrail Design", "description": "Establishing privacy boundaries, grounding sources, and accuracy benchmarks."}, {"step": "03", "title": "Controlled Integration", "description": "Embedding AI capabilities directly into existing applications and human review loops."}, {"step": "04", "title": "Evaluation & Governance", "description": "Continuous monitoring of output quality, latency, and operational cost."}]'::jsonb,
  TRUE, 1, 'published', NOW()
),
(
  'Internet Governance & Data Privacy',
  'internet-governance-data-privacy',
  'Data protection frameworks, privacy-by-design architecture, security governance and digital trust.',
  'Safeguard sensitive data, meet regulatory obligations, and strengthen institutional trust with structured internet governance and privacy engineering.',
  'ShieldCheck',
  'Responsible digital operations depend on clear governance and rigorous data protection. Our Internet Governance & Data Privacy practice helps organisations establish privacy-by-design architectures, align with data protection regulations, harden identity controls, and maintain verifiable risk governance.',
  '["Unmapped personal data flows creating regulatory and privacy exposure", "Over-privileged access controls and fragmented identity governance", "Compliance readiness gaps across cross-border and regulated operating environments", "Lack of clear policies and technical controls for digital trust and security events"]'::jsonb,
  '["Data Privacy & Protection Frameworks", "Privacy-by-Design Architecture Reviews", "Identity & Access Governance (IAM)", "Digital Policy & Internet Governance Advisory", "Application & Cloud Security Hardening", "Risk Posture & Incident Readiness"]'::jsonb,
  '[{"step": "01", "title": "Governance & Data Audit", "description": "Systematic mapping of data flows, access boundaries, and regulatory obligations."}, {"step": "02", "title": "Risk & Privacy Roadmap", "description": "Clear remediation priorities ranked by privacy impact, compliance, and risk."}, {"step": "03", "title": "Control Implementation", "description": "Enforcing least-privilege policies, encryption standards, and retention controls."}, {"step": "04", "title": "Continuous Assurance", "description": "Ongoing audit readiness, monitoring practices, and governance review cadences."}]'::jsonb,
  TRUE, 3, 'published', NOW()
),
(
  'IT Consulting & Digital Transformation',
  'it-consulting',
  'Technology strategy, architecture advisory, systems selection and pragmatic transformation roadmaps.',
  'Align technology investments with institutional objectives through independent, architecture-led advisory.',
  'Compass',
  'We advise executive and technical leaders on complex technology decisions—from build-versus-buy evaluations and vendor architecture reviews to multi-phase digital modernisation programmes.',
  '["Technology investments misaligned with operational priorities", "Stalled digital transformation initiatives with unclear ownership", "Vendor lock-in and fragmented enterprise software portfolios", "Need for independent technical due diligence and architecture governance"]'::jsonb,
  '["Enterprise Technology Roadmapping", "Digital Modernisation Strategy", "Build vs. Buy & Vendor Evaluation", "Technical Architecture Due Diligence", "IT Governance & Operating Models", "Programme Delivery Oversight"]'::jsonb,
  '[{"step": "01", "title": "Current-State Analysis", "description": "Stakeholder interviews, systems inventory, and operational bottleneck mapping."}, {"step": "02", "title": "Strategic Blueprint", "description": "Prioritised roadmap with realistic sequencing, budget framing, and risk controls."}, {"step": "03", "title": "Governance Alignment", "description": "Defining architecture standards, KPIs, and cross-functional accountability."}, {"step": "04", "title": "Execution Support", "description": "Ongoing advisory oversight to keep delivery aligned with strategic intent."}]'::jsonb,
  TRUE, 4, 'published', NOW()
),
(
  'Managed Technology Services',
  'managed-services',
  'Proactive system administration, application support, monitoring and continuous operational care.',
  'Keep essential applications and infrastructure reliable, updated, and responsive with structured managed support.',
  'Activity',
  'Technology value depends on consistent day-two operations. Our managed services practice provides structured monitoring, patch management, incident response, and ongoing platform maintenance tailored to your operational SLAs.',
  '["Internal teams overwhelmed by reactive maintenance and support tickets", "Inconsistent patching, backups, and system health monitoring", "Slow incident triage impacting business continuity", "Difficulty maintaining specialist operational coverage across modern stacks"]'::jsonb,
  '["Application Maintenance & Lifecycle Care", "24/7 Infrastructure Monitoring & Alerting", "Incident Management & Root-Cause Analysis", "Patch, Security & Dependency Management", "Database Administration & Backup Verification", "Operational Reporting & Capacity Planning"]'::jsonb,
  '[{"step": "01", "title": "Onboarding & Baseline", "description": "System documentation, access governance, and observability instrumentation."}, {"step": "02", "title": "SLA & Runbook Setup", "description": "Clear escalation paths, response targets, and repeatable operational procedures."}, {"step": "03", "title": "Proactive Operations", "description": "Continuous health checks, scheduled maintenance, and preventive optimisation."}, {"step": "04", "title": "Service Reviews", "description": "Regular reliability reporting and recommendations for ongoing improvement."}]'::jsonb,
  TRUE, 5, 'published', NOW()
)
ON CONFLICT (slug) DO NOTHING;

-- Industries
INSERT INTO public.industries (
  name, slug, short_description, description, icon_name, challenges, solutions, is_featured, display_order, status, published_at
) VALUES
(
  'Financial Services',
  'financial-services',
  'Resilient digital platforms, secure API ecosystems and infrastructure governance for regulated financial institutions.',
  'Financial institutions require uncompromising reliability, auditability, and security across customer channels and core operational workflows. We engineer and support systems built for high-trust environments.',
  'Landmark',
  '["Stringent regulatory compliance and audit traceability requirements", "Legacy core systems requiring safe integration with modern digital channels", "High availability expectations across payment and customer platforms"]'::jsonb,
  '["Secure API middleware and channel modernisation", "Cloud infrastructure hardening and identity governance", "Automated compliance monitoring and resilient data pipelines"]'::jsonb,
  TRUE, 1, 'published', NOW()
),
(
  'Education',
  'education',
  'Scalable academic administration portals, digital learning ecosystems and institutional data infrastructure.',
  'Modern educational institutions rely on accessible, dependable digital platforms for students, faculty, and administrators. We build unified portals and cloud infrastructure that simplify institutional operations.',
  'GraduationCap',
  '["Disconnected student records, admissions, and academic workflows", "Seasonal traffic spikes during registration and examination periods", "Limited internal IT capacity for managing distributed systems"]'::jsonb,
  '["Unified institutional portals and role-based workflows", "Elastic cloud infrastructure engineered for peak demand", "Managed support and security governance for campus estates"]'::jsonb,
  TRUE, 2, 'published', NOW()
),
(
  'Healthcare',
  'healthcare',
  'Privacy-first operational systems, secure data interoperability and reliable infrastructure for care providers.',
  'Healthcare organisations depend on uninterrupted access to accurate information while safeguarding sensitive patient records. We design systems with strict access controls and operational continuity.',
  'HeartPulse',
  '["Strict confidentiality and access control requirements for clinical data", "Fragmented operational tools across administrative and care teams", "Zero tolerance for unplanned downtime in critical workflows"]'::jsonb,
  '["Role-based operational platforms with comprehensive audit trails", "High-availability infrastructure and encrypted backup strategies", "Secure system integration and workflow automation"]'::jsonb,
  TRUE, 3, 'published', NOW()
),
(
  'Government & Public Sector',
  'government-public-sector',
  'Accessible citizen service portals, records digitisation and transparent digital public infrastructure.',
  'Public institutions serve diverse populations at scale. We help agencies modernise citizen-facing services, digitise internal workflows, and establish accountable, secure technology foundations.',
  'Building2',
  '["Paper-heavy public service processes causing long turnaround times", "Accessibility and mobile usability requirements across diverse user groups", "Long-term maintainability and sovereign data governance needs"]'::jsonb,
  '["Accessible, standards-compliant digital service portals", "Structured workflow digitisation and records management", "Independent technology advisory and architecture governance"]'::jsonb,
  TRUE, 4, 'published', NOW()
),
(
  'Telecommunications',
  'telecommunications',
  'High-throughput operational tooling, service orchestration and cloud-native infrastructure support.',
  'Telecommunications providers manage vast, distributed operations where performance and automation directly impact service quality. We support engineering and infrastructure initiatives built for scale.',
  'Radio',
  '["High-volume telemetry and operational data across distributed networks", "Complex enterprise BSS/OSS integration landscapes", "Continuous demand for faster digital service provisioning"]'::jsonb,
  '["Scalable API integration layers and internal operations portals", "Automated DevOps pipelines and observability stacks", "Applied AI for operational triage and customer support workflows"]'::jsonb,
  TRUE, 5, 'published', NOW()
),
(
  'Retail & Commerce',
  'retail-commerce',
  'Omnichannel commerce architecture, inventory visibility and resilient customer experiences.',
  'Modern commerce demands fast, dependable digital storefronts backed by real-time inventory, fulfilment, and analytics systems. We engineer commerce architectures designed for conversion and scale.',
  'ShoppingBag',
  '["Inventory and order synchronisation gaps across channels", "Slow storefront performance impacting customer retention", "Peak promotional traffic straining backend systems"]'::jsonb,
  '["High-performance web platforms and headless commerce integrations", "Real-time ERP and inventory synchronisation pipelines", "Cloud autoscaling and performance optimisation"]'::jsonb,
  TRUE, 6, 'published', NOW()
),
(
  'Startups & Technology',
  'startups-technology',
  'Production-grade product engineering, scalable cloud foundations and fractional technical architecture.',
  'High-growth technology companies need to ship quickly without accumulating crippling architectural debt. We partner with founders and engineering leads to build foundations ready for enterprise customers.',
  'Rocket',
  '["Transitioning early prototypes into secure, enterprise-ready platforms", "Scaling engineering velocity while maintaining code quality", "Establishing cloud security and reliability practices for enterprise buyers"]'::jsonb,
  '["Full-stack product engineering with clean, modular architecture", "Cloud infrastructure-as-code and CI/CD automation", "Security posture hardening and technical architecture reviews"]'::jsonb,
  TRUE, 7, 'published', NOW()
)
ON CONFLICT (slug) DO NOTHING;

-- Article Categories & Authors (Development Placeholders)
INSERT INTO public.article_categories (name, slug, description, display_order) VALUES
  ('Software Architecture', 'software-architecture', 'Patterns and practices for resilient, maintainable software systems.', 1),
  ('Cloud & Infrastructure', 'cloud-infrastructure', 'Modern cloud operations, DevOps, and reliability engineering.', 2),
  ('Governance & Privacy', 'governance-privacy', 'Internet governance, data protection, and security frameworks.', 3),
  ('AI & Data', 'ai-data', 'Applied artificial intelligence and enterprise data engineering.', 4),
  ('News & Events', 'news-events', 'Company news, industry events attended, and institutional milestones.', 5),
  ('Partnerships', 'partnerships', 'Strategic technology alliances and ecosystem partnerships.', 6)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.authors (name, slug, role, bio) VALUES
  ('Niforix Engineering Editorial', 'niforix-engineering', 'Architecture & Engineering Practice', 'Technical perspectives authored by the Niforix software, cloud, and security engineering teams.')
ON CONFLICT (slug) DO NOTHING;
