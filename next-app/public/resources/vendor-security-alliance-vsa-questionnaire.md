---
title: "VSA Questionnaire Guide [2027]: Core vs Full + Q&As"
url: https://securityreviewready.com/resources/vendor-security-alliance-vsa-questionnaire
description: "Complete Vendor Security Alliance (VSA) questionnaire guide: VSA-Core (122 Qs) vs VSA-Full (278 Qs), 21 sections, sample answers, and automation."
---

Framework Guides11 min readUpdated December 26, 2026By Security Review Ready Team
# VSA Questionnaire Guide [2027]: Core vs Full + Q&As

The Vendor Security Alliance questionnaire (VSAQ) is a free, standardized third-party risk assessment maintained by the Vendor Security Alliance. It ships in two editions sharing the same 21 sections: VSA-Core (up to 122 questions) for lower-risk suppliers, startups, or fast baseline screening, and VSA-Full (up to 278 questions) for critical or high-risk vendors handling sensitive customer data. Every VSA-Core question appears word-for-word inside VSA-Full.

You do not need to draft answers from scratch. Map your SOC 2 Type II report, ISO/IEC 27001 Statement of Applicability, or CSA STAR (CAIQ v4) submission directly to the core technical sections, then layer in product-specific details for AI data handling, regional privacy, and sub-processors.
Figure 1: Scoping Vendor Security Alliance Core vs Full editions based on data sensitivity and criticality.
## Quick Mapping Strategy

Pull three files before opening the workbook: your SOC 2 Type II report (or ISO 27001 SoA), DPA with sub-processor list, and pen test summary. SOC 2 CC6 to CC9 directly answer IAM, encryption, vulnerability, incident, and vendor rows.

ISO 27001 Annex A fills governance gaps, and CSA STAR (CAIQ v4) covers cloud shared responsibility. Write fresh answers only for AI data use, regional privacy flags, and custom SLAs.

## VSA-Core vs VSA-Full Comparison

Choosing the right edition saves days of back-and-forth with procurement. If a buyer sends VSA-Full for a low-risk, no-PII tool, ask whether VSA-Core paired with your SOC 2 report clears intake. Because VSA-Core sits verbatim inside VSA-Full, completing Core never creates wasted work if a deal expands later.

| Factor | VSA-Core | VSA-Full |
| --- | --- | --- |
| Question count | Up to 122 questions | Up to 278 questions |
| Sections | 21 sections | Same 21 sections (every Core question verbatim) |
| Supplier tier | Lower-risk SaaS, startups, baseline screening | Critical or high-risk vendors handling sensitive data |
| License cost | Free (Vendor Security Alliance) | Free (Vendor Security Alliance) |
| Upgrade path | Start here; extend later without rework | Full superset of Core |
| Key evidence | SOC 2/ISO summary, DPA, sub-processor list | Full SOC 2/ISO, pen test, DR logs, AI & privacy docs |
| SRR pilot fit | Covered by $0 pilot (up to 300 rows) | Covered by $0 pilot (up to 300 rows) |

Need a structured spreadsheet baseline while waiting on a buyer portal invite? Check our vendor security questionnaire Excel template or our broader vendor security questionnaire guide.

## The 21 Sections of VSA-Core and VSA-Full

Both editions follow the same 21-section layout. Exact section labels can vary slightly across custom buyer copies, but the controls tested and expected evidence artifacts stay consistent. Use the table below to assign owners before filling out rows.

| Section | What Buyers Test | Best Evidence Artifact |
| --- | --- | --- |
| 01Service Overview & Scoping | Product scope, cloud host, data types processed. | Architecture diagram & overview |
| 02Legal, Definitions & Attestations | Legal entity, active audits, report validity dates. | SOC 2 Type II / ISO 27001 / CSA STAR |
| 03Data Inventory & Flows | Classification, storage regions, cross-border transfers, retention. | Data flow map & retention schedule |
| 04Security Governance & Program | Executive owner, policy cadence, risk register. | InfoSec Policy & risk register |
| 05Personnel Security & Training | Background checks, annual training, offboarding SLAs. | HR screening & training logs |
| 06Identity & Access Management | SSO/MFA, RBAC, least privilege, access reviews, PAM. | IAM policy & quarterly review log |
| 07Data Protection & Cryptography | Encryption in transit/rest, KMS rotation, data deletion. | Encryption standard & KMS config |
| 08Infrastructure, Cloud & Tenant Isolation | Tenant separation, container hardening, env isolation. | Cloud architecture & IaC baseline |
| 09Network Security & Endpoint Controls | WAF/firewall rules, VPC segmentation, disk encryption, EDR. | Network diagram & MDM/EDR summary |
| 10Vulnerability Management & Security Testing | Scan cadence, external pen tests, patch SLAs. | Pen test letter & patch SLA matrix |
| 11Secure Development & Software Supply Chain | Code review, SAST/SCA, build signing, SBOM support. | SDLC policy & CI/CD gate logs |
| 12Detection, Incident Response & Notification | Logging, alerting, tabletop drills, breach SLA. | IR Plan & DPA notification clause |
| 13Operational Resilience & Disaster Recovery | RTO/RPO, immutable backups, restore tests, ransomware prep. | BC/DR plan & restore test report |
| 14Sub-processors, Fourth Parties & Exit | Vendor vetting, change notices, termination data export. | Sub-processor list & exit procedure |
| 15Customer-Facing Application Controls | SAML SSO, audit logs, API auth, session timeouts. | Product security doc & admin guide |
| 16AI: Customer Data & Model Training | Model training opt-outs, retention, ZDR contracts. | AI data addendum & ZDR terms |
| 17AI: Governance & Oversight | AI risk reviews, feature inventory, human oversight. | AI Governance Policy & inventory |
| 18AI: Security & Abuse Prevention | Prompt-injection defenses, output filters, agent permissions. | AI threat model & eval summary |
| 19Privacy: Global Baseline | Processor roles, DSAR workflows, DPA availability. | Signed DPA & DSAR runbook |
| 20Privacy: EU/EEA/UK (GDPR) | SCCs, transfer impact assessments, UK addendum. | EU/UK GDPR addendum & TIA |
| 21Privacy: Regional Modules (US, India, Philippines) | CCPA/CPRA terms, US state laws, India DPDP, Philippines DPA. | Regional privacy addendum |

## Modern Additions: AI Governance, Resilience, and Regional Privacy

Legacy VSAQ releases focused on baseline SaaS security: access control, encryption, patching, and policies. Current VSA editions expand into three areas where enterprise reviews stall most often.

### AI/ML Governance

Expect explicit questions on training opt-outs, LLM ZDR contracts, prompt-injection defenses, and AI agent permissions.

### Operational Resilience

Reviewers verify immutable backups, RTO/RPO targets, recent restore test dates, and clean data-export exit plans.

### Multi-Region Privacy

Privacy splits into a global baseline plus EU/EEA/UK, US (CCPA/CPRA), India, and Philippines modules. Answer only in-scope regions.
Figure 2: Completing multi-tab VSA workbooks without breaking scoring logic or validation dropdowns.
## The Version-Mismatch Pitfall (Confirm the Edition Year First)

The costliest mistake happens before row one: pasting answers from an old VSAQ file into a newer buyer workbook without checking the edition year on the cover tab.

Legacy VSAQ versions had fewer sections and different conditional follow-ups. Reusing them shifts rows, skips AI and privacy items, and breaks Excel dropdowns (never put "Yes - see SOC 2" in a strict Yes/No cell). Keep exact enum values in answer cells and citations in the adjacent notes column.

## 12 Realistic Sample VSA Questions and Audit-Proof Answers

Lead with a direct status, state the concrete control or SLA, and cite the audit criterion. Adjust timelines and cloud specifics to match your real environment.
Q01GovernanceSOC 2 CC1.2, CC2.1
### Are information security policies documented and reviewed annually?

Yes. Policies cover access, encryption, change control, and incident response. Leadership reviews and approves them annually with version history logged (SOC 2 CC1.2, CC2.1).
Q02CertificationsSOC 2 Type II / ISO 27001
### Does production undergo an independent third-party audit?

Yes. An independent CPA firm audits production annually under SOC 2 Type II (Security, Availability, Confidentiality). Reports and bridge letters are shared under NDA.
Q03Identity & AccessSOC 2 CC6.1
### Is MFA required for production and administrative access?

Yes. Phishing-resistant MFA is enforced via central SSO for workforce accounts, source control, cloud consoles, and production. Password-only access is disabled (SOC 2 CC6.1).
Q04Access ReviewsSOC 2 CC6.2, CC6.3
### How do you enforce least privilege and handle offboarding?

RBAC requires owner approval before provisioning. Managers review production access quarterly, and IdP deactivation revokes active tokens immediately on departure (SOC 2 CC6.2, CC6.3).
Q05CryptographySOC 2 CC6.6, CC6.7
### How is customer data encrypted in transit and at rest?

Transit uses TLS 1.2 or TLS 1.3 with strong ciphers; HTTP redirects to HTTPS. Data at rest uses AES-256 via cloud KMS with annual key rotation (SOC 2 CC6.6, CC6.7).
Q06Tenant IsolationSOC 2 CC6.6
### How do you prevent cross-tenant data access?

Queries and object paths enforce server-side tenant ID scoping tied to the authenticated session. Automated integration tests verify isolation before release (SOC 2 CC6.6).
Q07Vulnerability MgmtSOC 2 CC7.1
### What are your scanning cadence and patch SLAs?

Container, OS, and dependency scans run on every build and weekly in production. SLAs: 24-72h critical, 7d high, 30d medium, 90d low (SOC 2 CC7.1).
Q08Pen TestingSOC 2 CC4.1, CC7.1
### Do you run external penetration tests?

Yes. An independent firm tests the web app and API annually and after major changes. Executive summaries listing remediation status are available under NDA (SOC 2 CC4.1).
Q09Incident ResponseSOC 2 CC7.3, CC7.4
### What is your breach notification SLA?

Our Incident Response Plan is tested via annual tabletop drills. Confirmed unauthorized disclosure of customer data triggers written notice within 48 hours per our DPA (SOC 2 CC7.3, CC7.4).
Q10ResilienceSOC 2 A1.2, A1.3
### What are your RTO, RPO, and restore test cadence?

Immutable encrypted backups span separate availability zones. Targets are under 4h RTO and under 1h RPO, validated by quarterly staging restores (SOC 2 A1.2, A1.3).
Q11Supply ChainSOC 2 CC9.2
### How do you vet sub-processors and notify customers?

Sub-processors undergo SOC 2 or ISO 27001 review and sign DPAs before onboarding. We publish our vendor list with 30-day advance notice of additions (SOC 2 CC9.2).
Q12AI & PrivacyDPA / AI Policy
### Is customer data used to train AI models?

No. Customer inputs and outputs never train foundation models or cross tenant boundaries. Optional LLM calls run under zero-data-retention (ZDR) terms per our AI addendum.

## Choosing Between VSA, SIG, and CAIQ v4 (Plus Pre-Flight Checks)

If a buyer lets you choose a standard questionnaire, pick the one that matches your product and their risk team. VSA works well for modern SaaS and startups needing clear AI and privacy coverage. For banking and heavily regulated enterprises, compare SIG vs SIG Lite. For cloud-first infrastructure reviews tied to CSA STAR, use CAIQ v4.

- Match Core or Full to risk tier: push back politely with SOC 2 evidence when VSA-Full is sent for a non-sensitive deployment.
- Keep spreadsheet integrity intact: never delete rows, overwrite formulas, or break dropdown enums when injecting answers.
- Attach cited proof upfront: link each answer to the exact SOC 2 section, policy page, or pen test letter to skip follow-up rounds.
Transparent Pricing for VSA AutomationRun 1 real customer questionnaire (up to 300 rows, covering both VSA-Core and VSA-Full) on our $0 free 24-hour pilot. Paid plans start at $100/month for small teams and are customizable based on team size, with zero annual lock-in.See Interactive Demo
## Frequently Asked Questions

### How many questions are in VSA-Core vs VSA-Full?

VSA-Core includes up to 122 questions across 21 sections for baseline screening of lower-risk vendors. VSA-Full includes up to 278 questions across the same 21 sections, and every VSA-Core question appears word-for-word inside VSA-Full.

### Is the Vendor Security Alliance questionnaire free to use?

Yes. The Vendor Security Alliance maintains VSAQ as a free, standardized third-party risk questionnaire so buyers and suppliers can reuse consistent security assessments without licensing fees.

### Can I answer a VSA questionnaire using my SOC 2 Type II or ISO 27001 report?

Yes. Core governance, access control, encryption, vulnerability management, and incident response sections map directly to SOC 2 Trust Services Criteria and ISO/IEC 27001 Annex A controls. You still need supplementary answers for product-specific privacy, AI training policies, and sub-processor details.

### Why should I check the VSA edition year before starting?

Older VSAQ spreadsheets used fewer top-level tabs and lacked dedicated AI governance, operational resilience, and multi-region privacy modules. Reusing answers from an outdated edition causes misaligned rows, broken dropdown validations, and avoidable buyer follow-ups.

### How much does Security Review Ready cost for VSA questionnaires?

Security Review Ready offers a $0 free 24-hour pilot on 1 real customer questionnaire up to 300 rows, which covers both VSA-Core (122 questions) and VSA-Full (278 questions). Paid plans start at $100/month for small teams and are customizable based on team size, with zero annual lock-in.
Free 24-Hour VSA Pilot
### Complete Your VSA-Core or VSA-Full Workbook With Citations

Both VSA-Core (122 questions) and VSA-Full (278 questions) fit inside our $0 free 24-hour pilot (up to 300 rows). Paid plans start at $100/month for small teams and scale to your team size with zero annual lock-in.
Run My VSA Free100% Verified CitationsZero Public AI TrainingNo Credit Card Required
