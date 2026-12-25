---
title: "SOC 2 Security Questionnaire [2027]: 10 Answers + Check"
url: https://securityreviewready.com/resources/soc-2-security-questionnaire
description: "Got a SOC 2 security questionnaire? Map CC1-CC9 controls, copy 10 audit-ready answers, or verify your draft against your PDF free in 24 hours."
---

SOC 2 & Vendor Risk16 min readUpdated December 26, 2026
# SOC 2 Security Questionnaire: 10 Sample Answers & Report Mapping

Passing your SOC 2 audit does not stop enterprise buyers from sending a SOC 2 security questionnaire. Procurement teams map every SOC 2 vendor assessment to the five AICPA Trust Services Criteria: Security (CC1–CC9), Availability, Processing Integrity, Confidentiality, and Privacy. They demand question-by-question citations from Sections I–IV of your report.

To pass fast, cite the exact SOC 2 control ID, test result, and page number alongside supporting policies for items outside your audit scope (like Type I operating effectiveness or HIPAA BAAs). Below are the 5 criteria mappings, 10 model answers, and how to automate the full response in under 24 hours.

## TL;DR: SOC 2 Compliance Questionnaires at a Glance

A SOC 2 security questionnaire (also called a SOC 2 compliance questionnaire) evaluates a software vendor's security controls against the five AICPA Trust Services Criteria: Security (mandatory CC1–CC9), Availability, Processing Integrity, Confidentiality, and Privacy.

- Why reports aren't enough: Buyers still send questionnaires to check out-of-scope criteria, subservice carve-outs, and breach notification SLAs.
- Audit-grounded answers: Strong responses cite specific SOC 2 control IDs (e.g. CC6.1, CC7.2, A1.3), page numbers, and supplemental policies for scope gaps.
- Automation speed: Grounded AI tools ingest your SOC 2 PDF and policies to draft fully cited spreadsheet answers in minutes instead of 15–30 engineering hours.
Figure 1: Anatomy of a SOC 2 Type II report, showing exactly where to pull system descriptions, control test results, and exception notes.Draft Verification & Citation Audit
## Can you verify our SOC 2 security questionnaire answers using the provided policy documents and add citations?

Yes. Grounding engines cross-check every existing draft answer directly against your SOC 2 Type II report (Sections I–IV), internal security policies, penetration test summaries, and signed DPA. Each cell is verified for accuracy, unsupported or overstated claims are flagged before a buyer sees them, and missing proof is filled in with exact Trust Services Criteria IDs (such as CC6.1, CC6.7, or CC7.2) and PDF page numbers.

Already filled out a workbook? Send your draft plus policy PDFs for a free 24-hour citation audit with row-level gaps flagged.
Run Free 24h Citation Audit
## AICPA Trust Services Criteria Mapped to SOC 2 Questions

Every SOC 2 vendor assessment maps back to the five AICPA Trust Services Criteria (TSC). Only Security (Common Criteria CC1 through CC9) is required in every SOC 2 examination; the remaining four criteria are optional based on your product and customer commitments:

| Trust Services Criterion | Scope Status | Common Questionnaire Questions Asked by Buyers | Where Evidence Lives |
| --- | --- | --- | --- |
| Security (Common Criteria)CC1.1 – CC9.2 | Mandatory in all SOC 2 audits | MFA enforcement, RBAC and quarterly access reviews, encryption at rest/in transit, vulnerability scanning, penetration testing, incident response SLAs, CI/CD change control, and vendor risk assessments. | Section IV Common Criteria tests (CC6 logical access, CC7 system operations, CC8 change management, CC9 vendor risk). |
| AvailabilityA1.1 – A1.3 | Optional (system uptime & recovery) | Published uptime SLAs, multi-AZ redundancy, automated database backup frequency, RTO/RPO targets, and annual disaster recovery failover test results. | Section III capacity/backup architecture plus Section IV A1.2 environmental safeguards and A1.3 recovery testing. |
| Processing IntegrityPI1.1 – PI1.5 | Optional (accuracy & completeness) | Input schema validation, automated reconciliation checks, idempotent job retries, audit logging of data transformations, and error-handling escalation. | Section IV PI1.2–PI1.4 validation, completeness, and output verification tests (or SDLC/QA policy if not audited). |
| ConfidentialityC1.1 – C1.2 | Optional (sensitive data lifecycle) | Data classification tiers, tenant isolation architecture, KMS key management, retention schedules, and cryptographic erasure upon contract termination. | Section IV C1.1 identification/protection and C1.2 secure disposal tests, backed by Data Classification & Retention Policies. |
| PrivacyP1.1 – P8.1 | Optional (PII & data subject rights) | Privacy notice transparency, GDPR/CCPA data subject access and deletion workflows, consent tracking, subprocessor disclosures, and AI/LLM training opt-out. | Section IV P1–P8 controls if in scope; otherwise your signed DPA, Privacy Policy, and subprocessor register. |
Quick Reference: Inside the 9 Common Criteria (CC1–CC9)
Within the mandatory Security criterion, roughly 80% of buyer SOC 2 questionnaire rows concentrate on four operational series: CC6 (Logical & Physical Access, Encryption), CC7 (System Monitoring, Vulnerability Management, Incident Response), CC8 (Change Management), and CC9 (Risk Mitigation & Vendor Management). CC1–CC5 cover governance, communication, risk assessments, and monitoring activities.

## Why Buyers Send a SOC 2 Security Questionnaire After You Pass

A SOC 2 security questionnaire is a structured vendor risk assessment aligned to the American Institute of Certified Public Accountants (AICPA) Trust Services Criteria. Within the broader enterprise security review process, procurement, legal, and InfoSec teams use a SOC 2 vendor assessment to inspect how a SaaS provider protects customer data across identity, infrastructure, engineering change control, and vendor operations.

Many founders assume handing over a signed SOC 2 Type II PDF under NDA ends the review. In practice, buyers still send a custom SOC 2 compliance questionnaire for four concrete reasons:

### 1. Narrow Audit Scope

Most SaaS SOC 2 audits test only the mandatory Security criterion (and sometimes Availability). Buyers still ask about Confidentiality, Processing Integrity, and Privacy controls.

### 2. Contractual Commitments

A SOC 2 report verifies internal controls existed in the past; a questionnaire locks down specific SLAs, such as a 48-hour breach notice or zero AI training on customer prompts.

### 3. Subservice Carve-Outs & CUECs

Auditors typically carve out cloud hosts (AWS, GCP, Azure) and list Complementary User Entity Controls (CUECs). Buyers ask how shared responsibility works in practice.

### 4. Standardized Vendor Scoring

Procurement teams feed uniform spreadsheet columns into risk scoring rubrics, such as the CAIQ v4 Excel template, CSA CAIQ v4, VSA questionnaire, or SIG and SIG Lite assessments, rather than reading 90-page narrative reports.

Want to see how buyer risk teams score completed assessments? Read our Vendor Security Questionnaire Guide for scoring rubrics and procurement red flags.

## How to Answer SOC 2 Questionnaires Using Your Audit Report

Instead of writing ad-hoc answers from memory, treat your SOC 2 report's four standardized AICPA sections as a structured citation index. Follow this four-step workflow to build audit-proof answers for any SOC 2 compliance questionnaire:
1
### Confirm Opinion, Audit Period, and Carve-Outs (Section I & II)

Check the Independent Service Auditor's Report (Section I) and Management's Assertion (Section II) for the exact audit window, whether the opinion is unqualified, and which subservice providers (e.g. AWS, Google Cloud, Auth0) are excluded under the carve-out method. If the audit window ended more than 90 days ago, pair your questionnaire with a signed SOC 2 bridge letter.
2
### Pull Architecture, Data Flows & CUECs (Section III)

Section III (Description of the System) contains pre-approved, auditor-vetted prose on cloud regions, network segmentation, data encryption paths, backup schedules, and Complementary User Entity Controls (CUECs). Reuse this exact language for architectural questions instead of improvising wording that contradicts your report.
3
### Cite Control IDs, Tests, and Exceptions (Section IV)

Map each questionnaire row to its corresponding Section IV test table, citing the exact TSC ID (e.g. CC6.1, CC7.2), control activity, and test outcome. Never hide a noted test exception; state the exception plainly alongside management's remediation steps and verification date.
4
### Close Out-of-Scope Questions with Supplemental Evidence

If your SOC 2 scope excludes Privacy, Processing Integrity, or specific details like CVSS patch SLAs and AI model opt-outs, bridge the gap by citing your Information Security Policy, annual penetration test executive summary, signed DPA, and BC/DR drill logs.

Handling broader enterprise or investor evaluations alongside SOC 2? See our guide to DDQ Automation for due diligence workflows beyond standard IT security reviews. If international buyers send an ISO-mapped workbook next to your SOC 2 report, map overlapping Annex A controls using our ISO 27001 supplier security questionnaire guide.

## 10 Common SOC 2 Questionnaire Questions with Sample Answers

Enterprise buyers reject bare “Yes” answers. Each response should affirm the control, summarize how it operates, and cite the exact Trust Services Criterion and supporting policy. Use these 10 templates across your next SOC 2 vendor assessment (especially for high-scrutiny categories covered in our AI notetakers enterprise security review breakdown, or explore 50 more cross-framework responses in our Security Questionnaire Examples library):
1. CC6.1 / CC6.2Identity & Access Control
### Do you enforce Multi-Factor Authentication (MFA) and least-privilege role-based access across production systems?
Audit-Ready Sample Answer:Yes. Phishing-resistant MFA (SAML SSO + FIDO2/TOTP) is mandatory for all workforce identities accessing our identity provider, cloud console, source repositories, and production infrastructure. Access is provisioned via role-based access control (RBAC) with manager approval, reviewed quarterly, and automatically revoked within 4 hours of termination. Documented in Access Control Policy Section 2.3 and audited with zero exceptions under SOC 2 Type II CC6.1 and CC6.2.2. CC6.6 / CC6.7Encryption & Key Management
### How is customer data encrypted at rest and in transit, and how are cryptographic keys managed?
Audit-Ready Sample Answer:All customer data at rest in databases, object storage, and snapshots is encrypted using AES-256 via cloud KMS with automated annual key rotation and strict IAM key-usage policies. Data in transit across public networks and internal service meshes is encrypted using TLS 1.3 (TLS 1.2 minimum with strong AEAD cipher suites). Verified in SOC 2 Type II Section III System Description and Section IV CC6.6/CC6.7.3. CC7.1 / CC7.2Vulnerability & Pen Testing
### How frequently do you run vulnerability scans and third-party penetration tests, and what are your remediation SLAs?
Audit-Ready Sample Answer:Automated SAST, SCA, and container image scanning run on every pull request in CI/CD, complemented by continuous cloud posture and weekly host vulnerability scans. A CREST-accredited third party conducts an annual application and network penetration test. Critical vulnerabilities are remediated within 7 days and High findings within 30 days. Audited under SOC 2 CC7.1 and CC7.2; executive pen test attestation letter is available under NDA.4. CC7.3 / CC7.4Incident Response & SLA
### Do you maintain a tested Incident Response Plan, and within what timeframe do you notify customers of a security breach?
Audit-Ready Sample Answer:Yes. Our Incident Response Plan defines severity tiers, containment runbooks, forensic evidence preservation, and root-cause post-mortems, and is tested annually via executive and engineering tabletop exercises. Per our Data Processing Addendum and SOC 2 CC7.4 controls, affected customers are notified without undue delay and no later than 48 hours after confirming a breach involving customer data.5. CC8.1Change Management
### Are production code and infrastructure changes peer-reviewed and separated from development environments?
Audit-Ready Sample Answer:Yes. Production, staging, and development environments run in logically isolated cloud accounts. All application and Infrastructure-as-Code changes require version control in Git, automated CI test suites, and mandatory peer review by an engineer other than the author before deployment. Direct SSH or manual console edits to production resources are restricted and logged. Tested under SOC 2 CC8.1.6. CC9.2Vendor & Subprocessor Risk
### How do you evaluate third-party subprocessors that store or process customer data?
Audit-Ready Sample Answer:Before onboarding any critical vendor or subprocessor, Security completes a formal vendor risk assessment reviewing current SOC 2 Type II or ISO 27001 reports, data residency, encryption standards, and DPA commitments. Critical vendors are re-evaluated annually under SOC 2 CC9.2, and customers receive 30 days' advance notice via our subprocessor registry prior to adding new data subprocessors.7. A1.2 / A1.3Backup & Disaster Recovery
### What are your backup frequency, Recovery Time Objective (RTO), Recovery Point Objective (RPO), and DR test cadence?
Audit-Ready Sample Answer:Primary production databases run continuous point-in-time recovery (PITR) with automated encrypted daily snapshots replicated across multiple availability zones and an alternate region. Our documented targets are an RTO of 4 hours and an RPO of 1 hour. Automated backup restoration drills are executed quarterly and full disaster recovery failover tests are conducted annually, audited under SOC 2 A1.2 and A1.3.8. C1.1 / C1.2Confidentiality & Data Disposal
### How is tenant data logically segregated, and how is customer data purged after contract termination?
Audit-Ready Sample Answer:All multi-tenant database queries enforce strict tenant-identifier scoping at the application and row-level policy layers, validated in automated integration tests. Upon written customer request or within 30 days of contract expiration, production tenant records are logically deleted and backups age out on an immutable 30-day cycle via cryptographic erasure. Governed by Data Retention Policy Section 4 and SOC 2 C1.1/C1.2.9. PI1.1 / PI1.4Processing Integrity
### What controls ensure customer data is processed completely, accurately, and without unauthorized alteration?
Audit-Ready Sample Answer:Incoming API payloads undergo strict schema and boundary validation before persistence, while asynchronous pipelines use idempotency keys, transactional outbox guarantees, and dead-letter queues with automated alerting. Daily reconciliation checks verify record completeness across ingestion and reporting stages. Supported by SDLC quality gates and, where applicable, SOC 2 Processing Integrity criteria PI1.1–PI1.4.10. P3.1 / P4.1Privacy & AI Governance
### Do you support GDPR/CCPA data subject rights, and is customer data ever used to train public AI or LLM models?
Audit-Ready Sample Answer:We honor verified GDPR and CCPA access, correction, export, and deletion requests within statutory 30-day windows via documented privacy workflows and our signed DPA. Customer data is never used to train foundation or third-party AI models; any LLM API subprocessors operate under zero-data-retention enterprise agreements as disclosed in our subprocessor directory and Privacy Policy.Figure 2: Direct page-and-control citation extraction from an 85-page SOC 2 PDF.
## Practitioner Playbook: Type I Reports, Exceptions, Citations & Carve-Outs

Standard sample answers handle straightforward CC6–CC8 rows, but enterprise reviewers stall deals on three specific edge cases: point-in-time Type I reports or audit exceptions, lazy report cross-references, and cloud subservice carve-outs. Use the exact patterns below to clear procurement without back-and-forth follow-ups.

### 1. How to Answer When You Only Have SOC 2 Type I or Have an Audit Exception

Procurement analysts inspect Section I (Auditor's Opinion) and Section IV (Tests of Controls) on day one. Mislabeling a Type I report as Type II, or writing “No exceptions” when Section IV records a sample failure, immediately flags your team as a compliance risk. Instead, provide transparent scope boundaries paired with compensating operational evidence.

| Dimension | SOC 2 Type I | SOC 2 Type II |
| --- | --- | --- |
| What It Attests | Control design suitability at a single point-in-time date. | Design suitability plus operating effectiveness over a 3–12 month window. |
| Auditor Evidence Testing | Inquiry, walkthroughs, and point-in-time configuration inspection. | Statistical sampling of logs, PR approvals, access reviews, and incident tickets across months. |
| Procurement Reception | Accepted for pilots or mid-market deals with a contractual milestone to deliver Type II within 6–12 months. | Gold standard for Fortune 500, fintech, and healthcare reviews; accelerates security sign-off. |
| Questionnaire Phrasing | State Type I attestation date explicitly, cite active Type II observation window end date, and attach live operational proof (e.g. pen test summary). | Cite the Type II audit period, exact TSC control IDs, test results, and attach a bridge letter if the period ended >90 days ago. |
Compensating Language: SOC 2 Type I Only“We hold an unqualified SOC 2 Type I report as of [Date] covering Security (CC1–CC9) with zero design exceptions (Section I, p. 3). Our 6-month SOC 2 Type II observation window runs from [Start Date] through [End Date], with final Type II issuance scheduled for [Month/Year]. To demonstrate current operating effectiveness, we attach our annual CREST penetration test attestation ([Date]) and continuous MDM/SSO compliance exports.”Compensating Language: Noted Audit Exception“In SOC 2 Type II Section IV (CC6.2, p. 38), 1 of 25 sampled employee terminations experienced a 36-hour delay in secondary SaaS token revocation (target SLA: 4 hours). No post-termination login occurred per IdP audit logs. Management remediated the gap on [Date] by enforcing SCIM automated deprovisioning across all tier-1 apps and adding a daily automated HRIS-to-IdP reconciliation alert, verified via re-testing on [Date].”
### 2. Why Buyers Reject “See Attached SOC 2 Report” (Cite Section IV, CC6.1, p. 34 Instead)

Writing “See attached SOC 2 report” inside a vendor spreadsheet or portal is the fastest way to get a questionnaire kicked back. Enterprise TPRM platforms score each row individually, and InfoSec analysts reviewing 15 vendors a week will not hunt through an 85-page PDF to confirm whether your SSO policy covers contractors or whether key rotation is automated.
Rejected Answer
“Yes. See attached SOC 2 Type II report.”
Accepted Answer (Exact Section + Page Citation)
“Yes. Production cloud and Git access require SAML SSO with FIDO2/TOTP MFA and quarterly RBAC recertification (SOC 2 Type II, Section IV, CC6.1, p. 34; tested with zero exceptions; architecture detailed in Section III, p. 16).”

### 3. Handling Subservice Organization Carve-Outs (AWS/GCP Inclusive vs. Carve-Out Method in Section III)

Almost every SaaS SOC 2 report uses the carve-out method rather than the inclusive method in Section III (Description of the System) for cloud infrastructure providers like AWS, GCP, or Azure. Under the carve-out method, your CPA firm excludes the cloud provider's physical data center, environmental, and hypervisor controls from your audit opinion and lists Complementary Subservice Organization Controls (CSOCs) alongside Complementary User Entity Controls (CUECs) expected of your customers.
How to Phrase Carve-Out Questions (Physical Security & Hosting)
Never answer “N/A” to physical security or data center questions on a SOC 2 security questionnaire. Instead, state clearly:

“All production workloads run on AWS in us-east-1 and eu-west-1. Per SOC 2 Type II Section III (Subservice Organizations, p. 12), AWS physical and environmental controls are addressed via the carve-out method and verified annually against AWS's own SOC 2 Type II and ISO 27001 reports under our CC9.2 vendor risk program (Section IV, p. 62). Logical encryption, IAM, and network segmentation remain within our direct SOC 2 boundary (CC6.1–CC6.7).”

If your buyer also requests cloud shared-responsibility mapping in spreadsheet form, pair your SOC 2 answer pack with our CAIQ v4 Excel template so cloud-layer and application-layer responsibilities are explicitly separated.

## Automating SOC 2 Questionnaire Responses with AI

Manually Ctrl+F-ing through a 90-page SOC 2 Type II PDF and dozens of policies takes 15 to 30 engineering hours per questionnaire. Yet pasting a buyer spreadsheet into generic ChatGPT creates serious legal liability: ungrounded LLMs routinely invent certifications, claim controls outside your SOC 2 scope, and strip complex Excel formulas.

A grounded security questionnaire automation pipeline eliminates guesswork by anchoring every generated answer to your actual audit evidence:
1. Ingest Audit EvidenceIndex your SOC 2 Type II report (Sections I–IV), InfoSec policies, penetration test executive summary, and DPA into an isolated evidence vault.2. Deterministic TSC MappingEach question is matched to exact Trust Services Criteria IDs, page numbers, and verbatim paragraphs, while true scope gaps are explicitly flagged instead of hallucinated.3. Review & Native ExportYour security lead verifies each citation in minutes and exports directly back to the buyer's Excel workbook or portal with formulas and dropdowns intact.
Even if your SOC 2 compliance program runs on Vanta or Drata, teams handling complex multi-tab spreadsheets often pair their audit report with a dedicated Vanta questionnaire alternative to preserve workbook formulas and attach exact page-level citations.

## Frequently Asked Questions

### Why do buyers still send a SOC 2 security questionnaire if we already have a SOC 2 Type II report?

A SOC 2 Type II report only covers the specific Trust Services Criteria and system boundaries your auditors tested during a past window. Enterprise buyers still send a SOC 2 compliance questionnaire to verify controls outside your audit scope (such as Privacy or Processing Integrity), confirm subservice carve-outs, check current-state gaps since the audit end date, and lock in contractual commitments like breach notification SLAs or AI data-training restrictions.

### What is the difference between a SOC 2 compliance questionnaire and a SOC 2 audit report?

A SOC 2 audit report is an independent attestation issued by a licensed CPA firm evaluating your controls against the AICPA Trust Services Criteria. A SOC 2 security questionnaire (or SOC 2 vendor assessment) is a buyer-issued spreadsheet, document, or portal form asking structured questions aligned to those criteria so procurement and risk teams can score your security posture consistently alongside non-SOC 2 vendors.

### Can we pass a SOC 2 vendor assessment with only a SOC 2 Type I report?

Yes, many mid-market and enterprise buyers accept a SOC 2 Type I report for initial onboarding or pilot deployments, provided you transparently state your Type II observation window end date and supply supplemental evidence such as penetration test summaries, architecture diagrams, and live policy excerpts. Highly regulated financial or healthcare buyers may include a contract rider requiring Type II delivery within 6 to 12 months.

### How can we automate SOC 2 security questionnaire responses without risking hallucinations?

Dedicated questionnaire automation engines index your SOC 2 audit report (including Section III system descriptions and Section IV control test results), security policies, and DPAs into a grounded retrieval library. Each questionnaire row is mapped strictly to verified paragraphs with page numbers and TSC control IDs, while out-of-scope questions are flagged for human review instead of fabricated.

## Related Security Questionnaire Guides

DDQ Automation Guide

Automate enterprise and investor due diligence questionnaires with verified citations.

Security Questionnaire Automation

Cut spreadsheet response time by 90% while preserving native Excel formulas.

50 Security Questionnaire Examples

Real vendor questions, auditor intent, and copy-ready answer templates.

Vendor Security Questionnaire Guide

Buyer scoring rubrics, 30-question checklists, and 7 procurement red flags.

Vanta Questionnaire Alternative

How dedicated citation engines compare to bundled GRC questionnaire add-ons.
Free SOC 2 Questionnaire Run
### Turn Your SOC 2 Report Into Verified Questionnaire Answers

Upload your SOC 2 Type I or Type II report alongside your buyer's Excel or Word questionnaire. Security Review Ready maps every question to exact TSC controls and page citations in under 24 hours.
Auto-Fill My Questionnaire Free100% Verified CitationsZero Public AI TrainingNo Credit Card Required
