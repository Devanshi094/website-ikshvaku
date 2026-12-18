/**
 * Blog articles. Written for the questions buyers actually ask, from our own
 * delivery experience and the 2026 portfolio. We deliberately publish no
 * price figures or statistics we cannot source: where a figure is a common
 * industry rule of thumb, the text says so.
 *
 * Block types: h2, p, ul, ol, note.
 */

export const BLOG_DATE = '2026-12-17'

export const BLOG_POSTS = [
    {
        slug: 'custom-software-development-cost-in-india',
        title: 'Custom Software Development Cost in India: What Actually Drives the Price',
        metaTitle: 'Custom Software Development Cost in India | Ikshvaku',
        description:
            'What decides the cost of custom software in India: scope, roles, integrations, data, compliance and engagement model, plus what to ask for in a quote.',
        category: 'Planning',
        readMinutes: 6,
        published: BLOG_DATE,
        intro:
            'Almost every conversation about custom software starts with the same question: how much will it cost? The honest answer is that a price without a scope is not information. This guide explains what moves the cost of custom software in India, how engagement models change it, and what to ask for so you can compare quotes properly.',
        related: ['custom-software-development'],
        blocks: [
            { type: 'h2', text: 'Why there is no single price' },
            { type: 'p', text: 'Two projects described as a "booking system" can differ by a factor of ten in effort. One has a single user type and a calendar. The other has customers, staff, managers and accountants, payment integrations, reports and an audit trail. The price follows the work, and the work is decided by the details of your process.' },
            { type: 'h2', text: 'The factors that move the cost' },
            { type: 'ul', items: [
                'Scope and number of workflows. Each distinct process, screen and rule adds design, build and testing effort.',
                'User roles and permissions. A system with several roles, each seeing different data, takes longer than one with a single login.',
                'Integrations. Connecting to payment gateways, accounting tools, a CRM or a government or bank API is often the least predictable part of a project.',
                'Data. Volume, the state of the existing data and the need to migrate it from old systems can outweigh the new features.',
                'Compliance and security. Regulated processes need validation, audit logs and careful data handling.',
                'AI components. Reading documents or answering questions from data adds model work, testing on real samples and validation rules.',
                'Infrastructure. Cloud setup, CI/CD, monitoring and the expected load all need design and effort.',
                'Quality assurance. Proper testing is part of the cost. Removing it only moves the cost to after launch.',
            ] },
            { type: 'h2', text: 'How the engagement model changes what you pay for' },
            { type: 'p', text: 'There are three common ways to work with an engineering team. With project delivery, a defined system is architected, built, deployed and handed over. With dedicated teams, engineers join your own structure and you pay for capacity over time. With a managed platform, the team keeps owning a running system you depend on daily. Fixed scope suits a well-understood system. Capacity suits ongoing work whose shape keeps changing.' },
            { type: 'h2', text: 'What to ask for in a quote' },
            { type: 'ol', items: [
                'A written scope that lists what is included and what is not.',
                'A phased plan, so you can see what the first usable release contains.',
                'The assumptions behind the estimate, such as the number of integrations and the data volume.',
                'How changes to scope are handled and priced.',
                'What the handover includes: documentation, QA and deployment support.',
                'What happens after launch: who monitors, fixes and improves the system.',
            ] },
            { type: 'h2', text: 'Costs people forget' },
            { type: 'p', text: 'Hosting, third-party services and licences recur every month. Maintenance recurs too: software needs fixes, updates and small changes for as long as it is used. A commonly quoted rule of thumb is to budget a meaningful percentage of the original build cost each year for upkeep. Treat that as a planning heuristic rather than a guarantee, and ask any vendor how they price ongoing support.' },
            { type: 'h2', text: 'How to reduce cost without reducing quality' },
            { type: 'ul', items: [
                'Start with the narrowest workflow that delivers real value and build outward.',
                'Decide the architecture first. Fixing a poor architecture later is expensive.',
                'Reuse proven components instead of inventing new ones for standard problems.',
                'Keep the same senior person accountable from design to production, so decisions are not re-litigated after each hand-off.',
            ] },
            { type: 'note', text: 'We do not publish price lists, because a figure without your scope would mislead you. If you send us the problem, a senior architect will come back with an architecture and a phased plan you can price against.' },
        ],
    },

    {
        slug: 'erp-software-for-manufacturing-companies',
        title: 'ERP Software for Manufacturing Companies: What to Plan Before You Build or Buy',
        metaTitle: 'ERP Software for Manufacturing Companies | Ikshvaku',
        description:
            'A practical guide to ERP for manufacturers: the modules that matter, signs you have outgrown spreadsheets, and how to roll out an ERP in phases.',
        category: 'ERP',
        readMinutes: 6,
        published: BLOG_DATE,
        intro:
            'Manufacturing businesses run on connected decisions: what to buy, what to make, what is in stock and what has been promised to customers. When those decisions live in separate spreadsheets and people\'s heads, mistakes and delays follow. An ERP connects them. This guide covers what an ERP for manufacturing usually includes and how to approach it sensibly.',
        related: ['erp-software-development'],
        blocks: [
            { type: 'h2', text: 'Signs you have outgrown spreadsheets' },
            { type: 'ul', items: [
                'The same stock figure is different in the store, the office and the accounts.',
                'Delivery dates are promised without seeing what is actually available or in production.',
                'Month-end takes days because data has to be reconciled by hand.',
                'Only one or two people understand how the files fit together.',
                'You cannot easily answer which jobs are late, and why.',
            ] },
            { type: 'h2', text: 'The modules manufacturers usually look at' },
            { type: 'ul', items: [
                'Inventory and stores: raw material, work in progress and finished goods, with movements recorded at the point they happen.',
                'Purchasing: requisitions, orders, receipts and supplier records.',
                'Production planning and job tracking: what is being made, on which line, by when.',
                'Sales and dispatch: quotations, orders, invoicing and delivery.',
                'Quality records: inspections, rejections and traceability where required.',
                'Accounts and reporting: costing, receivables and payables, and dashboards for management.',
            ] },
            { type: 'p', text: 'Not every company needs every module. The right ERP is the smallest set of modules that removes your real bottlenecks.' },
            { type: 'h2', text: 'Start with the process, not the software' },
            { type: 'p', text: 'The most common reason an ERP project struggles is that the process was never written down. Map how an order really moves from enquiry to delivery, including the workarounds. Decide which steps are standard and which are genuinely specific to you. That map decides whether a ready-made package will fit or whether custom modules are justified.' },
            { type: 'h2', text: 'Roll out in phases' },
            { type: 'ol', items: [
                'Pick one painful, well-bounded area, often inventory or billing, and make it work reliably.',
                'Migrate clean data for that area and run it in parallel briefly.',
                'Train the people who use it daily, and gather their corrections.',
                'Add the next module only when the first is trusted.',
            ] },
            { type: 'h2', text: 'Permissions and audit trails are not optional' },
            { type: 'p', text: 'In a manufacturing business, different people should see and change different things: stores, purchase, production, accounts. Role-based access and a record of who changed what protect you from both mistakes and disputes. They are far easier to design in at the start than to add later.' },
            { type: 'h2', text: 'Build, buy or combine' },
            { type: 'p', text: 'For a standard process, a ready-made ERP is often the faster route. Where your process is unusual, custom modules or integrations can sit alongside a standard core. We cover the trade-offs in our comparison of custom and ready-made ERP.' },
            { type: 'note', text: 'Our delivered ERP work includes examinations, attendance, library, billing and accounting systems. For manufacturing, we begin by mapping your own process and scope modules from that, rather than assuming a template.' },
        ],
    },

    {
        slug: 'inventory-management-automation',
        title: 'Inventory Management Automation: Where to Start and What to Automate',
        metaTitle: 'Inventory Management Automation Guide | Ikshvaku',
        description:
            'How to automate inventory management: stock updates, reorder alerts, anomaly detection and reporting, and the order in which to introduce them.',
        category: 'Automation',
        readMinutes: 5,
        published: BLOG_DATE,
        intro:
            'Inventory is where small data errors become real money: stock-outs that lose sales, and dead stock that ties up cash. Automating inventory does not mean buying a robot. It means making the numbers update themselves and making problems visible early. Here is a sensible order to do it in.',
        related: ['custom-software-development', 'ai-development-automation'],
        blocks: [
            { type: 'h2', text: 'Step 1: one source of truth' },
            { type: 'p', text: 'Automation fails when there are several versions of the truth. Before automating anything, decide where the stock figure lives and make every other system read from it. This single decision removes most disagreements between sales, stores and accounts.' },
            { type: 'h2', text: 'Step 2: record movements where they happen' },
            { type: 'ul', items: [
                'Receipts, issues, returns and adjustments are recorded at the time of the physical event.',
                'Sales and orders reduce stock automatically instead of being keyed again.',
                'Every movement has a reason, a user and a timestamp, so errors can be traced.',
            ] },
            { type: 'h2', text: 'Step 3: alerts that prompt action' },
            { type: 'p', text: 'Once movements are reliable, add threshold alerts: items below a reorder level, stock that has not moved for a long time, and unusual spikes or drops. Rule-based alerts are easy to understand and trust. The finance data engine we built, for example, automatically detects anomalies and threshold breaches across large volumes of records.' },
            { type: 'h2', text: 'Step 4: reporting people will actually read' },
            { type: 'p', text: 'Good inventory reporting answers specific questions: what is about to run out, what is not selling, which products are tied together in sales. Our analytics platform for a beauty brand surfaces patterns of this kind, such as stock risk and dead stock, with the rules computing every number and the AI only writing the explanation. The portfolio shows these screens on illustrative sample data.' },
            { type: 'h2', text: 'Step 5: integrate' },
            { type: 'p', text: 'Connect inventory to billing, purchasing and your storefront, so a sale, a purchase and a stock figure never drift apart. Secure APIs and scheduled synchronisation keep the systems consistent.' },
            { type: 'h2', text: 'Common mistakes' },
            { type: 'ul', items: [
                'Automating a process nobody has written down.',
                'Alerts so frequent that people ignore all of them.',
                'Importing messy item master data and expecting the system to fix it.',
                'No ownership for stock counts, so differences are never resolved.',
            ] },
            { type: 'note', text: 'If your inventory data lives in spreadsheets and chats, a small, well-designed system with clear movements and a few alerts usually delivers more than a large package nobody trusts.' },
        ],
    },

    {
        slug: 'ai-automation-for-small-and-medium-businesses',
        title: 'AI Automation for Small and Medium Businesses: Where It Helps and Where It Does Not',
        metaTitle: 'AI Automation for Small & Medium Businesses | Ikshvaku',
        description:
            'Where AI automation genuinely helps a small or medium business, how to choose a first project, and how to keep AI accurate and under control.',
        category: 'AI',
        readMinutes: 6,
        published: BLOG_DATE,
        intro:
            'AI is easy to over-promise. For a small or medium business, the question is not whether AI is impressive but whether it removes a specific, repeated piece of work at an acceptable risk. This guide helps you find those places and avoid the rest.',
        related: ['ai-development-automation'],
        blocks: [
            { type: 'h2', text: 'Where AI automation genuinely helps' },
            { type: 'ul', items: [
                'Reading documents: forms, invoices, IDs and statements turned into structured data instead of being re-typed.',
                'Answering questions from your own data: a sales manager asking about stock, revenue or customers in plain language.',
                'Classifying and routing: incoming requests sent to the right person or process.',
                'Recurring processes: logging in, collecting, checking and exporting the same report every day.',
                'Summarising: turning long records into the short explanation a person needs.',
            ] },
            { type: 'h2', text: 'How to choose a first project' },
            { type: 'p', text: 'Look for a task with four qualities: it happens often, the rules are reasonably clear, a person currently spends real time on it, and a mistake is detectable and correctable. A daily report that three people assemble by hand is a better first project than a vague plan to "use AI in sales".' },
            { type: 'h2', text: 'Keep people in the loop' },
            { type: 'p', text: 'Good automation handles the routine majority and routes the exceptions to a person. Define what counts as an exception: low confidence, missing fields, values outside the expected range. This gives you both speed and control, and a way to improve the system over time.' },
            { type: 'h2', text: 'Keep AI inside safe boundaries' },
            { type: 'ul', items: [
                'Let rules do the arithmetic. In one platform we built, code computes every number and the AI only writes the wording.',
                'Ground answers in your data. An assistant should say when the data is not available instead of guessing.',
                'Do not let an assistant write to your systems unsupervised. One assistant we built never performs writes; it returns a structured action that the user\'s own session runs.',
                'Validate before accepting. For regulated outputs, rule-based validation runs before anything is exported.',
                'Log what happens, so behaviour stays visible.',
            ] },
            { type: 'h2', text: 'Data readiness' },
            { type: 'p', text: 'AI cannot make sense of data that nobody can find. Before starting, gather representative samples: ten typical documents and ten awkward ones. Real samples decide feasibility far better than a demonstration on clean examples.' },
            { type: 'h2', text: 'What it costs and what it saves' },
            { type: 'p', text: 'Cost depends on the amount of variation in your documents or data, the accuracy you need and the integrations required. Estimate the saving first: hours per week multiplied by the cost of that time, and the cost of errors the automation prevents. If the saving is small, do not automate it.' },
            { type: 'note', text: 'Our automation work includes a compliance process for an insurer, document extraction in several languages and assistants grounded in company data. If you have a repeated task in mind, send us a few real samples and we will tell you honestly whether it is a good candidate.' },
        ],
    },

    {
        slug: 'custom-erp-vs-ready-made-erp',
        title: 'Custom ERP vs Ready-Made ERP: How to Decide',
        metaTitle: 'Custom ERP vs Ready-Made ERP: How to Decide | Ikshvaku',
        description:
            'Custom ERP or ready-made ERP? Compare fit, cost profile, time to start, flexibility and maintenance, and see when a combination makes sense.',
        category: 'ERP',
        readMinutes: 5,
        published: BLOG_DATE,
        intro:
            'Neither option is always right. A ready-made ERP can be the fastest route for standard processes, and a custom ERP can be the better long-term fit for unusual ones. The decision becomes clearer when you compare them on the same criteria.',
        related: ['erp-software-development', 'custom-software-development'],
        blocks: [
            { type: 'h2', text: 'The comparison' },
            { type: 'ul', items: [
                'Fit: ready-made systems fit standard processes well and unusual ones awkwardly. Custom systems follow your process exactly.',
                'Time to start: ready-made can start sooner because the product exists. Custom needs design and build before first use.',
                'Cost profile: ready-made usually means licences or subscriptions that recur, plus configuration. Custom is mainly an up-front build plus maintenance, without per-user licence fees.',
                'Flexibility: ready-made changes within the limits of the product and the vendor\'s roadmap. Custom changes whenever you decide, at the cost of the work.',
                'Dependence: with ready-made you depend on the vendor\'s product, pricing and support. With custom you depend on the team that maintains it, so choose a team that documents and hands over properly.',
                'Maintenance: ready-made receives vendor updates. Custom needs a plan for maintenance, security updates and improvements.',
            ] },
            { type: 'h2', text: 'When ready-made is usually the better choice' },
            { type: 'ul', items: [
                'Your processes are close to industry standard.',
                'You need to be running quickly and can adapt your way of working.',
                'You do not want to own and maintain software.',
            ] },
            { type: 'h2', text: 'When custom is usually the better choice' },
            { type: 'ul', items: [
                'Your workflow is a source of advantage and a generic product would flatten it.',
                'You are paying for large numbers of users or modules you hardly use.',
                'You keep building workarounds, spreadsheets and manual steps around a package.',
                'You need specific integrations, approvals or reports that the package cannot provide.',
            ] },
            { type: 'h2', text: 'The combination approach' },
            { type: 'p', text: 'Many businesses combine the two: a ready-made core for standard functions, with custom modules, integrations and dashboards for the parts that are specific to them. This keeps the speed of a package where it fits and avoids forcing the awkward parts into it.' },
            { type: 'h2', text: 'Questions to ask before deciding' },
            { type: 'ol', items: [
                'How many of our processes are genuinely standard, and how many are not?',
                'What does the package cost over five years including licences and customisation?',
                'Who will maintain it, and what happens if they stop?',
                'How easily can we get our data out?',
                'Can we start with one module and add others later?',
            ] },
            { type: 'note', text: 'We build custom ERP modules and integrations, and we will tell you if a standard package is the better fit. Send us your process and we will give you a straight comparison.' },
        ],
    },

    {
        slug: 'ocr-and-document-processing-automation',
        title: 'OCR and Document Processing Automation: How It Works and What to Expect',
        metaTitle: 'OCR & Document Processing Automation Guide | Ikshvaku',
        description:
            'How OCR and document processing automation works: capture, recognition, extraction, validation and export, plus handwriting, languages and exceptions.',
        category: 'AI',
        readMinutes: 6,
        published: BLOG_DATE,
        intro:
            'Many businesses still run on documents: forms, invoices, marksheets, statements and compliance papers that people read and re-type into systems. OCR and document processing automation turns that manual step into a pipeline. This article explains how such a pipeline works and where the difficulties lie.',
        related: ['ai-development-automation'],
        blocks: [
            { type: 'h2', text: 'The pipeline, step by step' },
            { type: 'ol', items: [
                'Capture: the document arrives as a scan, photo, PDF or portal download.',
                'Recognition: layout-aware recognition locates each field on the page, then reads handwriting and printed text field by field.',
                'Extraction: the values become structured data tied to field names.',
                'Validation: values are checked against the expected structure and against business rules.',
                'Output: results leave as structured JSON or Excel, or are written into another system.',
                'Exceptions: anything the system is unsure about goes to a person.',
            ] },
            { type: 'h2', text: 'OCR is only the first step' },
            { type: 'p', text: 'Reading text is the easy part. The value comes from understanding where on the document each value sits, checking it and handing it on. A system that recognises characters but does not validate them simply moves the errors into your database faster.' },
            { type: 'h2', text: 'Handwriting, templates and languages' },
            { type: 'p', text: 'Handwritten forms are harder than printed ones, and they vary by writer. Templates matter too: a system that supports multiple template formats is more useful than one tuned to a single layout. Languages add another dimension. Our extraction work handles academic marksheets in English, Hindi and Gujarati, with language-aware parsing across all three.' },
            { type: 'h2', text: 'Validation is what makes it trustworthy' },
            { type: 'ul', items: [
                'Format checks: a date looks like a date, an ID matches its pattern.',
                'Cross-checks: values on one document agree with another, or with a record you already hold.',
                'Business rules: totals add up, values fall in an allowed range.',
                'Confidence per field, not one guess for the whole page, so only the uncertain fields need review.',
            ] },
            { type: 'p', text: 'In a compliance automation we built for an insurer, validation is rule-based by design, because an incorrect return is a regulatory matter. The pipeline logs in, handles the portal challenge, reads and cross-checks documents, validates them and exports structured returns on a schedule.' },
            { type: 'h2', text: 'What to expect when you start' },
            { type: 'ul', items: [
                'Real samples decide feasibility. Bring typical documents and awkward ones.',
                'Accuracy depends on scan quality, handwriting and consistency of layouts. Ask for results on your documents, not on clean demos.',
                'Plan the exception queue. Some documents will always need a person.',
                'Integrate the output. Value appears when the data lands in the system that needs it, without re-keying.',
            ] },
            { type: 'h2', text: 'Is it worth automating?' },
            { type: 'p', text: 'Measure how many documents arrive, how long each takes to process by hand and what errors cost. High volume, repeated formats and costly errors make a strong case. A handful of one-off documents a month usually does not.' },
            { type: 'note', text: 'If you have a stack of documents that people re-type, send us a few real examples. We will tell you whether a pipeline is realistic and how the validation should work.' },
        ],
    },
]

export const postBySlug = (slug) => BLOG_POSTS.find((p) => p.slug === slug)
