/**
 * One story per named client, told the same way every time: the problem, what
 * we built, the result, and the path the work takes. Taken from the 2026
 * portfolio; nothing here goes beyond what it says.
 *
 * `key` matches the client's logoKey, and becomes the #client-<key> anchor the
 * home page links to.
 */
export const CLIENT_STORIES = [
    {
        key: 'hdfc-life',
        headline: 'A regulatory process with no room for error, now running on a schedule.',
        problem: 'PAN-based verification and regulatory returns meant logging in to a portal, getting past its challenge, reading and cross-checking documents and assembling returns. For an insurer, an incorrect return is a regulatory matter.',
        built: 'A fully automated verification and regulatory processing system that runs the whole cycle as one scheduled pipeline, with rule-based validation before anything reaches a return.',
        result: 'Reduced manual regulatory workload, improved reporting accuracy and a compliance automation framework that can scale.',
        path: ['Access', 'Read', 'Validate', 'Export', 'Repeat'],
    },
    {
        key: 'vervali-systems',
        headline: 'Handwriting and three languages, turned into structured data.',
        problem: 'Handwritten physical forms in several template formats, and academic marksheets in English, Hindi and Gujarati, had to become usable digital data.',
        built: 'Field-level, layout-aware extraction that finds each field, reads handwriting and printed text, and extracts student details, subjects and marks.',
        result: 'Structured JSON and Excel outputs across multiple templates and three languages.',
        path: ['Locate', 'Read', 'Check', 'Emit'],
    },
    {
        key: 'heckyl-technologies',
        headline: 'A financial assistant that answers from the data.',
        problem: 'People needed answers to KPI, revenue and year-on-year analytics questions without digging through the data themselves.',
        built: 'A domain-specific financial chatbot using embeddings and vector search, with LLM-based intent classification via Azure OpenAI and data-agnostic upload from multiple sources.',
        result: 'Questions classified and answered from the right data, with audit logs, history and monitoring dashboards keeping behaviour visible.',
        path: ['Upload', 'Retrieve', 'Classify', 'Answer', 'Monitor'],
    },
    {
        key: 'nu-payment-technologies',
        headline: 'A card platform banks run on.',
        problem: 'Banks issue gift, virtual and NCMC cards on the platform, and it had to connect to new banks and the NPCI switch while meeting new regulatory standards.',
        built: 'Modules to integrate new banks and the NPCI switch, and code changes to meet the new regulatory standards, across card issuing, transaction processing and expense management.',
        result: 'Work with project stakeholders and external audit teams towards PCI DSS certification and other security audits.',
        path: ['Issue', 'Process', 'Integrate', 'Comply', 'Audit'],
    },
    {
        key: 'qualtrics',
        headline: 'Feedback surveys that send themselves.',
        problem: 'Client feedback surveys had to go out based on daily reports from the CRM system.',
        built: 'Python Django software that automates sending the surveys, using Django’s ORM to store and manage responses and user data.',
        result: 'A backend designed to be robust and scalable for a large volume of surveys and data.',
        path: ['CRM report', 'Survey sent', 'Response stored'],
    },
    {
        key: 'superlabs',
        headline: 'AugmntX: developers and clients, linked.',
        problem: 'Clients needed a way to find and hire pre-vetted developers, and developers needed a way in.',
        built: 'AugmntX, a resource augmentation platform on PHP CodeIgniter, with developer profiles browsable by industry and sign-up for developers. Requirements were gathered and analysed with project stakeholders first.',
        result: 'Clients hire developers full-time, part-time or hourly, with a managed service that adds a dedicated success manager.',
        path: ['Requirements', 'Profiles', 'Match', 'Hire', 'Manage'],
    },
    {
        key: 'pentaforce',
        headline: 'SprintCart: a whole channel sales product, built by us.',
        problem: 'Field teams, partner networks, procurement and incentives sat in separate places, and users had to navigate many screens to get simple things done.',
        built: 'SprintCart’s four modules — Genius Card, DigiSafe, Supply Junction and Jubilee — and PARI AI, a multilingual assistant that turns plain-language requests into database answers and API calls.',
        result: 'One product for BFSI channel sales, with a chat assistant that never performs writes itself: it returns a structured call the user’s own session runs.',
        path: ['Genius Card', 'DigiSafe', 'Supply Junction', 'Jubilee', 'PARI AI'],
    },
    {
        key: 'beautybarn',
        headline: 'Analytics and creator payouts for a D2C beauty brand.',
        problem: 'Store, marketing, web-traffic and logistics data lived in different places, and creators needed a fair way to earn on the sales they drive.',
        built: 'BeautyBarn Analytics, with AI-written insights and a chat assistant grounded in the data, and 26 Ritual, an affiliate and creator-payout platform.',
        result: 'Rules compute every number while the AI writes the wording, orders are never counted twice, and the storefront stays untouched.',
        path: ['Link click', 'Order', 'Signed webhook', 'Commission', 'Paid'],
    },
]
