---
title: "Due Diligence Checklist [2027]: 50 DDQ Controls"
url: https://securityreviewready.com/resources/due-diligence-questionnaire-checklist
description: "Use this 50-point due diligence questionnaire checklist with required SOC 2/ISO/NIST artifacts and a 1-5 vendor maturity scoring rubric."
---

50-Point DDQ Checklist · Updated December 26, 2026
# Due Diligence Questionnaire Checklist: 50 Essential Questions for Vendor Assessment

Whether you are running third-party risk reviews for enterprise procurement or preparing your SaaS security packet to unblock a deal, a structured due diligence questionnaire checklist eliminates blind spots. Use this 50-point DDQ checklist with required evidence artifacts and a 1–5 scoring rubric to assess vendors consistently.

TL;DR

A due diligence questionnaire checklist standardizes vendor risk reviews across 50 controls spanning security, privacy, compliance, continuity, access, incident response, and subprocessors. Scoring responses on a 1–5 maturity scale helps procurement teams spot compliance gaps early, avoid vague attestations, and approve enterprise software vendors faster with verifiable evidence.
Figure 1: Auditing every DDQ checklist control against verifiable document excerpts before submission.
## What is a Due Diligence Questionnaire Checklist?

A due diligence questionnaire checklist (often called a DDQ checklist or vendor due diligence checklist) is a structured control inventory used by information security, GRC, legal, and procurement teams to evaluate prospective software suppliers and acquisition targets before granting data or network access. Unlike informal ad-hoc email questions, a standardized checklist maps every inquiry to an objective control expectation and an auditable proof document.

While massive industry templates like Shared Assessments SIG Core (850+ questions) or CSA CAIQ v4 (261 questions) make sense for heavily regulated banks or cloud infrastructure providers, most mid-market and enterprise SaaS evaluations perform faster with a targeted 50-question vendor risk questionnaire. On the vendor side, preparing source-cited answers to these 50 controls upfront (or indexing them via DDQ automation) prevents security reviews from delaying revenue by weeks.

7 Assessment Domains · 50 Total Controls
Security Controls10Data Privacy8Compliance & Certifications8Business Continuity6Access Management6Incident Response6Vendor Sub-Processing6
## 50-Point Due Diligence Checklist

Each item below pairs the exact vendor assessment question with the artifact reviewers should verify. If you are preparing responses as a SaaS vendor, compare your draft language against our 50 security questionnaire examples and vendor security questionnaire guide.

### Security Controls

Evaluates cryptography, network isolation, vulnerability management, secure software development, and endpoint hardening across production systems.
10 QuestionsSEC-01
Is all customer data encrypted at rest using AES-256 or stronger cryptography across databases, object storage, and backups?

Required Evidence: Cloud KMS encryption settings, SOC 2 CC6.6 evidence, or infrastructure architecture spec
SEC-02
Are encryption keys managed via a dedicated Key Management Service (KMS) or HSM with automated rotation at least annually?

Required Evidence: Cryptographic Key Management Policy and KMS key rotation configuration log
SEC-03
Is all customer data in transit encrypted using TLS 1.2 or TLS 1.3 across public endpoints and internal service boundaries?

Required Evidence: Qualys SSL Labs A/A+ scan report or load balancer TLS cipher configuration
SEC-04
Does an accredited independent third party perform full-scope application and infrastructure penetration testing at least annually?

Required Evidence: Penetration test executive summary letter and remediation attestation (dated within 12 months)
SEC-05
Are automated SAST, DAST, container, and dependency vulnerability scans enforced inside CI/CD deployment pipelines?

Required Evidence: Secure SDLC policy and CI/CD pipeline gate rules blocking critical CVEs
SEC-06
What enforceable remediation SLAs govern Critical, High, Medium, and Low vulnerabilities by CVSS score?

Required Evidence: Patch & Vulnerability Management Policy specifying SLAs (e.g. Critical ≤ 7 days, High ≤ 14–30 days)
SEC-07
Are production environments logically isolated from corporate, development, and staging networks via deny-by-default firewall rules?

Required Evidence: VPC/network topology diagram and ingress security group rules
SEC-08
Is live customer production data strictly prohibited from non-production development, QA, or staging databases?

Required Evidence: Environment Segregation Policy and synthetic/anonymized test-data seeding docs
SEC-09
Are security events, authentication logs, and admin actions centrally aggregated into an immutable SIEM retained for at least 12 months?

Required Evidence: Logging & Monitoring Policy, SIEM retention settings, and SOC 2 CC7.2 test results
SEC-10
Are all workforce endpoints and production hosts protected by managed EDR and full-disk encryption?

Required Evidence: MDM and EDR fleet coverage report confirming ≥ 99% managed compliance

### Data Privacy

Assesses data classification, contractual privacy commitments, tenant isolation, cross-border transfers, deletion guarantees, and AI model-training boundaries.
8 QuestionsPRV-01
Do you maintain a current data inventory and classification framework mapping where customer PII and confidential records reside?

Required Evidence: Data Classification Policy and Record of Processing Activities (RoPA)
PRV-02
Do you execute a standard Data Processing Addendum (DPA) incorporating Standard Contractual Clauses (SCCs) or UK/Swiss addenda?

Required Evidence: Standard DPA template detailing cross-border transfer safeguards
PRV-03
Can you fulfill Data Subject Access Requests (access, rectification, portability, erasure) within statutory GDPR and CCPA deadlines?

Required Evidence: Privacy Operations SOP verifying 30-day GDPR / 45-day CCPA fulfillment workflows
PRV-04
In which geographic jurisdictions is customer data hosted, and can customers enforce regional data residency pinning (e.g. US or EU)?

Required Evidence: Cloud region hosting schedule and contractual data residency terms
PRV-05
How is customer data logically segregated across multi-tenant relational databases, search indexes, caches, and object storage?

Required Evidence: Multi-tenant architecture spec (e.g. PostgreSQL Row-Level Security or per-tenant key scoping)
PRV-06
What is your committed data retention window and cryptographic deletion SLA (including backups) upon contract termination?

Required Evidence: Data Retention & Disposal Policy referencing NIST SP 800-88 within 30–90 days
PRV-07
Do you contractually prohibit using customer data, prompts, or outputs to train public or cross-tenant AI/ML models?

Required Evidence: AI Governance Policy, zero-data-retention API terms, and enterprise DPA exclusions
PRV-08
Are Data Protection Impact Assessments (DPIAs) completed prior to launching features or integrations that process sensitive personal data?

Required Evidence: Privacy by Design review checklist and recent DPIA completion log

### Compliance & Certifications

Verifies independent third-party audits, governance policies, sector-specific regulatory coverage, employee vetting, and cyber insurance backing.
8 QuestionsCMP-01
Do you hold a current, unqualified SOC 2 Type II report issued by an independent CPA firm covering Security (and Availability/Confidentiality)?

Required Evidence: Full SOC 2 Type II report (under NDA) plus bridge letter if period ended > 90 days ago
CMP-02
Do you maintain an active ISO/IEC 27001:2022 certification (or ISO 27701) issued by an accredited certification body?

Required Evidence: Valid ISO 27001 certificate confirming scope boundaries and expiration date
CMP-03
Is an executive-approved Information Security Policy suite formally reviewed, updated, and acknowledged by personnel annually?

Required Evidence: InfoSec Policy version control log, CISO/CEO sign-off, and staff attestation records
CMP-04
When handling regulated workloads, do you maintain attested compliance with HIPAA (BAA), PCI-DSS v4.0, or FedRAMP requirements?

Required Evidence: Countersigned BAA template, PCI Attestation of Compliance (AOC), or FedRAMP package
CMP-05
Are pre-employment background checks conducted on all full-time staff and contractors before granting system or customer data access?

Required Evidence: HR Background Screening Policy and onboarding gate audit trail
CMP-06
Do all employees complete security awareness training (plus OWASP secure coding for developers) at hire and annually thereafter?

Required Evidence: Training completion dashboard (≥ 95% completion) and curriculum outline
CMP-07
Does leadership perform an annual formal risk assessment with an actively tracked risk register and remediation deadlines?

Required Evidence: Annual Risk Assessment methodology and redacted risk register summary
CMP-08
Do you carry active Cyber Liability and Tech Errors & Omissions (E&O) insurance policies commensurate with enterprise contract exposure?

Required Evidence: Current Certificate of Insurance (COI) showing coverage limits and policy dates

### Business Continuity

Confirms operational resilience, recovery time/point targets, immutable backups, multi-zone redundancy, and tested disaster failover procedures.
6 QuestionsBCP-01
Do you maintain formally documented Business Continuity (BCP) and Disaster Recovery (DRP) plans reviewed at least annually?

Required Evidence: BCP/DRP executive summary, review sign-off date, and crisis team roster
BCP-02
What are your defined Recovery Time Objective (RTO) and Recovery Point Objective (RPO) commitments for production workloads?

Required Evidence: Service Level Agreement or DRP targets (e.g. RTO ≤ 4 hours, RPO ≤ 1 hour)
BCP-03
Are automated backups encrypted, stored across separate regions or availability zones, and protected with immutability locks?

Required Evidence: Backup architecture policy confirming WORM/Object Lock and isolated IAM credentials
BCP-04
How often do you execute full backup restoration tests to verify recovery integrity and measure actual restore speed?

Required Evidence: Quarterly or semi-annual backup restoration test logs with verified timestamps
BCP-05
Is production infrastructure architected across multiple isolated Availability Zones with automated health-check failover?

Required Evidence: Cloud deployment topology confirming multi-AZ database and compute redundancy
BCP-06
Do you conduct annual disaster recovery failover or crisis tabletop exercises and track corrective action items to completion?

Required Evidence: DR after-action report (dated within 12 months) and remediation tracking log

### Access Management

Checks workforce and customer authentication controls, RBAC least privilege, production elevation hygiene, periodic access reviews, and rapid offboarding.
6 QuestionsACC-01
Is phishing-resistant Multi-Factor Authentication (FIDO2/WebAuthn or TOTP) enforced for all employee, VPN, and cloud console logins?

Required Evidence: Identity Provider (Okta/Entra ID) MFA policy screenshot blocking SMS for admins
ACC-02
Does the platform support Enterprise SSO (SAML 2.0 / OIDC) and automated user lifecycle provisioning via SCIM without hidden paywalls?

Required Evidence: Product SSO/SCIM integration documentation and enterprise plan specification
ACC-03
Is workforce access to production infrastructure and customer accounts governed by Role-Based Access Control (RBAC) and least privilege?

Required Evidence: Access Control Policy and IAM role permission matrix
ACC-04
Do engineers have standing permanent access to live production databases, or is privileged access granted via just-in-time (JIT) elevation?

Required Evidence: Bastion/PAM workflow logs showing time-bound, dual-approved, recorded JIT sessions
ACC-05
Are user access privileges across production environments, code repositories, and internal SaaS tools formally recertified at least quarterly?

Required Evidence: Latest quarterly User Access Review (UAR) sign-off log and revocation records
ACC-06
What is your enforceable SLA for revoking all corporate, repository, and cloud access when an employee or contractor departs?

Required Evidence: HR Offboarding SOP and automated SCIM deprovisioning timestamps (≤ 1–24 hours)

### Incident Response

Evaluates breach readiness, contractual notification SLAs, 24/7 detection capabilities, forensic rigor, tabletop testing, and disclosure history.
6 QuestionsINC-01
Do you maintain a formal Incident Response Plan (IRP) defining severity tiers, containment runbooks, and executive escalation paths?

Required Evidence: Incident Response Plan table of contents, severity matrix, and RACI chart
INC-02
What is your contractual SLA for notifying affected enterprise customers after confirming a security incident involving customer data?

Required Evidence: DPA or MSA breach notification clause committing to 24–72 hour notice
INC-03
How are production systems monitored 24/7 for anomalous access, credential compromise, or potential data exfiltration?

Required Evidence: SOC/MDR service overview, SIEM alerting rules summary, and on-call rotation schedule
INC-04
Does your IRP mandate forensic evidence preservation (chain of custody, disk/memory capture) and formal root-cause analysis?

Required Evidence: Forensic handling runbook and sanitized Post-Incident Review (PIR) template
INC-05
Do Engineering, Security, Legal, and Leadership run cross-functional incident response tabletop exercises at least once every 12 months?

Required Evidence: Annual IR tabletop exercise summary report and attendance record
INC-06
Have you experienced any confirmed breach impacting customer confidential data in the past 24 months, and what remediation occurred?

Required Evidence: Written security attestation and Corrective & Preventive Action (CAPA) report if applicable

### Vendor Sub-Processing

Inspects fourth-party supply chain risk, subprocessor transparency, advance notice rights, flow-down DPAs, annual vendor re-reviews, and shadow AI controls.
6 QuestionsSUB-01
Do you publish a complete, current directory of third-party subprocessors detailing service scope and processing jurisdictions?

Required Evidence: Public Trust Center subprocessor URL or current DPA subprocessor schedule
SUB-02
Do customers receive advance written notice (typically 30 days) and a formal right to object before new subprocessors are added?

Required Evidence: DPA subprocessor notification clause and automated subscription alert page
SUB-03
Must every prospective subprocessor complete a security due diligence review before receiving production or customer data access?

Required Evidence: Third-Party Risk Management (TPRM) Policy and vendor onboarding review checklist
SUB-04
Are all subprocessors contractually bound to data protection and security obligations at least as strict as your commitments to buyers?

Required Evidence: Flow-down DPA requirements and vendor legal review SOP
SUB-05
How often do you reassess Tier 1 subprocessors and verify renewal of their SOC 2 Type II or ISO 27001 certifications?

Required Evidence: Annual vendor reassessment tracker showing audit dates and open findings
SUB-06
What technical and governance controls prevent employees from routing customer data through unapproved AI APIs or shadow SaaS tools?

Required Evidence: Acceptable Use Policy, SSO/CASB app-gating config, and procurement intake workflow
Figure 2: Preparing your 50-point packet upfront cuts enterprise diligence back-and-forth from weeks to days.
## How to Score DDQ Responses

Checking off “Yes” or “No” across a 50-point due diligence checklist masks operational risk: a startup with an unapproved draft policy looks identical on paper to an enterprise vendor with an unqualified SOC 2 Type II audit. Instead, grade every response on a 1–5 maturity scale based on implementation depth and independent proof. Vendors looking to consistently earn Level 4 and Level 5 ratings can follow our evidence-grounded response playbook.

| Score | Maturity Definition | Required Evidence | Procurement Outcome |
| --- | --- | --- | --- |
| Score 1: Ad-Hoc / Missing | Control does not exist, response is blank or contradictory, or the vendor cannot describe how customer data is protected. | None or verbal assurance only. | Automatic Risk Gate Failure. Block onboarding unless compensated or remediated pre-signature. |
| Score 2: Informal / Policy Only | Control is referenced in a draft policy or roadmap, but execution is manual, inconsistent, or lacks verifiable production scope. | Internal draft document or unverified Yes/No checkbox. | Conditional Review Only. Require contractual remediation SLA (30–90 days) before Tier 1/2 approval. |
| Score 3: Defined & Implemented | Control is approved in policy and operating in production, verified through internal screenshots or point-in-time exports. | Signed internal policy plus configuration screenshots or sample logs. | Acceptable baseline for Tier 2 vendors; pair with compensating controls or annual review for Tier 1. |
| Score 4: Measured & Audited | Control operates consistently under defined SLAs and has passed independent third-party testing within the last 12 months. | Unqualified SOC 2 Type II, ISO 27001 certificate, or CREST penetration test letter. | Approve for Tier 1 enterprise workloads under standard annual reassessment cadence. |
| Score 5: Automated & Continuously Verified | Control is enforced programmatically (such as CI/CD CVE build gates, automated SCIM deprovisioning, or immutable KMS policies) with continuous telemetry. | Independent audit report plus automated compliance monitoring logs and live citations. | Fast-track approval. Benchmarks best-in-class enterprise readiness. |

Decision Thresholds & Critical Fail Gates

Do not let a high average hide a single catastrophic gap. For Tier 1 vendors handling PII, financial records, or production credentials, require a minimum weighted average of 3.8 / 5.0 across all seven domains and enforce hard Score ≥ 3 gates on encryption at rest (SEC-01), TLS in transit (SEC-03), workforce MFA (ACC-01), tenant isolation (PRV-05), and breach notification SLAs (INC-02). Any Score 1 or Score 2 on a gate control triggers either a pre-signature remediation rider or formal CISO risk acceptance.

## Mapping This DDQ Checklist to NIST CSF 2.0 and ISO 27001:2022

Every domain in this 50-point checklist aligns with current supplier governance standards so your team can reuse one evidence library across buyer reviews. Access management, cryptography, logging, and incident SLAs map directly to the Supply Chain Risk Management (GV.SC) and core Protect, Detect, and Respond functions in our NIST vendor risk assessment questionnaire, while policy governance, subprocessor oversight, and annual audits cross-walk to Annex A supplier controls (A.5.19 through A.5.22) inside the ISO 27001 supplier security questionnaire. Mapping control IDs once lets procurement and GRC teams satisfy SOC 2, NIST CSF 2.0, and ISO 27001:2022 requests without duplicating evidence collection.

## Practitioner Field Notes: AI Subprocessors, Conditional Thresholds & Trust Center Parity

Completing or grading the 50 controls above is only half the workflow. Enterprise GRC teams reject or delay deals when surface-level answers contradict downstream AI data flows, miss conditional approval thresholds, or drift from public Trust Center commitments. Apply these three engineering checks before signing off on any DDQ packet:

### 1. Fourth-Party AI Subprocessor Audit Checks

Modern SaaS products route customer payloads through foundation model APIs, vector stores, embedding pipelines, and LLM observability tracers that rarely appear in older SOC 2 system descriptions. When auditing PRV-07 and SUB-01 through SUB-06, verify the technical boundary rather than relying on broad “we do not train on customer data” claims:

- Confirm inference endpoints operate under enforceable Zero Data Retention (ZDR) or enterprise API agreements that disable abuse-monitoring prompt retention, not standard consumer or developer-tier workspaces.
- Verify cross-region failover behavior: if a vendor commits to EU data residency (PRV-04), check whether regional rate-limit fallbacks spill inference or embedding jobs into US endpoints.
- Inspect logging and evaluation fourth parties (APM, error trackers, prompt eval tools) to confirm PII and secret redaction executes inside the vendor VPC before telemetry egress.

For deeper supply-chain tiering, combine these checks with our third-party risk assessment questionnaire scoring model.

### 2. The 1–5 Maturity Threshold Buyers Require for Conditional Approval

Enterprise buyers do not expect Score 5 across every line item on day one. Instead, security reviewers distinguish conditional approval bands from non-negotiable pass/fail gates:

- Conditional approval band (3.2–3.7 weighted average): Tier 1 vendors with Score 2 or Score 3 on operational-automation rows, such as lacking automated SCIM deprovisioning (ACC-02) or formal quarterly restoration test logs (BCP-04), typically win conditional sign-off when backed by a signed 30-to-90-day Security Remediation Rider and interim compensating controls (for example, SAML SSO enforcement plus manual monthly access recertification).
- Hard Score < 3 disqualifiers: Buyers routinely block onboarding regardless of overall score if SEC-01 (AES-256 at rest), SEC-03 (TLS 1.2+), ACC-01 (workforce MFA), PRV-05 (tenant isolation), or INC-02 (24–72 hour breach notice) fall below Score 3.

When a control sits at Level 2 or Level 3, structure the remediation commitment using a clean security questionnaire response template so buyer GRC and legal teams can approve the compensating control without extra follow-up cycles.

### 3. Cross-Checking DDQ Checklist Rows Against Live Trust Center Terms

The fastest way to trigger a protracted legal redline, or fail a buyer audit, is a mismatch between the spreadsheet DDQ and the vendor's public Trust Center or DPA. Before exporting your final responses, run a three-way parity check:

- Subprocessor registry parity: Verify that every vendor listed under SUB-01 matches the live Trust Center subprocessor table and DPA annex, including recently added AI infrastructure providers.
- Audit boundary & bridge letter parity: Confirm the system name and product SKUs in your SOC 2 Type II report (CMP-01) cover the exact service being procured and that the Trust Center hosts a current bridge letter if the audit period closed over 90 days ago.
- SLA & retention parity: Reconcile breach notification windows (INC-02), vulnerability remediation timelines (SEC-06), and post-termination deletion SLAs (PRV-06) across the DDQ file, Trust Center FAQs, and Master Services Agreement.

Keeping spreadsheet rows, legal annexes, and Trust Center summaries pinned to one evidence index via source-grounded DDQ automation eliminates version drift across concurrent enterprise reviews.

## Common DDQ Mistakes to Avoid

Even well-structured vendor risk programs break down when operational habits undermine the checklist. Watch out for these five common pitfalls when administering or responding to a DDQ checklist:

### 1Sending the same DDQ checklist to every vendor regardless of risk tier

Issuing a 50-to-200 question assessment to a low-risk utility vendor with zero PII access stalls procurement and exhausts security analysts. Tier vendors upfront (Tier 1 critical data access, Tier 2 internal business tools, Tier 3 no sensitive data) and apply the full 50-point due diligence checklist where data exposure justifies the review.

### 2Accepting bare 'Yes' checkboxes or 'industry best practices' claims without artifacts

An unverified 'Yes' on encryption or incident notification has zero audit value. Every affirmative response on a DDQ checklist must cite a concrete artifact (a SOC 2 control reference, policy version and page number, or penetration test letter); otherwise reviewers must score it as Level 1 or Level 2 until proven.

### 3Overlooking audit report expiration dates, scope exclusions, and bridge letters

A SOC 2 Type II report that ended 10 months ago or excludes the specific cloud product line you are buying leaves a blind spot. Always verify the exact system boundaries, audit period end date, auditor exceptions, and whether a current bridge letter covers the intervening gap.

### 4Ignoring fourth-party subprocessors and generative AI data-training clauses

Modern SaaS products chain multiple cloud infrastructure providers, analytics trackers, and third-party LLM APIs. Failing to inspect the subprocessor schedule and zero-data-retention AI commitments exposes buyer data to downstream leaks outside primary hosting regions.

### 5Managing DDQ evidence in scattered email threads and fragile spreadsheets

Copy-pasting answers across old Excel files breaks scoring macros and guarantees contradictory claims across deals. Both buyers and SaaS vendors should centralize source evidence and maintain an auditable citation trail linking every questionnaire cell to its originating policy paragraph.

## Due Diligence Checklist: Frequently Asked Questions

### What should be included in a due diligence questionnaire checklist?

A complete due diligence questionnaire checklist should evaluate seven core vendor risk domains: Security Controls, Data Privacy, Compliance & Certifications, Business Continuity, Access Management, Incident Response, and Vendor Sub-Processing. Every question should pair a clear control requirement with the specific evidence artifact (such as a SOC 2 Type II report, penetration test summary, or DPA) needed to verify the response.

### How many questions should a vendor DDQ checklist have?

For most SaaS and mid-market procurement workflows, a focused 50-point DDQ checklist provides sufficient depth to uncover material security and privacy risks without stalling deals for months. High-risk Tier 1 vendors handling regulated financial or healthcare data may warrant expansion to SIG Lite (125 questions) or CSA CAIQ v4 (261 questions), while Tier 3 low-risk tools often only need certificate verification.

### How do you score a due diligence questionnaire objectively?

Score each response on a standardized 1-to-5 maturity scale rather than accepting binary Yes or No answers. Level 1 reflects missing or ad-hoc controls, Level 3 indicates documented and implemented controls, and Level 5 confirms automated, continuously verified enforcement. Combine weighted domain averages with hard pass/fail gates on critical controls like encryption, MFA, and breach notification SLAs.

### How can teams complete or evaluate a 50-point DDQ checklist faster?

Software vendors accelerate completion by indexing their SOC 2 Type II report, ISO 27001 certificate, policies, and trust center documentation in a source-grounded DDQ automation platform such as Security Review Ready. Every drafted response cites the exact document, section, and page number for rapid human approval, cutting turnaround from weeks to under 24 hours.

## Related Guides

DDQ Automation: Complete Guide

Automate vendor and investor DDQs with verified source citations

Third-Party Risk Assessment Questionnaire

TPRM vendor tiering, fourth-party checks, and continuous monitoring

Security Questionnaire Response Template

Standardized response formats and compensating control phrasing

Vendor Risk Questionnaire (VRQ) Guide

Core assessment domains, frameworks, and scoring workflows

Vendor Security Questionnaire Guide

30 core questions, buyer scoring rubrics, and red flags

50 Security Questionnaire Examples

Real audit-proof vendor responses and buyer inquiries

How to Answer Security Questionnaires Fast

5-step operational playbook to eliminate review bottlenecks and hallucinations
Free 24-Hour Questionnaire Evaluation
### Complete your next 50-point DDQ in under 24 hours

Have a due diligence questionnaire waiting on security review? Upload your SOC 2 Type II report, policies, and spreadsheet to get verified, page-cited draft answers ready for human sign-off free.
Run My DDQ Free100% Verified CitationsZero Public AI TrainingNo Credit Card Required
