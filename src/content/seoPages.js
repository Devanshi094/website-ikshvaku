/**
 * Content for the service landing pages.
 *
 * Written from the 2026 company portfolio. "Evidence" entries are projects the
 * portfolio documents; "scoping" lists are options, never delivered work. No
 * ratings, prices, reviews or client results are stated anywhere.
 */


/* ------------------------------------------------------------------ */
/* Service landing pages                                               */
/* ------------------------------------------------------------------ */

export const SERVICE_PAGES = [
    {
        slug: 'custom-software-development',
        name: 'Custom Software Development',
        short: 'Platforms, APIs and internal systems built around your process.',
        title: 'Custom Software Development Company | Ikshvaku Solutions',
        description:
            'Custom software built around your process: platforms, APIs and internal systems on Laravel, Django and FastAPI, led end to end by a senior architect.',
        h1: 'Custom software development, led by the architect who builds it',
        intro: [
            'Ready-made software works until your process stops fitting it. Ikshvaku Solutions designs and builds custom software for the parts of a business that off-the-shelf tools handle badly: unusual workflows, regulated processes, heavy data, or products that are the business itself.',
            'Every project is led end to end by a senior architect. The person who makes the first design decisions is the person accountable when the system is running in production, with no hand-off after the demo.',
        ],
        builds: [
            { title: 'Business platforms', body: 'Booking, session tracking, billing and usage management behind an admin dashboard, on secure REST APIs and an optimised MySQL architecture.' },
            { title: 'APIs and integrations', body: 'Secure REST API design, role-based access and audit trails, so other systems and your own interfaces can rely on one source of truth.' },
            { title: 'Internal tools and portals', body: 'CRM, ERP and billing systems for the teams who run the business every day, built around the way they already work.' },
            { title: 'Product platforms', body: 'Multi-module products and marketplaces, from a channel sales platform to a developer-hiring platform, built to be operated for years.' },
            { title: 'Modernising legacy processes', body: 'Moving large legacy processes onto maintainable foundations, with validation, QA and a written handover.' },
        ],
        tech: ['Laravel', 'Django', 'FastAPI', 'CodeIgniter', 'React', 'MySQL', 'PostgreSQL', 'REST APIs', 'Docker'],
        evidence: [
            { title: 'Gaming Cafe Management System', body: 'A Laravel platform for booking, session tracking, billing and usage management, with an admin dashboard.', to: '/projects#more-work' },
            { title: 'SprintCart for Pentaforce', body: 'A BFSI channel sales product in four modules: Genius Card, DigiSafe, Supply Junction and Jubilee.', to: '/projects#client-pentaforce' },
            { title: 'AugmntX for Superlabs', body: 'A resource-augmentation platform on PHP CodeIgniter linking developers and clients.', to: '/projects#client-superlabs' },
            { title: 'Survey automation for Qualtrics', body: 'Python Django software that sends client feedback surveys from daily CRM reports.', to: '/projects#client-qualtrics' },
        ],
        audience: [
            'A process that is done by hand, or in spreadsheets, and should not be',
            'A system that has outgrown its original architecture',
            'A product idea that needs an architect and an engineering team, not a template',
        ],
        faqs: [
            { q: 'What is custom software development?', a: 'It is software designed and built for one organisation\'s specific process, instead of bought as a generic product. You get the workflows, data model and access rules your business actually uses.' },
            { q: 'How long does a custom software project take?', a: 'It depends on scope, the number of user roles, integrations and data to migrate. We begin with architecture and technical discovery, so the plan, phases and timeline are based on your actual requirements rather than a guess.' },
            { q: 'How can we work with you?', a: 'There are three ways in, all run with the same discipline: project delivery of a defined system, dedicated engineers embedded in your team, or a managed platform where we keep owning a running system.' },
            { q: 'Do you maintain the software after launch?', a: 'Yes, if you want us to. The managed platforms model covers monitoring and incident response, iterative feature delivery, cost and performance optimisation and long-term maintenance.' },
            { q: 'Where are you based?', a: 'Our office is in Vasai West, Maharashtra. We work with clients across India and abroad.' },
        ],
        related: ['erp-software-development', 'crm-development', 'web-application-development', 'ai-development-automation'],
    },

    {
        slug: 'ai-development-automation',
        name: 'AI Development & Automation',
        short: 'OCR, document processing, LLM and multi-agent systems.',
        title: 'AI Development & Automation Company | Ikshvaku Solutions',
        description:
            'AI development and automation: OCR and document processing, LLM and RAG integrations, multi-agent systems and compliance automation, built for production.',
        h1: 'AI development and automation for work still done by hand',
        intro: [
            'The most useful AI in a business is rarely a chatbot on a website. It is a system that reads documents, checks them against rules, answers questions from your own data, and hands exceptions to a person. That is the work we build: AI that reads, decides and acts on documents and data that people used to handle.',
            'Our AI systems are designed to be controlled. Calculations come from rules rather than from a model, answers come from your data, validation runs before anything is accepted, and logs keep behaviour visible.',
        ],
        builds: [
            { title: 'OCR and document processing automation', body: 'Engines that read printed and handwritten documents, locate each field, check values against the expected structure and emit structured JSON or Excel.' },
            { title: 'LLM integrations and RAG', body: 'Retrieval with embeddings and vector search, intent classification and domain-specific assistants that answer from your data.' },
            { title: 'Business automation', body: 'Recurring, scheduled processes: logging in, reading, validating and exporting, including CAPTCHA workflow handling and regulatory automation.' },
            { title: 'Multi-agent systems', body: 'A supervisor agent coordinating specialised agents, with conflict resolution, retry logic, failure isolation and sandboxing.' },
            { title: 'AI integration into existing software', body: 'Adding assistants and automation to platforms you already run, with the assistant returning structured actions your own session executes.' },
        ],
        tech: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'Azure OpenAI', 'RAG', 'Qdrant', 'Chroma', 'OCR', 'NLP'],
        evidence: [
            { title: 'PAN automation for HDFC Life', body: 'A scheduled pipeline that handles the portal challenge, reads and cross-checks documents with OCR, validates against regulatory rules and exports structured Excel returns.', to: '/projects#client-hdfc-life' },
            { title: 'Document intelligence for Vervali Systems', body: 'Layout-aware extraction of handwritten forms and academic marksheets in English, Hindi and Gujarati.', to: '/projects#client-vervali-systems' },
            { title: 'Financial conversational AI for Heckyl', body: 'A domain-specific assistant for KPI, revenue and year-on-year questions, using embeddings, vector search and Azure OpenAI intent classification.', to: '/projects#client-heckyl-technologies' },
            { title: 'PARI AI for Pentaforce', body: 'A multilingual assistant that turns plain-language requests into database answers and structured API calls, and never performs writes itself.', to: '/projects#client-pentaforce' },
        ],
        audience: [
            'Teams re-keying data from forms, PDFs or portals',
            'Regulated processes where an incorrect output is costly',
            'Businesses whose data is rich but impossible to question quickly',
        ],
        faqs: [
            { q: 'What is AI automation?', a: 'It is using AI to take over repeatable work that needs reading or judgement: extracting data from documents, classifying requests, answering questions from your data, or running a multi-step process on a schedule, with people handling the exceptions.' },
            { q: 'Can AI read handwritten documents?', a: 'It can, with the right design. We have built field-level, layout-aware extraction that converts handwritten physical forms into structured data across multiple templates. Accuracy depends on the documents, so we validate values against the expected structure before output.' },
            { q: 'How do you keep AI answers reliable?', a: 'We keep the model away from arithmetic and decisions that rules can make, ground answers in your data, use rule-based validation for regulated outputs, and keep audit logs and monitoring. In one analytics platform the rules compute every number and the AI only writes the wording.' },
            { q: 'Can you add AI to software we already use?', a: 'Yes. LLM integrations, RAG and assistants can be added to existing platforms. A good pattern is an assistant that returns a structured action for the user\'s own session to run, so it stays stateless and safe.' },
            { q: 'Do you build OCR software?', a: 'Yes. OCR and document processing automation is a core part of our AI work, covering printed and handwritten source documents.' },
        ],
        related: ['custom-software-development', 'cloud-devops-services', 'crm-development'],
    },

    {
        slug: 'erp-software-development',
        name: 'ERP Software Development',
        short: 'ERP modules built around your process, not the other way round.',
        title: 'ERP Software Development Company | Ikshvaku Solutions',
        description:
            'Custom ERP software development: modules, role-based access and audit trails built around your process. Education ERP, billing and accounting delivered.',
        h1: 'ERP software development shaped around how your business runs',
        intro: [
            'An ERP only helps if it matches the way people really work. We develop custom ERP systems where each module is designed from your process, with the right users seeing and changing the right data, and a record of who did what.',
            'We build only what the process needs and keep it maintainable: a clean data model, secure REST APIs, role-based access and audit trails, with the option to integrate with the tools you already use.',
        ],
        builds: [
            { title: 'Process-first module design', body: 'We map your workflow before choosing modules, so the system follows the business rather than a vendor\'s menu.' },
            { title: 'Role-based access and audit trails', body: 'Multi-role administration, with each user limited to their own work and actions recorded.' },
            { title: 'Billing and accounting', body: 'Billing platforms with automated email generation, and multi-role accounting and administration.' },
            { title: 'Records, attendance and examinations', body: 'Modules for examinations, attendance, library and CRM, delivered as one system for an education client.' },
            { title: 'Reporting and analytics', body: 'Dashboards and exports that answer the questions managers actually ask, from the same data the operations use.' },
        ],
        tech: ['Django', 'Laravel', 'FastAPI', 'MySQL', 'PostgreSQL', 'REST APIs', 'Role-based access'],
        evidence: [
            { title: 'Education ERP', body: 'Examinations, attendance, library and CRM modules in one system.', to: '/projects#crm-erp' },
            { title: 'Pharma Brokerage Billing', body: 'A billing platform with automated email generation.', to: '/projects#crm-erp' },
            { title: 'Society Management & Accounting', body: 'Multi-role accounting and administration for real estate societies.', to: '/projects#crm-erp' },
            { title: 'Real Estate CRM', body: 'Interest and payment modules, deployed on-premise on Django.', to: '/projects#crm-erp' },
        ],
        scoping: [
            'Inventory and purchase management',
            'Sales, quotations and invoicing',
            'Production planning and job tracking',
            'Payroll and HR records',
            'Dashboards and management reporting',
        ],
        audience: [
            'Companies running on spreadsheets and disconnected tools',
            'Organisations whose workflow no ready-made ERP fits without heavy workarounds',
            'Teams that want to own the system and change it as the business changes',
        ],
        faqs: [
            { q: 'What is custom ERP software development?', a: 'It is building an enterprise resource planning system for one company\'s specific workflows, instead of configuring a generic product. The modules, screens, permissions and reports follow your process.' },
            { q: 'Custom ERP or ready-made ERP?', a: 'A ready-made ERP can be quicker for standard processes. Custom is stronger when your workflow is unusual or a competitive advantage. We explain the trade-offs in our article on custom versus ready-made ERP.' },
            { q: 'Which ERP modules can you build?', a: 'We scope modules from your process. Delivered examples include examinations, attendance, library, billing and accounting. Other modules, such as inventory or production tracking, are scoped once we understand your workflow.' },
            { q: 'Can the ERP be deployed on our own servers?', a: 'Yes. For example, we delivered a real estate CRM as an on-premise Django deployment. We also deploy on AWS, Azure and GCP.' },
        ],
        related: ['custom-software-development', 'crm-development', 'cloud-devops-services'],
    },

    {
        slug: 'crm-development',
        name: 'CRM Development',
        short: 'Custom CRM systems that fit how your team sells and follows up.',
        title: 'CRM Development Company | Ikshvaku Solutions',
        description:
            'Custom CRM development: lead and payment tracking, survey automation and Salesforce integration, and churn analytics. Real estate and automotive CRMs built.',
        h1: 'CRM development that follows how your team really sells',
        intro: [
            'A CRM fails when it makes people work for the system. We build custom CRMs and CRM integrations around your actual pipeline: how enquiries arrive, who follows up, what gets recorded and what leadership needs to see.',
            'Because we also build the data pipelines and automation around a CRM, it can feed reporting, surveys and analytics instead of being a place where data goes to sit.',
        ],
        builds: [
            { title: 'Custom CRM systems', body: 'Lead, interest and payment tracking built around your own stages and roles.' },
            { title: 'CRM integrations', body: 'Connecting a CRM to other systems, including Salesforce integration for survey automation.' },
            { title: 'Automation around the CRM', body: 'Daily CRM reports that trigger client feedback surveys automatically.' },
            { title: 'Customer analytics', body: 'Segmentation and churn analytics over large customer data using PySpark, with D3.js reporting.' },
            { title: 'Deployment where you need it', body: 'Cloud or on-premise, including on-premise Django deployments.' },
        ],
        tech: ['Django', 'Laravel', 'Salesforce integration', 'PySpark', 'D3.js', 'MySQL', 'PostgreSQL'],
        evidence: [
            { title: 'Real Estate CRM', body: 'Interest and payment modules, with an on-premise Django deployment.', to: '/projects#crm-erp' },
            { title: 'Automobile CRM', body: 'Survey automation with Salesforce integration.', to: '/projects#crm-erp' },
            { title: 'Survey automation for Qualtrics', body: 'Surveys sent automatically from daily CRM reports.', to: '/projects#client-qualtrics' },
            { title: 'Churn & Segmentation Analytics', body: 'Customer segmentation and churn analytics with PySpark and D3.js.', to: '/projects#crm-erp' },
        ],
        audience: [
            'Sales teams tracking leads and payments across spreadsheets and chats',
            'Businesses that need their CRM to talk to surveys, billing or analytics',
            'Companies whose process does not fit the standard CRM stages',
        ],
        faqs: [
            { q: 'Should we build a custom CRM or use an existing one?', a: 'If a standard CRM fits your process, use it. We build custom when your stages, payment tracking or integrations are specific, and we also build the integrations that connect an existing CRM to your other systems.' },
            { q: 'Can you integrate with Salesforce?', a: 'Yes. We delivered an automobile CRM with survey automation and Salesforce integration.' },
            { q: 'Can a CRM trigger automated actions?', a: 'Yes. For Qualtrics we built software that sends client feedback surveys automatically from the daily reports of the CRM system.' },
            { q: 'Can you analyse customer churn?', a: 'Yes. We have built customer segmentation and churn analytics with PySpark and D3.js reporting.' },
        ],
        related: ['erp-software-development', 'custom-software-development', 'ai-development-automation'],
    },

    {
        slug: 'web-application-development',
        name: 'Web Application Development',
        short: 'Secure, scalable web applications and corporate sites.',
        title: 'Web Application Development Company | Ikshvaku Solutions',
        description:
            'Web application development on React, Laravel, Django and FastAPI: platforms, dashboards and corporate websites, built secure and engineered to scale.',
        h1: 'Web application development engineered for production',
        intro: [
            'A web application is more than screens. It is authentication, data, background work, integrations and an interface that stays fast as it grows. We build web applications and corporate websites with the backend and the interface designed together.',
            'Our stack choices follow the load: Laravel, Django and FastAPI for the platform, React and Next.js for the interface, PostgreSQL or MySQL for data, and Docker for repeatable deployment.',
        ],
        builds: [
            { title: 'Business web platforms', body: 'Admin dashboards, role-based access and reporting for platforms that run daily operations.' },
            { title: 'Marketplaces and portals', body: 'Two-sided platforms, for example creators and admins, or developers and clients, with approvals, payouts and history.' },
            { title: 'Dashboards and analytics', body: 'Business intelligence platforms that bring store, marketing, traffic and logistics data into one place.' },
            { title: 'Corporate websites', body: 'WordPress sites where layout, content structure and forms are built into the theme, with admin content control, SEO structure and performance optimisation.' },
            { title: 'Secure APIs', body: 'REST APIs designed for security and performance, over an optimised database.' },
        ],
        tech: ['React', 'Next.js', 'TypeScript', 'Laravel', 'Django', 'FastAPI', 'PostgreSQL', 'Redis', 'WordPress', 'Docker'],
        evidence: [
            { title: '26 Ritual for BeautyBarn', body: 'An affiliate and creator-payout platform on React, TypeScript, FastAPI and PostgreSQL.', to: '/projects#client-beautybarn' },
            { title: 'BeautyBarn Analytics', body: 'A business intelligence platform on Next.js, FastAPI, PostgreSQL and Redis with role- and module-level permissions.', to: '/projects#client-beautybarn' },
            { title: 'HR Recruitment Platform for Talent Sync Solutions', body: 'Job posting, application and resume workflows with an admin job dashboard and recruitment automation.', to: '/projects#more-work' },
            { title: 'WordPress corporate sites', body: 'Corporate and industry sites across infrastructure, consultancy, travel, gaming and manufacturing.', to: '/projects#web-commerce' },
        ],
        audience: [
            'Businesses that need a custom platform, portal or dashboard',
            'Companies that need a corporate website that can be managed in-house',
            'Product teams that need an engineering partner for the backend and the interface',
        ],
        faqs: [
            { q: 'What is the difference between a website and a web application?', a: 'A website mostly presents content. A web application lets users log in and do things: book, pay, approve, upload or manage records. We build both.' },
            { q: 'Which technologies do you use?', a: 'We choose for the load: Laravel, Django and FastAPI on the backend, React and Next.js on the frontend, PostgreSQL or MySQL for data and Docker for deployment.' },
            { q: 'Do you build WordPress websites?', a: 'Yes. Our WordPress work has layouts, content structure and forms built into the theme rather than assembled from add-ons, with admin controls so your team can manage its own content.' },
            { q: 'Will the site be built for search engines?', a: 'SEO structure and performance optimisation are part of our WordPress builds, and the HR recruitment platform was tuned for SEO and performance from launch.' },
        ],
        related: ['custom-software-development', 'shopify-development', 'cloud-devops-services'],
    },

    {
        slug: 'shopify-development',
        name: 'Shopify Development',
        short: 'Custom Shopify themes, variant logic and checkout optimisation.',
        title: 'Shopify Development Company in India | Ikshvaku Solutions',
        description:
            'Shopify development in India: custom themes, variant logic, product filtering, checkout optimisation and payment integrations. Six stores delivered.',
        h1: 'Shopify development, engineered at theme level',
        intro: [
            'A store that only configures apps eventually hits their limits. We build Shopify storefronts at theme level: custom sections, product configuration logic, filtering and checkout flows designed around how your customers buy.',
            'Our Shopify work spans jewellery, food, dance, wellness, music and retail, which means we have already solved variants, catalogues, multi-language setups and booking.',
        ],
        builds: [
            { title: 'Custom theme development', body: 'Theme modifications and custom sections, so the store looks and behaves like your brand.' },
            { title: 'Variant logic and product configuration', body: 'Variants and configuration modelled for your products, such as metal, stone, size and finish.' },
            { title: 'Product filtering and catalogue', body: 'Filtering systems and catalogue architecture for stores with many products.' },
            { title: 'Checkout optimisation', body: 'Checkout treated as a flow, with payment gateway and marketing integrations.' },
            { title: 'Multi-language and booking', body: 'Multi-language store setups and booking integration for service brands.' },
        ],
        tech: ['Shopify', 'Liquid', 'Custom sections', 'Payment gateways', 'Marketing integrations'],
        stores: [
            { name: 'Just Love Fine Jewellery', sector: 'Jewellery e-commerce', url: 'justlovefinejewellery.com', shot: 'site-justlove', scope: 'Custom theme modifications, variant logic, UI and performance optimisation.' },
            { name: 'ITTUSA', sector: 'Food brand', url: 'ittusa.in', shot: 'site-ittusa', scope: 'Product filtering, custom Shopify sections, checkout optimisation.' },
            { name: 'Dance Design', sector: 'Dance classes and events', url: 'dancedesign.in', shot: 'site-dancedesign', scope: 'Custom product layouts, responsive storefront, marketing integrations.' },
            { name: 'Wmark India', sector: 'Retail e-commerce', url: 'wmarkindia.in', shot: 'site-wmark', scope: 'Complete product catalogue setup, payment gateway integration, store UI customisation.' },
        ],
        evidence: [
            { title: 'Yoga Clermont', body: 'Multi-language store setup, booking integration and service showcase pages.', to: '/projects#web-commerce' },
            { title: 'Asli Music', body: 'Theme customisation and product configuration logic for music merchandise.', to: '/projects#web-commerce' },
        ],
        audience: [
            'Brands that have outgrown a stock theme',
            'Stores with complex variants or large catalogues',
            'Businesses that want booking or multi-language features on Shopify',
        ],
        faqs: [
            { q: 'What is the difference between theme development and installing apps?', a: 'Apps add features from outside and can slow a store or conflict with each other. Theme-level development builds the behaviour into your store, which is usually faster and easier to maintain.' },
            { q: 'Can you handle products with many variants?', a: 'Yes. For a jewellery store we modelled variant logic around metal, stone, size and finish.' },
            { q: 'Can you improve our checkout?', a: 'Yes. We optimise checkout as a flow, including payment gateway and marketing integrations.' },
            { q: 'Do you build Shopify stores in other languages?', a: 'Yes, we have set up multi-language stores from the theme up.' },
        ],
        related: ['web-application-development', 'custom-software-development'],
    },

    {
        slug: 'cloud-devops-services',
        name: 'Cloud & DevOps',
        short: 'AWS, Azure and GCP infrastructure, CI/CD and orchestration.',
        title: 'Cloud & DevOps Services | Ikshvaku Solutions',
        description:
            'Cloud and DevOps services: AWS, Azure and GCP, Docker, CI/CD, Airflow orchestration and monitoring, treated as part of the design and not a deployment step.',
        h1: 'Cloud and DevOps, treated as part of the design',
        intro: [
            'Infrastructure decisions shape how a system behaves under load, how fast it can change and what it costs to run. We treat cloud and DevOps as part of the architecture from the first decision, not as a step at the end.',
            'We work across AWS, Azure and GCP, with containerised services, automated releases, orchestration for scheduled data work, and monitoring so problems are seen before users report them.',
        ],
        builds: [
            { title: 'Cloud infrastructure', body: 'AWS, Azure and GCP infrastructure designed for the load it has to carry.' },
            { title: 'Containers and releases', body: 'Docker containerisation and image pipelines, with CI/CD pipelines and release automation.' },
            { title: 'Production serving', body: 'Nginx and Gunicorn production serving for Django and FastAPI services.' },
            { title: 'Orchestration', body: 'Airflow orchestration and scheduling, including migration from legacy cloud functions to DAGs.' },
            { title: 'Monitoring and cost', body: 'Monitoring, logging and cost optimisation so the system stays visible and affordable.' },
        ],
        tech: ['AWS', 'Azure', 'GCP', 'Docker', 'CI/CD', 'Nginx', 'Gunicorn', 'Airflow', 'BigQuery'],
        evidence: [
            { title: 'GCP Cloud Composer migration', body: 'Large legacy processes moved from Cloud Functions to Airflow DAGs with sensors, BigQuery operations and a validated handover.', to: '/projects#data-platforms' },
            { title: 'PARI AI on Azure', body: 'A FastAPI assistant containerised with Docker and served on Azure App Service.', to: '/projects#client-pentaforce' },
            { title: 'Django and FastAPI services', body: 'Dockerised services behind Nginx and Gunicorn, deployed across AWS, Azure and GCP.', to: '/services#A-04' },
        ],
        audience: [
            'Teams releasing by hand and wanting repeatable CI/CD',
            'Data teams moving scheduled processes onto Airflow',
            'Businesses with cloud bills they cannot explain',
        ],
        faqs: [
            { q: 'Which cloud platforms do you work with?', a: 'AWS, Azure and GCP.' },
            { q: 'Can you move our scheduled jobs to Airflow?', a: 'Yes. We migrated large legacy processes from Cloud Functions to Airflow DAGs, with sensors, BigQuery operations, scheduling rules and a validated handover.' },
            { q: 'Do you set up CI/CD?', a: 'Yes. CI/CD pipelines and release automation are part of the DevOps work, with Docker image pipelines.' },
            { q: 'Do you only do DevOps for software you built?', a: 'We do DevOps as part of our own builds and can also take on infrastructure and release work for systems your team already runs.' },
        ],
        related: ['custom-software-development', 'ai-development-automation', 'web-application-development'],
    },
]

export const serviceBySlug = (slug) => SERVICE_PAGES.find((p) => p.slug === slug)
