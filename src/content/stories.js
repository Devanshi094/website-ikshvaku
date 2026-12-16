/**
 * Portfolio material arranged for the site's visual stories: problems,
 * process paths, tables and demonstrations. Taken from the 2026 portfolio.
 * Where a demonstration uses sample values, the component labels it as an
 * illustration — no client data, results or interfaces are invented here.
 */

/** The four kinds of problem companies bring, each tied to the line of work that answers it. */
export const PROBLEMS = [
    {
        id: 'manual',
        title: 'Someone is doing it by hand.',
        body: 'Details typed from paper forms, documents cross-checked by eye, regulatory returns assembled manually.',
        answer: 'AI & Intelligent Automation',
        ref: 'A.01',
        before: ['Paper form', 'Re-keyed by hand', 'Checked by eye'],
        after: ['Read by OCR', 'Validated by rules', 'Exported on schedule'],
    },
    {
        id: 'volume',
        title: 'The data arrives faster than people can handle it.',
        body: 'Thousands of vendor files and millions of records a day, in varied formats, with nobody noticing when something breaks.',
        answer: 'Data Engineering',
        ref: 'A.02',
        before: ['Files in varied formats', 'Manual daily fixes', 'Silent failures'],
        after: ['Configurable ETL', 'Scheduled pipelines', 'Anomaly alerts'],
    },
    {
        id: 'outgrown',
        title: 'The platform has outgrown its architecture.',
        body: 'A system the business depends on daily, which can no longer keep up but still has to keep meeting its constraints.',
        answer: 'Enterprise Backend & SaaS · Cloud & DevOps',
        ref: 'A.03',
        before: ['One tangled system', 'Risky releases', 'No audit trail'],
        after: ['Secure REST APIs', 'CI/CD releases', 'Role-based access and audit trails'],
    },
    {
        id: 'capacity',
        title: 'The team needs engineers now.',
        body: 'A role or a whole function that needs filling, inside your own process rather than beside it.',
        answer: 'IT Staff Augmentation & Recruitment',
        ref: 'A.06',
        before: ['Open roles', 'Long hiring cycles', 'Fixed capacity'],
        after: ['Shortlisted engineers', 'Working in your tools', 'Scale up or down'],
    },
]

/** The portfolio's sector notes: what each kind of work demands. */
export const SECTOR_GROUPS = [
    {
        title: 'Regulated work',
        body: 'Insurance, finance and healthcare call for validation, audit logs and careful data handling.',
        industries: ['Insurance & Finance', 'Healthcare'],
    },
    {
        title: 'Volume work',
        body: 'HR, education and analytics systems are built around configurable pipelines.',
        industries: ['Recruitment & HR', 'Education', 'Retail & E-Commerce'],
    },
    {
        title: 'Public-facing work',
        body: 'Consumer, media and real estate sites are built for performance and search.',
        industries: ['Consumer Brands', 'Media & News', 'Infrastructure & Real Estate', 'Manufacturing'],
    },
]

export const TEAM_STRENGTH = [
    'Senior AI and system architecture leadership',
    'Backend engineers — Laravel, Django, FastAPI',
    'AI and automation engineers',
    'Data and cloud engineers',
    'WordPress and Shopify specialists',
    'QA, DevOps and deployment',
]

export const WHAT_DOES_NOT_CHANGE = [
    { title: 'Same tools', body: "Engineers work inside the client's own repositories, trackers and communication channels." },
    { title: 'Same standards', body: 'Code review, QA and delivery discipline match the rest of our engagements.' },
    { title: 'Scale either way', body: 'Teams expand or contract as the workload changes.' },
]

/** How a project starts. */
export const START_STEPS = [
    { title: 'Send the problem', body: 'A workload done by hand, a platform that has outgrown itself, or a role to fill.' },
    { title: 'Get an architecture', body: 'A senior architect comes back with how it should be built — not a sales deck.' },
    { title: 'We build and deploy', body: 'Development, QA, deployment and handover, led by the same architect.' },
    { title: 'It keeps running', body: 'Optimisation, monitoring and long-term ownership after launch.' },
]

/** The extraction path, shown as an interactive demonstration. */
export const EXTRACTION_PATH = [
    { title: 'Document input', body: 'A handwritten form or a marksheet arrives as a scan.' },
    { title: 'Recognition', body: 'Layout-aware recognition finds each field, then reads handwriting and print field by field.' },
    { title: 'Validation', body: 'Values are checked against the expected structure before anything is accepted.' },
    { title: 'Structured output', body: 'Results leave as structured JSON or Excel.' },
]

export const HDFC_PIPELINE = [
    { title: 'Access', body: 'CAPTCHA workflow handling' },
    { title: 'Read', body: 'OCR-based parsing of PAN and compliance documents' },
    { title: 'Validate', body: 'Rule-based validation against regulatory logic' },
    { title: 'Export', body: 'Automated structured Excel returns' },
    { title: 'Repeat', body: 'Recurring scheduled compliance processing' },
]

export const RITUAL_PATH = [
    { title: 'Link click', body: 'A creator shares a trackable link.' },
    { title: 'UTM redirect', body: 'The visit is attributed to the creator.' },
    { title: 'Order placed', body: 'The sale happens on the BeautyBarn storefront.' },
    { title: 'Signed webhook', body: 'Orders arrive at a signed endpoint; retries and duplicates are handled.' },
    { title: 'Commission approved', body: 'Each product in a bundle gets its own commission and rule trail.' },
    { title: 'Paid + reference', body: 'Approved and paid are tracked separately, with an append-only audit log.' },
]

export const SPRINTCART_MODULES = [
    { name: 'Genius Card', body: 'NFC-enabled digital business card for field teams and partner networks, with trackable interactions.' },
    { name: 'DigiSafe', body: 'Centralised digital asset management with AI-powered multilingual content and co-branded distribution.' },
    { name: 'Supply Junction', body: 'Enterprise procurement, indent to fulfilment, with multi-level approvals and real-time tracking.' },
    { name: 'Jubilee', body: 'Automated rewards, incentives and loyalty across sales teams and channel partners.' },
]

/** PARI AI in action — the portfolio's illustrative exchange; the response shapes are real. */
export const PARI_EXCHANGE = [
    { from: 'user', text: 'List all interactions from last week.' },
    { from: 'pari', tag: 'SQL_QUERY', text: '12 Jun – card viewed (Mumbai)\n13 Jun – contact saved (Pune)\n15 Jun – shared on WhatsApp\n3 interactions last week.' },
    { from: 'user', text: 'Add emergency contact Ravi, 9876543210' },
    { from: 'pari', tag: 'API_CALL', text: "What is Ravi's relation to you?" },
    { from: 'user', text: "He's my brother." },
]

export const PARI_CALL = `{ "name": "/add-ice-emergency-contacts",
  "method": "PUT",
  "parameters": [
    {"name":"Name","in":"query","value":"Ravi"},
    {"name":"Relation","in":"query","value":"brother"},
    {"name":"ContactNumber","in":"query","value":"9876543210"}],
  "is_api_call": true,
  "missing_parameters": [],
  "follow_up_question": null }`

export const PARI_FACTS = [
    { value: 2, label: 'Products: Genius Card, DigiSafe' },
    { value: 47, label: 'API endpoints modelled' },
    { value: 3, label: 'REST endpoints' },
]

export const MULTI_AGENT = ['DataWorker Agent', 'Analyst Agent', 'FileUpload Agent', 'Graph Generator Agent', 'NoSQL Agent']

export const CRM_PROGRAMME = [
    ['Real Estate CRM', 'Infrastructure', 'Interest and payment modules, on-premise Django deployment'],
    ['Automobile CRM', 'Automotive', 'Survey automation with Salesforce integration'],
    ['Education ERP', 'Education', 'Examinations, attendance, library and CRM modules'],
    ['Pharma Brokerage Billing', 'Pharmaceutical', 'Billing platform with automated email generation'],
    ['Society Management & Accounting', 'Real Estate', 'Multi-role accounting and administration'],
    ['Churn & Segmentation Analytics', 'Customer Analytics', 'Customer segmentation and churn analytics with PySpark and D3.js'],
]

export const WORDPRESS_SITES = [
    ['PS Projects Infra', 'Infrastructure & Real Estate', 'Project showcase system, lead generation forms, corporate UI, SEO'],
    ['Rohit Consultants', 'Consultancy & Professional Services', 'Service listing architecture, professional branding layout, admin content control'],
    ['Travel to Revel', 'Travel & Blogging', 'Blog architecture, SEO implementation, performance and responsive optimisation'],
    ['Yolo Gaming', 'Gaming', 'Customer engagement site, backend API coordination, UI customisation'],
    ['Avenue Consumer', 'Consumer Brand', 'Product showcase pages, inquiry form integration, performance optimisation'],
    ['Wealth News', 'Finance & News', 'Category-based content structure, SEO schema integration, advertisement modules'],
    ['Manufacture in India', 'Industrial & Manufacturing', 'Business listing system, company showcase pages, inquiry workflows'],
    ['Accel Online', 'Corporate Business', 'Service pages, lead generation forms, clean corporate UI'],
    ['Talent Sync Solutions', 'Recruitment & HR', 'Job posting system, dynamic candidate forms, resume upload, admin dashboard'],
]

export const SHOPIFY_STORES = [
    { name: 'Just Love Fine Jewellery', sector: 'Jewellery e-commerce', url: 'justlovefinejewellery.com', shot: 'site-justlove', scope: ['Custom theme modifications', 'Variant logic implementation', 'UI and performance optimisation'] },
    { name: 'ITTUSA', sector: 'Food brand', url: 'ittusa.in', shot: 'site-ittusa', scope: ['Product filtering system', 'Custom Shopify sections', 'Checkout flow optimisation'] },
    { name: 'Dance Design', sector: 'Dance classes & events', url: 'dancedesign.in', shot: 'site-dancedesign', scope: ['Custom product layouts', 'Responsive storefront', 'Marketing integrations'] },
    { name: 'Wmark India', sector: 'Retail e-commerce', url: 'wmarkindia.in', shot: 'site-wmark', scope: ['Complete product catalogue setup', 'Payment gateway integration', 'Store UI customisation'] },
    { name: 'Yoga Clermont', sector: 'Wellness & yoga', scope: ['Multi-language store setup', 'Booking integration', 'Service showcase pages'] },
    { name: 'Asli Music', sector: 'Music merchandise', scope: ['Theme customisation', 'Product configuration logic'] },
]

/** WordPress sites with a live screenshot; the full list is WORDPRESS_SITES. */
export const WORDPRESS_SHOTS = [
    { name: 'PS Projects Infra', url: 'psprojectsinfra.com', shot: 'site-psprojects' },
    { name: 'Rohit Consultants', url: 'rohitconsultants.in', shot: 'site-rohit' },
    { name: 'Travel to Revel', url: 'traveltorevel.com', shot: 'site-traveltorevel' },
    { name: 'Yolo Gaming', url: 'yologaming.in', shot: 'site-yolo' },
]

export const HECKYL_FLOW = [
    { title: 'Ingest', body: 'Multi-source ingestion and data-agnostic upload.' },
    { title: 'Retrieve', body: 'Embeddings and vector search bring the right data in front of the model.' },
    { title: 'Classify', body: 'LLM-based intent classification via Azure OpenAI.' },
    { title: 'Answer', body: 'KPI, revenue and year-on-year analytics answers.' },
    { title: 'Monitor', body: 'Audit logs, history and monitoring dashboards.' },
]

export const NU_FLOW = [
    { title: 'Issue', body: 'Banks issue gift, virtual and NCMC cards.' },
    { title: 'Process', body: 'Transaction processing and expense management.' },
    { title: 'Integrate', body: 'Modules for new banks and the NPCI switch.' },
    { title: 'Comply', body: 'Code changed to meet new regulatory standards.' },
    { title: 'Audit', body: 'Work towards PCI DSS certification with external auditors.' },
]

export const QUALTRICS_FLOW = [
    { title: 'CRM report', body: 'Daily reports arrive from the CRM system.' },
    { title: 'Survey sent', body: 'Feedback surveys go to clients automatically.' },
    { title: 'Response stored', body: 'Responses and user data are managed through Django’s ORM.' },
]

export const HDFC_IMPACT = [
    { value: 'Reduced', label: 'Manual regulatory workload' },
    { value: 'Improved', label: 'Reporting accuracy' },
    { value: 'Scalable', label: 'Compliance automation framework' },
]
