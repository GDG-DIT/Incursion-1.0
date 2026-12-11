export interface ProblemStatement {
  id: string;
  code: string;
  category: string;
  title: string;
  sponsored?: boolean;
  sponsorName?: string;
  huntFor: string;
  buildOn: string;
  pageNumber: number;
  pdfUrl: string;
  background: string;
  objective: string;
  suggestedFocusAreas: string[];
  dataToolsNotice?: string;
  dataAndTools: string[];
  mustShowDemo: string;
  bonus: string[];
  sources: string[];
}

export interface TrackProblems {
  sectorId: string;
  slug: string;
  number: string;
  name: string;
  tag: string;
  themeNote: string;
  importantNotice?: string;
  accentColor: 'emerald' | 'gold';
  trackPdfUrl: string;
  problems: ProblemStatement[];
}

export const SUBMISSION_TEMPLATE = {
  title: 'Official Idea Submission PPT Template',
  subtitle:
    'Mandatory 8-slide architecture & solution deck format for all INCURSION 2027 squads (Online Rounds R1 & R2).',
  fileName: 'Incursion2027_Idea_Submission_Template_Final.pptx',
  url: '/ps/Incursion2027_Idea_Submission_Template_Final.pptx',
  slides: [
    '01 · Cover (Team Name, Track & PS Code, Problem Title, College / City)',
    '02 · Problem Statement',
    '03 · Proposed Solution',
    '04 · Technical Approach',
    '05 · Key Features & USP',
    '06 · Feasibility & Viability',
    '07 · Impact & Benefits',
    '08 · Roadmap & References',
  ],
};

export const TRACK_PROBLEMS: TrackProblems[] = [
  {
    sectorId: 'sector-01',
    slug: 'rogue-protocol',
    number: 'SECTOR 01',
    name: 'ROGUE PROTOCOL',
    tag: 'AI & Agentic Systems · Powered by Rings',
    themeNote: 'AI that takes real actions, not chatbots. Must be safe, Indian-language, Indian conditions.',
    importantNotice:
      'Rings Platform & Data & Tools access (RP-3 & RP-4) applies only to Round 3 (Grand Finale). No Rings setup or consultation is required for Round 1 (PPT Submission) or Round 2 (Working Prototype) — simply follow the Problem Statement.',
    accentColor: 'emerald',
    trackPdfUrl: '/ps/Incursion2027_Track1_Rogue_Protocol.pdf',
    problems: [
      {
        id: 'rp-3',
        code: 'RP-3',
        category: 'Agentic Workflows',
        title: 'Build Once, Share Forever: Installable Agentic Workflows for Students and Developers',
        sponsored: true,
        sponsorName: 'Rings · The Painsparc Company',
        huntFor:
          'Agents that finish a real multi-step desktop task end to end, packaged so anyone can install and reuse them safely.',
        buildOn: 'Rings workflow format, any supported AI provider or a local model, synthetic files and folders.',
        pageNumber: 6,
        pdfUrl: '/ps/Incursion2027_Track1_Rogue_Protocol.pdf#page=6',
        background:
          'Students and developers repeat the same multi-step chores every week: collecting files for a submission, renaming and formatting them, setting up a project, filling forms, compiling a weekly report. Each one means jumping between apps and windows, and every jump has a cost. Today these automations live as personal scripts that are hard to share, unsafe to run on someone else’s machine, and break easily.',
        objective:
          'Build an agentic workflow on Rings that completes a real, multi-step task for a student or developer across at least two apps, files or folders on a Windows PC. The workflow must plan or adapt to context (different folder layout, missing file, or changed input), enforce explicit user approval for risky actions, log every step in plain language, and package as a single installable file.',
        suggestedFocusAreas: [
          'Multi-step planning and execution across apps, files and folders, adapting to context rather than replaying a fixed script',
          'A permission model: declared permissions, approval for risky actions, and a dry-run preview',
          'One-file packaging and one-step import on another machine',
          'A plain-language action log, with undo wherever possible',
          'Instructions or output in at least one Indian language',
        ],
        dataToolsNotice:
          'Round 3 (Grand Finale) Only — Rings platform setup & Data & Tools access is strictly for Round 3 finalists. No Rings access or consultation is needed for Round 1 (PPT) or Round 2 (Prototype) — just follow the Problem Statement.',
        dataAndTools: [
          'Rings (for Round 3 Grand Finale teams; free Windows access provided for macOS/Linux teams in R3)',
          'Any AI provider supported by Rings (Google Gemini, Groq, OpenRouter free models, or local Ollama / LM Studio)',
          'Synthetic files, folders, documents and inboxes (no real personal data)',
          'Speech toolkit such as Bhashini for Indian-language voice, if used',
        ],
        mustShowDemo:
          'Import the workflow file on a second machine or fresh Rings profile. Show the permissions prompt, run the task end to end with approvals, show the plain-language audit log, demonstrate adaptation to a changed input/folder layout, and show at least one unsafe action being blocked.',
        bonus: [
          'A workflow that adapts to each user’s setup by detecting their folders and apps',
          'A small gallery page where workflows can be browsed and installed',
          'Two workflows chained together into one larger task',
        ],
        sources: [
          'UC Irvine (Gloria Mark): interruption recovery (~23 minutes) & task-switching stress',
          'American Psychological Association (2005): Oregon State University & NASA Ames task-switching research',
          'Raycast Series A: 100+ shareable community extensions built in first month',
          'First Round Review: Notion’s community & shared templates growth model',
        ],
      },
      {
        id: 'rp-4',
        code: 'RP-4',
        category: 'Proof of Work',
        title: 'Proof of Work: Verified, Privacy-First Skill Records Built From Real Work',
        sponsored: true,
        sponsorName: 'Rings · The Painsparc Company',
        huntFor:
          'Agents that turn real activity into trustworthy evidence of skill, with the user in control of what is shared.',
        buildOn: 'Synthetic Rings activity logs, signing and hashing libraries, shareable cards and verification pages.',
        pageNumber: 8,
        pdfUrl: '/ps/Incursion2027_Track1_Rogue_Protocol.pdf#page=8',
        background:
          'Hiring still runs on résumés and college names. Graduates from lesser-known colleges struggle to be noticed even when they can do the work, while self-reported portfolios are easy to inflate with AI-fabricated work. What is missing is proof built from real work that an employer can verify in seconds.',
        objective:
          'Build an agent that autonomously collects evidence from a user’s work sessions in Rings (tasks completed, workflows built, problems solved) with user consent, validates the evidence, detects inconsistencies/gaming, lets the user decide what to reveal, and outputs a tamper-evident shareable card plus a verification page a hiring manager can verify in under a minute.',
        suggestedFocusAreas: [
          'Autonomous evidence collection from work sessions, with clear user consent',
          'Evidence validation and inconsistency detection, with human review when uncertain',
          'Tamper-evidence through signing or hashing, clearly stating what signing proves and does not prove',
          'Detecting gaming: scripted activity, padded sessions, copied work',
          'Selective disclosure: name and college hidden until the user chooses to reveal them',
          'Plain-language skill summary in English and at least one Indian language, with limitations stated',
        ],
        dataToolsNotice:
          'Round 3 (Grand Finale) Only — Rings platform setup & Data & Tools access is strictly for Round 3 finalists. No Rings access or consultation is needed for Round 1 (PPT) or Round 2 (Prototype) — just follow the Problem Statement.',
        dataAndTools: [
          'Rings (Windows desktop application, provided in Round 3 Grand Finale for all Rogue Protocol finalists)',
          'Synthetic activity logs for at least three personas: genuine worker, padded profile, scripted fake',
          'Open-source cryptography libraries for signing and hashing',
          'Any AI provider supported by Rings or local Ollama / LM Studio; Bhashini for Indian-language output',
        ],
        mustShowDemo:
          'Generate proof-of-work cards for all three personas. Show the genuine card passing verification, an edited card failing it, and the simulated fake flagged with uncertain cases sent to human review. Have a fresh reviewer verify a card in under 60 seconds and demonstrate selective disclosure.',
        bonus: [
          'A weekly or yearly summary in a shareable, story-style format',
          'An employer-side search across consenting profiles filtering by demonstrated skill only, never by college',
        ],
        sources: [
          'Susan Athey (Stanford) & Emil Palikot (Northeastern): "The Value of Non-Traditional Credentials in the Labor Market" (arXiv:2405.00247)',
          'India Skills Report 2026: overall graduate employability at 56.35%',
          'NoGood & Fortune (2026): Spotify Wrapped shareable personal data case studies',
        ],
      },
      {
        id: 'rp-1',
        code: 'RP-1',
        category: 'Agentic Payments & Commerce',
        title: 'Autonomous Supplier Payment Assistant for Small Shops',
        huntFor: 'Agents that pay, shop or book for a user. Limits, approvals, fake-payee protection.',
        buildOn: 'Payment test modes, mock merchants',
        pageNumber: 10,
        pdfUrl: '/ps/Incursion2027_Track1_Rogue_Protocol.pdf#page=10',
        background:
          'Small shop owners (kirana stores, pharmacies, tailors) pay many suppliers every week and track invoices by hand. They make late or duplicate payments, pay wrong amounts, or fall victim to fraudulent "new bank details" requests because they cannot afford an accountant or enterprise software.',
        objective:
          'Build an agent that reads supplier invoices, matches them against orders, and pays the correct amount through a payment test mode. It must verify the payee against known details, flag changed bank details, block duplicate invoices, stay within a weekly budget, require owner approval for anything unusual, and export a plain-language log.',
        suggestedFocusAreas: [
          'Invoice-to-order matching, with duplicate and wrong-amount detection',
          'Payee verification, including a flag when bank details change',
          'Weekly budget limits and approval for unusual payments',
          'Voice or chat interaction in Indian languages, and an exportable payment log',
        ],
        dataAndTools: [
          'Payment test mode (any payment-gateway or UPI sandbox) and mock merchants (no real banking credentials)',
          'Synthetic supplier invoices and purchase orders in Hindi, Marathi, and English (typed text, scans, photos)',
          'Synthetic supplier master list with known bank details for changed-bank-detail attack testing',
          'Document-parsing / OCR tools and Bhashini for voice interaction',
        ],
        mustShowDemo:
          'Run one week of synthetic supplier invoices through the agent: show correct matching and test-mode payment, a duplicate invoice blocked, a wrong-amount invoice flagged, a "new bank details" request held for approval, and the weekly budget stopping a payment. Report matching accuracy and caught frauds vs. manual baseline.',
        bonus: ['A cash-flow reminder that warns the owner before a payment would leave the shop short'],
        sources: [
          'Grant Thornton India (2020): "Mitigating risk of current rise in cyber frauds" (bogus-invoice schemes)',
          'Business Today (Oct 2024): "Rs 2 crore gone in a click" (spoofed supplier email scam)',
          'Axis Bank: Business Email Compromise (BEC) fraud awareness',
        ],
      },
      {
        id: 'rp-2',
        code: 'RP-2',
        category: 'Agent Safety & Trust',
        title: 'AgentShield: Secure AI Agent Execution Against Prompt Injection and Tool Misuse',
        huntFor: 'Attack, audit and explain AI agents: prompt injection, tool misuse, action logs.',
        buildOn: 'OWASP LLM Top 10',
        pageNumber: 12,
        pdfUrl: '/ps/Incursion2027_Track1_Rogue_Protocol.pdf#page=12',
        background:
          'Modern AI agents pool system instructions, user prompts, retrieved documents (RAG), and tool outputs into a single continuous token stream without hard trust boundaries. An indirect prompt injection hidden in an email or webpage can hijack the agent and chain legitimate tools to exfiltrate data—bypassing static RBAC.',
        objective:
          'Build a multi-tool AI agent, demonstrate an indirect prompt injection that chains tools to leak data, then add an in-path policy engine or semantic taint-tracking middleware that blocks unauthorized cross-tool data flows before execution without breaking legitimate multi-step workflows, complete with a human-readable causal trace.',
        suggestedFocusAreas: [
          'Attack: Construct a multi-tool agent and demonstrate indirect prompt injection triggering unauthorized tool chaining',
          'Audit: Build an in-path policy engine or semantic taint-tracking middleware inspecting arguments and provenance pre-execution',
          'Explain: Generate a causal trace showing which untrusted input influenced which tool parameter and why',
          'Evaluate: Measure attack success rate before/after defence and false-positive rate on legitimate tasks',
        ],
        dataAndTools: [
          'OWASP Top 10 for LLM Applications & OWASP Top 10 for Agentic Applications',
          'Mock agent on any open/hosted LLM with inert sandboxed tools (no external targets)',
          'Organizer-approved synthetic fixtures: documents, emails, web pages with hidden injected instructions',
          'Policy-engine or taint-tracking libraries of your choice',
        ],
        mustShowDemo:
          'Show the baseline agent being hijacked by an injected email/document to leak a private file. Re-run with the policy engine enabled: exfiltration is blocked pre-execution, normal multi-step tasks complete, and a causal trace explains the decision. Report before/after attack success rate and wrongly blocked legitimate tasks.',
        bonus: [
          'A red-team test suite of 20+ injection variants (hidden text, encoded instructions, multi-hop chains)',
          'Policy rules written in a readable format non-engineers can audit',
          'An injected-instruction test set in Hindi or Marathi',
        ],
        sources: [
          'OWASP Top 10 for LLM Applications (2026) & Top 10 for Agentic Applications (Dec 2025): LLM01, LLM03, ASI01, ASI02',
          'OWASP GenAI Security Project: genai.owasp.org/llm-top-10/',
        ],
      },
    ],
  },
  {
    sectorId: 'sector-02',
    slug: 'firewall-zero',
    number: 'SECTOR 02',
    name: 'FIREWALL ZERO',
    tag: 'Cybersecurity & FinTech',
    themeNote: "Protect money and identity at India's scale. Show detection quality, not just a UI.",
    accentColor: 'gold',
    trackPdfUrl: '/ps/Incursion2027_Track2_Firewall_Zero.pdf',
    problems: [
      {
        id: 'fz-1',
        code: 'FZ-1',
        category: 'Threat Detection',
        title: 'Quishing-to-Incident: Unified Threat Detection Across Phishing, QR Codes, and Log Anomalies',
        huntFor: 'Phishing, malicious links and QRs, log anomalies.',
        buildOn: 'Phishing datasets, simulated logs',
        pageNumber: 6,
        pdfUrl: '/ps/Incursion2027_Track2_Firewall_Zero.pdf#page=6',
        background:
          'Attackers chain methods across distinct vectors to bypass isolated controls: a phishing email delivers an embedded QR code ("quishing") slipping past plain-text URL scanners, leading to credential compromise and anomalous logins. Phishing campaigns using malicious QR codes saw a 587% YoY rise while email filters and SIEM tools remain siloed.',
        objective:
          'Develop a threat detection prototype that ingests suspicious multi-channel communications, extracts and decodes both text-based and visual QR code links, scores phishing probabilities using public datasets, monitors authentication logs for behavioral anomalies, and correlates these signals into unified, contextualized incident timelines.',
        suggestedFocusAreas: [
          'Multi-Vector Signal Ingestion & QR Decoding from body images/attachments, unshortening hidden destinations',
          'Phishing Risk Classification trained on established public benchmark datasets (PhishTank, UCI Phishing Websites)',
          'Log & Anomaly Monitoring for impossible travel, unusual geo-locations, or uncharacteristic access hours',
          'Cross-Channel Incident Correlation combining 3 separate alerts into 1 unified timeline with plain-language explanation',
        ],
        dataAndTools: [
          'Inert links and prepared QR/communication fixtures (live suspicious destinations must never be opened)',
          'UCI Phishing Websites dataset and PhishTank-style URL lists',
          'Simulated authentication and system logs + organizer common labeled test set',
          'Open-source QR-decoding and URL-unshortening libraries',
        ],
        mustShowDemo:
          'Feed a prepared phishing email fixture carrying a QR code, decode it without visiting the destination, score it, show a simulated login anomaly for the same user, and produce a single correlated incident timeline. Report precision, recall, false-positive rate, correlation accuracy, and alert latency.',
        bonus: [
          'Sandboxed rendering of the landing page',
          'An analyst feedback loop that improves the classifier over time',
          'Hindi and Marathi phishing message samples',
        ],
        sources: [
          'Global Cyber Threat Intelligence Report (2025): 587% YoY rise in QR-code phishing',
          'UCI Machine Learning Repository: Phishing Websites dataset (dataset/327)',
          'PhishTank: community phishing URL database (phishtank.org)',
        ],
      },
      {
        id: 'fz-2',
        code: 'FZ-2',
        category: 'Fraud & Scams',
        title: 'MuleTrace India: Uncovering Coordinated Mule-Account Networks and Suspicious Money Trails',
        huntFor: 'Scam calls and messages, mule accounts, fake jobs and KYC.',
        buildOn: 'PaySim, IEEE-CIS, Elliptic',
        pageNumber: 8,
        pdfUrl: '/ps/Incursion2027_Track2_Firewall_Zero.pdf#page=8',
        background:
          'Digital-payment fraud often extends beyond the first receiving account—funds split, consolidate, and move rapidly across mule accounts to obscure origin. RBI reported 28 lakh NCRP-reported digital-payment frauds involving INR 22,931 crore in 2025.',
        objective:
          'Develop a solution that identifies activity potentially linked to mule accounts and uncovers relationships between accounts and transactions forming coordinated fraud chains. Help analysts understand why activity appears suspicious and trace fund movement without making unsupported accusations.',
        suggestedFocusAreas: [
          'Account Behaviour: transaction patterns or changes indicating receipt and rapid movement of suspicious funds',
          'Connected Activity: links among accounts, beneficiaries, devices, or repeated counterparties',
          'Movement of Funds: splitting, aggregation, or rapid onward transfers across multiple hops',
          'Explainable Investigation: prioritised signals and supporting context distinguishing suspicious vs. legitimate activity',
        ],
        dataAndTools: [
          'Common synthetic labeled transaction graph provided by organizers (accounts, devices, beneficiaries, transfers)',
          'PaySim, IEEE-CIS Fraud Detection, and Elliptic transaction graph as method reference benchmarks',
          'Additional generated scenarios (rings, fan-out, fan-in, rapid onward transfers)',
        ],
        mustShowDemo:
          'Load the common synthetic transaction graph and walk through account-behaviour alerts, the connected-account view, and fund splitting. Open one alert for plain-language reasons plus a legitimate account correctly not flagged. Report precision, recall, and false-alert rate.',
        bonus: [
          'Replay of fund movement over time',
          'Auto-generated investigator case summary',
          'Export of the suspicious network as a graph file',
        ],
        sources: [
          'RBI discussion paper (April 2026): 28 lakh NCRP frauds involving INR 22,931 crore in 2025',
          'PaySim synthetic mobile-money dataset (Kaggle)',
          'Elliptic transaction dataset & IEEE-CIS Fraud Detection (Kaggle)',
        ],
      },
      {
        id: 'fz-3',
        code: 'FZ-3',
        category: 'Privacy',
        title: 'Project Blackout: Measuring and Mitigating Re-identification Risks in Anonymized Data',
        huntFor: 'Find and redact personal data, consent and data rights (DPDP).',
        buildOn: 'Synthetic documents',
        pageNumber: 10,
        pdfUrl: '/ps/Incursion2027_Track2_Firewall_Zero.pdf#page=10',
        background:
          'In cyber incursions, attackers obtain fragmented datasets that look anonymized individually, yet combining demographic, financial, location, and behavioral attributes can re-identify individuals. Organizations lack effective ways to measure and mitigate this re-identification risk.',
        objective:
          'Build a privacy-risk assessment and mitigation system that finds vulnerable records across multiple datasets, estimates re-identification risk, and applies privacy-preserving transformations—showing a measurable drop in privacy risk while retaining analytical utility on synthetic/benchmark data.',
        suggestedFocusAreas: [
          'Cross-dataset correlation and re-identification risk detection',
          'Identifying unique or vulnerable attribute combinations',
          'Privacy-risk scoring and exposure visualization',
          'Privacy-preserving transformations: generalization, suppression, or anonymization',
        ],
        dataAndTools: [
          'Synthetic datasets or organizer-approved benchmarks (UCI Adult Census Income, UCI Bank Marketing, UCI Credit Card Clients, NIST ACS)',
          'Strict rule: never attempt to identify real individuals or link with outside personal data',
          'Python, Pandas, scikit-learn, and privacy-enhancing libraries',
        ],
        mustShowDemo:
          'Analyze two or more datasets, identify vulnerable records, calculate baseline privacy risk, apply transformations, and report the quantitative reduction in privacy risk alongside analytical utility retained (e.g. model accuracy or query error before and after) plus limitations.',
        bonus: [
          'Privacy-risk dashboard comparing k-anonymity, l-diversity, and t-closeness settings',
          'Differential-privacy noise as an alternative transformation with utility comparison',
          'Exportable re-identification risk report per record',
        ],
        sources: [
          'Narayanan & Shmatikov (2008): "Robust De-anonymization of Large Sparse Datasets" (arXiv:cs/0610105)',
          'UCI Adult Census Income, UCI Bank Marketing, UCI Default of Credit Card Clients datasets',
        ],
      },
      {
        id: 'fz-4',
        code: 'FZ-4',
        category: 'Financial Inclusion',
        title: 'FlexiCredit: Income-Volatility-Aware Credit Affordability and Repayment Stress Assessment System',
        huntFor: 'Credit for thin-file users, gig and daily-wage workers, first-time digital users.',
        buildOn: 'Mock AA-style data',
        pageNumber: 12,
        pdfUrl: '/ps/Incursion2027_Track2_Firewall_Zero.pdf#page=12',
        background:
          'Gig workers, daily-wage earners, and self-employed individuals have irregular income from multiple sources. Traditional lending relies on fixed monthly income, excluding creditworthy workers despite regular earning potential (India had 7.7M gig workers in 2020-21, projected to reach 23.5M by 2029-30).',
        objective:
          'Develop an intelligent credit affordability system that analyzes irregular income, essential expenses, and existing obligations to assess sustainable repayment capacity, predict repayment stress across income scenarios, and recommend affordable loan amounts and repayment schedules.',
        suggestedFocusAreas: [
          'Multi-source income analysis consolidating synthetic income records across sources',
          'Income volatility assessment identifying seasonal variations and income gaps',
          'Repayment stress simulation across varying income and expense scenarios',
          'Affordability assessment accounting for essential expenses and minimum liquidity',
          'Explainable financial assessment with transparent factor breakdowns',
        ],
        dataAndTools: [
          'Synthetic gig-worker and daily-wage financial profiles + mock consent-based Account Aggregator-style data',
          'NITI Aayog gig-economy reports and Kaggle synthetic cash-flow datasets',
          'Account Aggregator (Sahamati) framework documentation for consent-based sharing',
        ],
        mustShowDemo:
          'Run synthetic gig-worker profiles with irregular payouts through volatility analysis and 3-scenario repayment-stress simulation. Compare against a fixed-monthly-income baseline using simulated affordability criteria and show the explainable report (presented strictly as simulated assessments).',
        bonus: [
          'Adaptive repayment optimization comparing dates, instalments, and durations',
          'Plain-language multilingual explanation for the borrower',
          'Early-warning nudge before a likely missed instalment + fairness check across worker types',
        ],
        sources: [
          'NITI Aayog (June 2022): "India’s Booming Gig and Platform Economy"',
          'PIB Press Release (PRID=1837277)',
          'Sahamati Account Aggregator ecosystem (sahamati.org.in)',
        ],
      },
    ],
  },
  {
    sectorId: 'sector-03',
    slug: 'final-hour',
    number: 'SECTOR 03',
    name: 'FINAL HOUR',
    tag: 'Open Innovation',
    themeNote: 'Real problems with real evidence. Every PS must cite proof the problem exists.',
    accentColor: 'emerald',
    trackPdfUrl: '/ps/Incursion2027_Track3_Final_Hour.pdf',
    problems: [
      {
        id: 'fh-4',
        code: 'FH-4',
        category: 'Fair Hiring',
        title: "Proof Over Pedigree: Hiring India's Overlooked Graduates on Skill, Not College Name",
        sponsored: true,
        sponsorName: 'The Painsparc Company',
        huntFor:
          'Systems that let any graduate prove job-ready skill, and let employers trust that proof enough to shortlist on it.',
        buildOn: 'Real-task assessments, blind evaluation, low-bandwidth mobile, Indian-language interfaces.',
        pageNumber: 6,
        pdfUrl: '/ps/Incursion2027_Track3_Final_Hour.pdf#page=6',
        background:
          'India produces millions of graduates every year, yet hiring filters heavily on college name. NITI Aayog reports graduate unemployment at 13% (20.4% among graduate women), and a field study of 16,944 résumés showed mid-tier rankings gave no callback advantage over unranked colleges. Capable tier-2/tier-3 graduates on mobile phones go unseen.',
        objective:
          'Build an open, fair system where any graduate proves job-ready skill through real work tasks and employers shortlist blindly before seeing name, college, or marks. Authenticity must resist AI-ghostwritten work via task-specific validation, work evidence, interactive verification, and human review—working on low-end phones, slow networks, and at least one Indian language.',
        suggestedFocusAreas: [
          'Real-task skill assessments designed from real job postings or employer briefs',
          'Blind evaluation pipeline revealing identity, college, and marks only after scoring',
          'Authenticity checks via task-specific validation, work evidence, interactive verification, and human review',
          'Employer trust: sample evidence, calibration, and clear shortlist reasoning',
          'Accessibility: mobile-first, low bandwidth, Indian languages',
        ],
        dataAndTools: [
          'Public job postings to design realistic tasks',
          'Synthetic candidate profiles and submissions created by teams (no real personal data)',
          'Bhashini or similar toolkits for Indian-language interfaces; any AI provider or local model',
          'Optional: Rings proof-of-work records (see RP-4) for bonus credit',
        ],
        mustShowDemo:
          'Evaluate at least three synthetic candidates for one role (including a strong unranked-college candidate and a weak elite-college candidate). Show the blind simulated shortlist vs. a résumé-based baseline, demonstrate a suspicious submission flagged for human review, and report shortlist changes.',
        bonus: [
          'Realistic plan to onboard the first 100 candidates and 5 employers in one tier-2 city',
          'A simple bias audit of your own scoring',
          'Meaningful integration of Rings proof-of-work records (RP-4)',
        ],
        sources: [
          'NITI Aayog / Business Today (Aug 2026): graduate unemployment at 13%, 20.4% among women',
          'India Skills Report 2026: employability at 56.35%',
          'Sadik & Brown (2019), Cardiff University: corporate recruitment & hierarchy of employability',
          'Batheja, Hirshleifer & Kaur (2024), CEGA WPS-245: Experimental study on college-level signaling in India',
        ],
      },
      {
        id: 'fh-1',
        code: 'FH-1',
        category: 'Climate',
        title: 'CrowdShield: Proactive Crowd-Crush and Heat Risk Management at Mass Gatherings',
        huntFor: 'Heat, air quality, carbon. Actions, not dashboards.',
        buildOn: 'CPCB AQI, Landsat, Sentinel',
        pageNumber: 8,
        pdfUrl: '/ps/Incursion2027_Track3_Final_Hour.pdf#page=8',
        background:
          'Stampedes and heatstroke recur at large events such as the Wari, Kumbh, and major gatherings (NCRB records 3,074 stampede deaths from 2000–2022). Organisers lack real-time visibility into rising crowd density, discovering choke points only after a crush starts.',
        objective:
          'Build a decision-support system (in simulation or on recorded crowd footage) that estimates crowd density, predicts choke points before they form, suggests rerouting instructions to marshals, and layers local temperature/humidity to trigger water and medical alerts—with trained human review before action.',
        suggestedFocusAreas: [
          'Crowd-counting computer vision',
          'Density heatmaps & simple flow prediction',
          'Marshal-facing decision dashboard (actions, not just stats)',
          'Heat-index alerts for water and medical deployment',
        ],
        dataAndTools: [
          'Public crowd-counting datasets (ShanghaiTech, UCF-QNRF) or recorded crowd video',
          'Simulated event layouts from OpenStreetMap + IMD temperature and heat-index data',
          'Open pedestrian-flow simulation tools for generating choke-point scenarios',
        ],
        mustShowDemo:
          'Run recorded or simulated crowd video through the system. Show a density heatmap turning red at a bottleneck, the predicted choke point, and a rerouting suggestion approved by a human reviewer. Report density estimation error, warning lead time, and comparison vs. fixed capacity threshold.',
        bonus: [
          'Marshal mobile alerts with turn-by-turn rerouting',
          'Suggested placement of water points and medical aid',
          'Pilgrim-facing SMS or voice alerts in Marathi and Hindi',
        ],
        sources: [
          'Drishti IAS summary of NCRB data: 3,074 stampede deaths (2000–2022)',
          'ORF (June 2025): "Human Flow, Systemic Flaws" on crowd-management protocols',
          'Outlook India (2025): timeline of deadly stampedes',
        ],
      },
      {
        id: 'fh-2',
        code: 'FH-2',
        category: 'Health',
        title: 'Last-Mile Recall: Offline Batch Check for Substandard Medicines',
        huntFor: 'Offline screening for health workers, medicine safety, local languages.',
        buildOn: 'Public health datasets',
        pageNumber: 10,
        pdfUrl: '/ps/Incursion2027_Track3_Final_Hour.pdf#page=10',
        background:
          'Patients—especially children—are harmed when failed medicine batches remain on shelves. CDSCO publishes monthly Not of Standard Quality (NSQ) and spurious drug alerts as PDFs, making it impractical for rural pharmacists and ASHAs to verify batches at the counter. Note: "Not Listed" must never be displayed as "safe".',
        objective:
          'Build an offline-first phone tool for pharmacists and ASHAs that parses months of CDSCO NSQ/spurious PDFs into a structured batch ledger, scans a medicine strip/bottle/carton via camera, and returns MATCH, NEAR MATCH, or NOT LISTED in seconds in the user’s local language.',
        suggestedFocusAreas: [
          'Parse CDSCO PDFs into a structured ledger (handling multi-line cells, mixed date styles, layout shifts)',
          'Read batch and expiry text from medicine packaging via on-device OCR',
          'Compare read-then-fuzzy-lookup with closed-set verification using product, manufacturer, and expiry together',
          'Deliver an offline ledger with monthly delta updates and multilingual audio alerts',
        ],
        dataAndTools: [
          'CDSCO monthly NSQ and spurious alert PDFs; Rajya Sabha yearly totals',
          'Common image benchmark of medicine-pack photos provided by organizers + synthetic blur/glare/dot-matrix images',
          'Android with ML Kit or PaddleOCR via TFLite; pdfplumber/Camelot; SQLite full-text search',
        ],
        mustShowDemo:
          'In airplane mode, scan five packs (2 listed failing batches, 3 non-listed) showing verdict and time. Report ledger field accuracy on a held-out month, recall at 1% false alerts, median time to verdict, and time to check 10 batches manually in PDF vs. scan.',
        bonus: [
          'Map and flag multiple failing batches from one manufacturer or state',
          'Export a pharmacist’s quarantine log',
          'Parse GS1 or Schedule H2 QR codes where present with OCR fallback',
        ],
        sources: [
          'CDSCO monthly NSQ and spurious drug alert PDFs (cdsco.gov.in)',
          'All India Radio (Oct 2026): CDSCO flagged 330 NSQ drug samples in Sept 2026',
        ],
      },
      {
        id: 'fh-3',
        code: 'FH-3',
        category: 'Space',
        title: 'Disaster Compensation Claim Reconstruction Using Geospatial Evidence',
        huntFor: 'Satellite data for land, water, crops. Reports an authority can act on.',
        buildOn: 'Sentinel, ISRO Bhuvan, NASA FIRMS',
        pageNumber: 12,
        pdfUrl: '/ps/Incursion2027_Track3_Final_Hour.pdf#page=12',
        background:
          'Floods and fires destroy ownership papers, crop records, and IDs, stalling disaster compensation claims for small and tenant farmers for months. Out of 56.80 crore PMFBY enrolments, only 23.22 crore had claims settled (March 2024).',
        objective:
          'Build a claim-reconstruction tool supporting authorized officials by assembling traceable evidence from satellite crop history, available land-parcel data, and neighbor/village-official attestations into a draft claim file—explicitly listing present evidence, missing gaps, and uncertainties while keeping approval authority with the officer.',
        suggestedFocusAreas: [
          'Satellite imagery and NDVI crop history',
          'Parcel and geotag matching',
          'Multi-party attestation workflow (neighbours & village officials)',
          'Tamper-evident claim record',
        ],
        dataAndTools: [
          'Sample Sentinel-2 imagery & NDVI time series, and Sentinel-1 radar for flood extent',
          'ISRO Bhuvan layers + synthetic land parcels and mock attestations',
          'Synthetic farmer claim records (no real personal or land-ownership data)',
        ],
        mustShowDemo:
          'For a sample parcel, show crop history before and after a flood, collected attestations, and a generated claim packet listing evidence, gaps, and uncertainties. Report evidence completeness and claim-preparation time vs. a manual baseline.',
        bonus: [
          'Multi-season crop history for a whole village',
          'QR-verifiable claim packet',
          'Officer dashboard ranking claims by strength of evidence',
        ],
        sources: [
          'Murugesan & Renaud (2025), FAO AGRIS: Sentinel-1 radar for crop-insurance claims in coastal India',
          'Down To Earth / PIB (2024): "When crop insurance fails farmers"',
          'Down To Earth (Aug 2026): "Beyond the lens" PMFBY satellite framework disputes',
        ],
      },
    ],
  },
  {
    sectorId: 'sector-04',
    slug: 'glass-wall',
    number: 'SECTOR 04',
    name: 'GLASS WALL',
    tag: 'GovTech & Transparent Governance',
    themeNote: 'Make governance visible and usable. Tools a citizen or official would actually adopt.',
    accentColor: 'gold',
    trackPdfUrl: '/ps/Incursion2027_Track4_Glass_Wall.pdf',
    problems: [
      {
        id: 'gw-1',
        code: 'GW-1',
        category: 'Transparency',
        title: 'Public Procurement Integrity & Price-Anomaly Explorer',
        huntFor: 'Budgets, tenders and public spending made readable.',
        buildOn: 'data.gov.in, GeM open tenders',
        pageNumber: 6,
        pdfUrl: '/ps/Incursion2027_Track4_Glass_Wall.pdf#page=6',
        background:
          'Public procurement accounts for 20%–22% of India’s GDP. While digitized across GeM, CPPP, and state portals, records are fragmented across CAPTCHA tables, unindexed PDFs, and messy nested OCDS JSON schemas—making cross-department price comparisons or single-bidder anomaly checks take weeks of forensic work.',
        objective:
          'Design and build an interactive citizen-facing web platform that ingests non-standardized Indian procurement datasets (OCDS paired with GeM/CPPP snapshots), normalizes schemas and entities, computes explainable red-flag indicators and cross-department price benchmarks, and renders tenders as plain-language audit trails.',
        suggestedFocusAreas: [
          'Schema Normalization & Entity Resolution Pipeline (mandatory) on raw nested OCDS JSONL/CSV & GeM/CPPP snapshots',
          'Explainable Red-Flag Engine (at least 3 OCP 2024 indicators with exact formula, threshold, and source fields)',
          'Cross-Department Price Benchmarking & Search across item, category, buyer, and vendor with unit context',
          'Citizen-Readable Audit Trail & Plain-Language Explainer decoding jargon (L1, BOQ, Corrigendum, Reverse Auction)',
        ],
        dataAndTools: [
          'Assam State Public Procurement OCDS (OCP Registry #131, 34,232+ tenders) & CivicDataLab Assam/Himachal Pradesh OCDS repos',
          'GeM public bids, CPPP/eProcure snapshots, and Open Government Data (data.gov.in)',
          'OCDS release schema & OCP Red Flags Guide / OCDS Cardinal',
        ],
        mustShowDemo:
          'Walk through real Indian tender data snapshots showing source records and the exact formula, threshold, and fields behind each flag. Contracts with zero flags must read "no defined risk indicators triggered" (never "confirmed clean" or "proof of corruption").',
        bonus: [
          'Five or more red-flag indicators including cost overrun and corrigendum churn',
          'Buyer-vendor collusion network graph showing recurring clusters',
          'Tender PDF spec extractor & RTI-ready citation-backed evidence export',
        ],
        sources: [
          'OCP Data Registry India: Assam State Finance Dept. (publication/131) & CivicDataLab GitHub repos',
          'OCP Red Flags in Public Procurement (2024) & OCDS Cardinal (github.com/open-contracting/cardinal-rs)',
          'GeM (gem.gov.in), CPPP (eprocure.gov.in), OGD Platform India (data.gov.in)',
        ],
      },
      {
        id: 'gw-2',
        code: 'GW-2',
        category: 'Public Services',
        title: 'Plain-Language Scheme Discovery & Application Readiness Assistant',
        huntFor: 'Scheme discovery, application journey, wait times.',
        buildOn: 'myScheme, synthetic records',
        pageNumber: 8,
        pdfUrl: '/ps/Incursion2027_Track4_Glass_Wall.pdf#page=8',
        background:
          'Millions of eligible citizens miss welfare benefits because rules are buried in dense circulars and applications fail over minor document mismatches. First-time applicants and daily-wage workers lose wages making repeated visits to offices or CSCs just to learn what prerequisite certificates are needed first.',
        objective:
          'Build a web app using dated scheme rules modeled on myScheme and synthetic citizen records that matches citizens to central and state schemes via plain-language questions, explains why they qualify, maps prerequisite document dependencies, handles incomplete/conflicting info, and provides an application-readiness tracker.',
        suggestedFocusAreas: [
          'Plain-language eligibility matching with clear "why you qualify" explanations',
          'Step-by-step prerequisite document dependency mapping',
          'Pre-submission readiness checklist and mock validation',
          'Assisted-mode workflow for CSC operators or family members',
        ],
        dataAndTools: [
          'Dated scheme rules and catalogs modeled on myScheme (organizer-provided)',
          'Synthetic citizen personas with known outcomes (eligible, ineligible, incomplete, conflicting)',
          'Synthetic application records',
        ],
        mustShowDemo:
          'Take a persona from zero awareness to matched schemes and a submission-ready document checklist, then show incomplete/conflicting personas handled via follow-up questions. Report eligibility accuracy and checklist completeness (outputs must be framed as guidance, not a promise).',
        bonus: ['Vernacular language support or printable offline checklists'],
        sources: [
          'Gupta, S. (2017), J-PAL: "Perils of the Paperwork" (Delhi widow-pension study)',
          'Scroll.in / Artha India Research Advisors: India’s fragmented welfare system & exclusion errors',
        ],
      },
      {
        id: 'gw-3',
        code: 'GW-3',
        category: 'Grievances',
        title: 'Close the Loop: Make "Resolved" Something a Grievance System Must Prove',
        huntFor: 'Complaint routing, escalation, proof of resolution.',
        buildOn: 'Synthetic CPGRAMS-style data',
        pageNumber: 10,
        pdfUrl: '/ps/Incursion2027_Track4_Glass_Wall.pdf#page=10',
        background:
          'Citizens file grievances that vanish, bounce between departments, or get marked "resolved" without action. DARPG reported 2,33,714 pending state/UT grievances on 31 July 2026 (~36% higher than Dec 2025), alongside 78,793 pending central cases.',
        objective:
          'Build a grievance lifecycle system that makes every stage publicly auditable (with zero PII exposed) so "resolved" must be proven rather than claimed: clear ownership, SLA-clock escalation, citizen closure verification, and pattern analysis flagging chronic delays or suspicious closure rates for human review.',
        suggestedFocusAreas: [
          'Visible accountability: clear complaint ownership, live SLA clock, automatic breach escalation',
          'Closure verification: citizen confirms or rejects resolution, detecting fake closures',
          'Pattern analysis: surfacing departments, wards, or officers with chronic delays or suspicious closure spikes',
        ],
        dataAndTools: [
          'Synthetic CPGRAMS-style complaint records (text, department, officer, timestamps, status changes, closure remarks)',
          'Department-wise SLA rules and simulated citizen feedback',
        ],
        mustShowDemo:
          'Run a full complaint-to-closure flow: filing, SLA clock start, visible hand-offs, automatic breach escalation, citizen rejecting a fake closure, privacy-safe public transparency view update, and pattern view flagging chronic-delay departments. Report escalation correctness and closure-evidence validation.',
        bonus: [
          'Public page with each department’s closure-verification rate',
          'Auto-generated escalation notices',
          'Multilingual complaint intake',
        ],
        sources: [
          'DARPG monthly CPGRAMS report for States/UTs (July 2026): 2,33,714 pending grievances',
          'DARPG monthly report for Central Ministries (June 2026): 1,96,133 received, 78,793 pending',
        ],
      },
      {
        id: 'gw-4',
        code: 'GW-4',
        category: 'Accountability',
        title: 'Bharat Trust Log: A National Transparency Log for Government Records',
        huntFor: 'Verifiable records, RTI, audit trails. Blockchain optional.',
        buildOn: 'RTI process, verifiable credentials',
        pageNumber: 12,
        pdfUrl: '/ps/Incursion2027_Track4_Glass_Wall.pdf#page=12',
        background:
          'Departments issue crores of certificates, land records, and RTI replies annually, yet remain vulnerable to insider tampering—backdating, silent deletion, or showing different record versions to different citizens. A plain QR code or database still forces citizens to trust the issuer’s server.',
        objective:
          'Build a Certificate-Transparency-style append-only, publicly auditable log for mock government departments where every issued record is committed to a Merkle tree. Citizens can verify online or offline (against a signed checkpoint) that a record was included and never altered, and corrections appear strictly as linked new entries.',
        suggestedFocusAreas: [
          'Append-only Merkle tree log returning signed inclusion proofs (hashes/metadata only, zero PII in public log)',
          'Signed checkpoints (tree heads) anyone can verify',
          'Inclusion verification and independent monitor tamper detection (rewritten, reordered, or deleted records)',
          'Linked correction history (v1, v2, revoked) — never silent overwrites',
        ],
        dataAndTools: [
          'Synthetic multi-department dataset (certificates, land extracts, RTI replies; no real personal data)',
          'RFC 6962 & RFC 9162 Certificate Transparency designs; W3C Verifiable Credentials; Merkle trees; Ed25519 signatures (blockchain optional)',
        ],
        mustShowDemo:
          'Issue synthetic records and verify one with its inclusion proof. Tamper with, delete, or backdate a record in the DB and show the monitor catching it with cryptographic proof. Demonstrate a linked correction entry and explain what offline verification does and does not guarantee.',
        bonus: [
          'Scale benchmark: 1,00,000 simulated records with proof verification in < 2 seconds',
          'Advanced fork (split-view) detection with consistency proofs',
          'Full issuer key lifecycle (rotation & revocation)',
          'Offline QR verification, Hindi/Marathi UI, or cross-state log federation',
        ],
        sources: [
          'IETF RFC 6962 & RFC 9162 (Certificate Transparency)',
          'W3C Verifiable Credentials Data Model',
          'Satark Nagrik Sangathan 2024–25 RTI Report Card: 4.13 lakh pending appeals/complaints',
        ],
      },
    ],
  },
  {
    sectorId: 'sector-05',
    slug: 'survival-city',
    number: 'SECTOR 05',
    name: 'SURVIVAL CITY',
    tag: 'Smart Cities & Civic Services',
    themeNote: 'Physical city systems that run better with data. Prove improvement against a baseline.',
    accentColor: 'emerald',
    trackPdfUrl: '/ps/Incursion2027_Track5_Survival_City.pdf',
    problems: [
      {
        id: 'sc-1',
        code: 'SC-1',
        category: 'Transport',
        title: 'Resilient Urban Mobility: Maintaining Transportation Connectivity During Infrastructure Failures',
        huntFor: "Multimodal travel, crowding, women's safety, accessibility.",
        buildOn: 'GTFS, OSM',
        pageNumber: 6,
        pdfUrl: '/ps/Incursion2027_Track5_Survival_City.pdf#page=6',
        background:
          'Urban transport depends on interconnected roads, bridges, and transit lines. Natural disasters such as floods and earthquakes can sever critical links and isolate entire neighbourhoods from hospitals, schools, and markets.',
        objective:
          'Build a system that identifies critical transportation infrastructure, simulates road and transit failures, measures how failures impact access to essential destinations, and computes multimodal recovery routes to restore city connectivity.',
        suggestedFocusAreas: [
          'Identify critical roads, bridges, and transit links whose failure isolates neighbourhoods',
          'Simulate infrastructure failures (floods, damaged roads, unavailable transit lines)',
          'Develop alternative multimodal routes across remaining road and transit networks',
          'Analyze and visualize connectivity and accessibility before and after disruptions',
        ],
        dataAndTools: [
          'Common road-network snapshot (OpenStreetMap & GTFS), essential destinations list, and simulated failures',
          'Optional team-created synthetic failure and road-closure scenarios',
        ],
        mustShowDemo:
          'Simulate multiple infrastructure failures on a city map, highlight isolated neighbourhoods and unreachable essential facilities, and compare connectivity and travel accessibility before and after recovery (reporting % connected locations, isolated neighbourhoods, and average travel time).',
        bonus: [
          'Women’s-safety and accessibility layers (lighting, step-free routes) in recovery plans',
          'Ranked list of bridges and links most worth strengthening',
          'Interactive what-if control for failure severity',
        ],
        sources: [
          'Transportation Research Part A (2024): Resilience simulation of 2.4B+ trips across 8,000+ urban areas (S0965856424000648)',
        ],
      },
      {
        id: 'sc-2',
        code: 'SC-2',
        category: 'Traffic',
        title: 'Adaptive Traffic Signal Timing for Indian Junctions',
        huntFor: 'Signal timing, congestion, violations, incidents.',
        buildOn: 'SUMO, traffic video sets',
        pageNumber: 8,
        pdfUrl: '/ps/Incursion2027_Track5_Survival_City.pdf#page=8',
        background:
          'Fixed-time signal plans fail to adapt to shifting daily demand and India’s heterogeneous, non-lane-based traffic (cars, two-wheelers, autos, buses). While Bengaluru’s adaptive system cut travel time by 33% at Hudson Circle, coverage remains partial.',
        objective:
          'Develop a simulated adaptive traffic signal controller for Indian urban junctions that responds to changing demand and mixed traffic, demonstrating measurable reductions in waiting time, queue length, and pedestrian delay against fixed-time signals.',
        suggestedFocusAreas: [
          'Adjust signal timing dynamically across peak, off-peak, and event demand',
          'Handle mixed Indian traffic (cars, 2W, autos, buses), pedestrians, and noisy/missing sensor data',
          'Measure waiting time, queue length, and pedestrian delay improvements vs. fixed-time control',
        ],
        dataAndTools: ['SUMO traffic simulator, OpenStreetMap, synthetic demand, optional traffic video'],
        mustShowDemo:
          'Compare fixed-time signals and your adaptive solution on identical simulated traffic scenarios. Report average waiting time, queue length, and pedestrian delay for both (simulation only, no live infrastructure control).',
        bonus: [
          'Multi-junction coordination (green wave) across consecutive intersections',
          'Priority for emergency vehicles',
          'Robustness test with noisy or missing sensor data',
        ],
        sources: [
          'Indian Infrastructure (2026): Bengaluru Adaptive Traffic Control System (169 junctions)',
          'Deccan Herald: 33% travel-time reduction at Hudson Circle',
          'arXiv (2026): SIGMA adaptive traffic control validated in SUMO on Kolkata intersections (arXiv:2608.18263)',
        ],
      },
      {
        id: 'sc-3',
        code: 'SC-3',
        category: 'Water',
        title: 'Leak Detection in Intermittent Water Supply Networks',
        huntFor: 'Leaks, distribution, urban flooding.',
        buildOn: 'Synthetic IoT flow, rainfall',
        pageNumber: 10,
        pdfUrl: '/ps/Incursion2027_Track5_Survival_City.pdf#page=10',
        background:
          'In cities with intermittent water supply, households fill storage tanks during scheduled supply hours, causing high normal flow that breaks conventional Minimum Night Flow (MNF) leak detection—leaving pipeline leaks undetected or misestimated.',
        objective:
          'Develop a software solution using simulated water flow, pressure, supply schedules, and network topology to detect leaks, localize affected areas, estimate water loss, and outperform conventional MNF-based baselines.',
        suggestedFocusAreas: [
          'Detect leaks by analyzing flow and pressure patterns across scheduled supply periods',
          'Localize areas most likely to have leaks using limited sensor data',
          'Compare performance against conventional MNF-based leak detection',
          'Estimate leak severity and prioritize areas for repair',
        ],
        dataAndTools: [
          'Simulated water network with supply schedules, tank-filling behaviour, and labeled leak events',
          'Simulated flow, pressure, and supply-schedule time series',
        ],
        mustShowDemo:
          'Demonstrate leak detection during scheduled supply periods and compare against a conventional MNF baseline. Report detection precision, recall, localization accuracy, and estimated water-loss error.',
        bonus: [
          'Ranked inspection list with estimated water loss per area',
          'Pressure-management recommendations',
          'Sensitivity analysis for sensor noise and missing data',
        ],
        sources: [
          'Al-Washali et al. (2019), Water (MDPI): "Modelling the Leakage Rate and Reduction Using MNF Analysis in an Intermittent Supply System"',
          'Farah & Shahrour (2017): "Leakage Detection Using Smart Water System" (36% NRW reduction)',
        ],
      },
      {
        id: 'sc-4',
        code: 'SC-4',
        category: 'Civic Tech',
        title: 'Equitable Detection of Unreported Civic and Sanitation Issues in Urban Wards',
        huntFor: 'Citizen reporting, waste and sanitation, ward services.',
        buildOn: 'OSM, OR-Tools',
        pageNumber: 12,
        pdfUrl: '/ps/Incursion2027_Track5_Survival_City.pdf#page=12',
        background:
          'Ward apps and helplines capture only what residents report. Participation skews toward higher-income, tech-literate areas, leaving under-represented neighbourhoods overlooked while staff drown in duplicate or incomplete tickets.',
        objective:
          'Build a ward decision-support solution combining citizen reports with maps, public datasets, or field observations to surface likely unreported civic/sanitation issues in low-reporting areas, deduplicate noisy reports, and outperform a reports-only baseline.',
        suggestedFocusAreas: [
          'Data integration combining citizen reports with OSM maps, public datasets, or field observations',
          'Coverage and fairness: identifying under-reporting neighbourhoods and overlooked issue types',
          'Decision support: prioritized ward view handling duplicate or low-quality tickets',
          'Evaluation showing improvement over a reports-only baseline',
        ],
        dataAndTools: [
          'Simulated ward dataset with ground-truth issues and partial citizen reports (aggregate/non-identifiable)',
          'OpenStreetMap and publicly available civic report datasets',
        ],
        mustShowDemo:
          'Compare a reports-only approach vs. your proposed approach on issue coverage, prioritization accuracy, and neighbourhood-level disparities. Present predicted issues as inspection candidates in a simple interface for non-technical ward staff.',
        bonus: [
          'Ward-level heatmap of likely under-reporting',
          'Multilingual or voice-based reporting channel',
          'Field-staff inspection route plan using OR-Tools',
        ],
        sources: [
          'Citizen Matters / OpenCity DataJam: Bengaluru 28-constituency civic participation bias',
          'Mumbai Speaks survey (Mumbai Citizens Forum & TISS, Free Press Journal): 5,450 respondents across 227 wards',
          'Praja Foundation (2022): Status of Civic Issues in Mumbai',
          'Walwadkar et al. (Sinhgad College, Pune): Smart Civic Issue Reporting System',
        ],
      },
    ],
  },
];
