---
title: "CAIQ v4 Excel Template: 261 Controls & Answers"
url: https://securityreviewready.com/resources/templates/caiq-v4-excel-template
description: "Get the complete CAIQ v4 Excel template structure across all 261 CCM 4.0 controls and 17 domains, plus automated SOC 2 population in 24 hours."
---

Cloud Security Alliance (CSA)Updated December 26, 2026
# CAIQ v4 Excel Template: 261 Controls, Domains & Sample Answers

The CAIQ v4 Excel template (Consensus Assessments Initiative Questionnaire v4.0.3) standardizes 261 cloud security questions mapped across 17 Cloud Controls Matrix (CCM v4.0) domains. Enterprise procurement and CSA STAR Level 1 submissions require exact workbook tabs containing control IDs, Yes/No/NA dropdowns, Shared Security Responsibility Model (SSRM) ownership, and implementation proof.

Filling all 261 rows by hand routinely takes 15–30 engineering hours, and breaking workbook validation dropdowns or misclassifying AWS/GCP datacenter carve-outs as "N/A" triggers automatic procurement delays. Below is the complete 17-domain control breakdown, a 20-row sample spreadsheet preview with SOC 2-backed model wording, and how to auto-populate the full workbook in under 24 hours.
BySecurity Review Ready TeamFigure 1: Preserving CSA CAIQ v4 multi-tab dropdown validations and column structure on export.
## Complete CAIQ v4 Excel Structure (17 CCM v4.0 Domains = 261 Controls)

Every official Cloud Security Alliance CAIQ v4 workbook splits controls into 17 standardized domains. Procurement analysts inspect whether your Excel tab answers include the exact column mapping shown below before accepting a CSA STAR filing or closing an enterprise SaaS deal.

| Code | CCM v4.0 Domain | Questions | Core Audit Evidence Mapped |
| --- | --- | --- | --- |
| A&A | Audit & Assurance | 10 | Independent audits, SOC 2 Type II, penetration tests, compliance scope |
| AIS | Application & Interface Security | 12 | SDLC gates, OWASP testing, API authentication, input validation |
| BCR | Business Continuity & Operational Resilience | 15 | BCP/DR testing cadence, RTO/RPO targets, immutable backups |
| CCC | Change Control & Configuration Management | 14 | PR reviews, CI/CD segregation of duties, emergency changes |
| CEK | Cryptography, Encryption & Key Management | 16 | AES-256 at rest, TLS 1.3 in transit, KMS key rotation policies |
| DCS | Datacenter Security | 14 | Physical perimeter, biometrics, cloud IaaS carve-outs (AWS/GCP) |
| DSP | Data Security & Privacy Lifecycle | 24 | Classification, GDPR/CCPA deletion SLAs, retention, DLP |
| GRC | Governance, Risk & Compliance | 14 | InfoSec policies, board oversight, annual risk assessments |
| HRS | Human Resources Security | 16 | Background checks, NDAs, security training, termination SLAs |
| IAM | Identity & Access Management | 24 | SAML SSO, phishing-resistant MFA, RBAC, quarterly access reviews |
| IPY | Interoperability & Portability | 9 | Open APIs, tenant data export formats, exit transition terms |
| IVS | Infrastructure & Virtualization Security | 19 | VPC segmentation, container hardening, network firewall rules |
| LOG | Logging & Monitoring | 17 | Centralized SIEM, immutable audit trails, alerting latency |
| SEF | Security Incident Management & Forensics | 16 | Incident runbooks, breach notification SLAs, tabletop tests |
| STA | Supply Chain Management & Accountability | 18 | Sub-processor reviews, annual SOC 2 vendor checks, DPAs |
| TVM | Threat & Vulnerability Management | 16 | CVE remediation SLAs, automated SAST/DAST, pen testing |
| UEM | Universal Endpoint Management | 7 | MDM enrollment, disk encryption, EDR deployment on laptops |
| TOTAL | All 17 CCM v4.0 Domains | 261 | Mapped to SOC 2, ISO 27001 & Cloud Shared Responsibility |

## Sample 20-Row CAIQ v4 Excel Preview (With Model Answers)

Enterprise buyers reject one-word "Yes" entries inside a CAIQ spreadsheet. Below are 20 representative rows drawn across the 17 CAIQ v4 domains demonstrating the exact Shared Responsibility tag and SOC 2 page-citation format required to pass review without follow-up calls.

| Control ID | Domain | CAIQ v4 Question | SSRM Scope | Model Implementation Note |
| --- | --- | --- | --- | --- |
| A&A-01.1 | Audit & Assurance | Are audit and assurance policies, procedures, and standards established, documented, approved, and reviewed annually? | SaaS Provider | Yes. Information Security Policy (§1.2) establishes annual audit review approved by CISO and Audit Committee; evidenced in SOC 2 Type II CC2.2 (p. 21). |
| A&A-03.1 | Audit & Assurance | Are independent third-party security assessments conducted at least annually against recognized standards? | SaaS Provider | Yes. Annual SOC 2 Type II examination and third-party grey-box penetration test executed every 12 months; executive summary available under NDA. |
| AIS-04.1 | Application Security | Is secure software development lifecycle (SDLC) governance enforced across production code changes? | SaaS Provider | Yes. Mandatory pull-request peer review, automated SAST/SCA scans in CI/CD, and protected main branches documented in SDLC Policy (§3.1) & SOC 2 CC8.1. |
| BCR-02.1 | Business Continuity | Are business continuity and disaster recovery plans tested at least annually with documented lessons learned? | Shared (IaaS / SaaS) | Yes. Automated database restore and multi-AZ failover drills executed semi-annually meeting RPO <= 1h and RTO <= 4h per BCDR Report §4. |
| CCC-03.1 | Change Control | Do production deployments enforce segregation of duties between code authors and approvers? | SaaS Provider | Yes. GitHub branch protection blocks self-approval; deployment pipelines require independent engineering approval prior to production release (SOC 2 CC8.1). |
| CEK-03.1 | Cryptography | Is sensitive customer data encrypted at rest using industry-standard cryptographic algorithms? | SaaS Provider (AWS KMS) | Yes. All customer databases, S3 buckets, and snapshots are encrypted at rest with AES-256 via AWS KMS with annual key rotation (SOC 2 CC6.7, p. 48). |
| CEK-05.1 | Cryptography | Are connections transmitting customer credentials and session data protected with modern TLS? | SaaS Provider | Yes. Public endpoints enforce TLS 1.2+ (TLS 1.3 preferred) with HSTS and automated certificate management; legacy TLS 1.0/1.1 ciphers are disabled. |
| DCS-01.1 | Datacenter Security | Are physical datacenters protected by multi-factor badge controls, video surveillance, and visitor escorts? | Inherited (Cloud Provider) | Yes: inherited via AWS/GCP IaaS (carve-out documented in SOC 2 Section III). Cloud datacenters hold SOC 2 Type II and ISO 27001 physical certifications. |
| DCS-09.1 | Datacenter Security | Are environmental protections (fire suppression, redundant UPS, HVAC) inspected regularly? | Inherited (Cloud Provider) | Yes: fully delegated to AWS under the Cloud Shared Responsibility Model and verified annually via AWS Artifact SOC 2 Type II inspection. |
| DSP-05.1 | Data Security & Privacy | Does a formal data retention and cryptographic erasure procedure cover customer offboarding? | SaaS Provider | Yes. Upon contract termination or written deletion request, customer tenant data is purged within 30 days and backups age out cryptographically within 35 days. |
| DSP-17.1 | Data Security & Privacy | Are strict logical isolation mechanisms enforced between different customer tenants? | SaaS Provider | Yes. Every query enforces mandatory tenant_id scoping with row-level isolation and separate KMS encryption contexts where configured (SOC 2 CC6.1). |
| GRC-02.1 | Governance & Risk | Is a formal enterprise risk assessment performed at least annually and signed off by executive leadership? | SaaS Provider | Yes. Annual threat and vendor risk assessment completed Q4 with tracked remediation milestones reviewed by CTO and Compliance Lead (SOC 2 CC3.2). |
| HRS-01.1 | HR Security | Are criminal and employment background checks completed prior to granting production access? | SaaS Provider | Yes. Mandatory background screening and signed confidentiality agreements precede corporate SSO/VPN provisioning for 100% of full-time hires. |
| IAM-02.1 | Identity & Access | Is multi-factor authentication (MFA) enforced for administrative, cloud console, and VPN access? | SaaS Provider | Yes. Phishing-resistant MFA via corporate SSO is mandatory across AWS/GCP consoles, GitHub, and production bastion hosts (SOC 2 CC6.1, p. 34). |
| IAM-09.1 | Identity & Access | Are privileged and production user access rights audited periodically and revoked promptly upon exit? | SaaS Provider | Yes. Quarterly user access reviews audit all production roles; automated HRIS de-provisioning revokes SSO/SSH access within 4 hours of termination. |
| IVS-03.1 | Infrastructure Security | Are production networks segmented logically from development, staging, and public internet traffic? | SaaS Provider | Yes. Production workloads run in dedicated cloud VPCs with private subnets, strict security groups, and zero shared credentials with staging. |
| LOG-01.1 | Logging & Monitoring | Are security-relevant authentication, admin, and data-access events logged centrally and protected from tampering? | SaaS Provider | Yes. Immutable audit logs ship to dedicated write-once SIEM storage with 365-day retention and automated anomaly alerts to on-call SecOps. |
| SEF-03.1 | Incident Management | Does your incident response plan commit to customer breach notification timelines? | SaaS Provider | Yes. Verified security incidents impacting customer data trigger notification without undue delay and within 48 hours per DPA §6.3 and IR Policy. |
| STA-04.1 | Supply Chain / TPRM | Are sub-processors vetted prior to onboarding and monitored annually for SOC 2 compliance? | SaaS Provider | Yes. Tier-1 sub-processors undergo pre-contract security review, execute DPAs with SCCs, and undergo annual SOC 2 Type II re-verification. |
| TVM-02.1 | Vulnerability Mgmt | Are automated vulnerability scans run regularly across containers, dependencies, and cloud infrastructure? | SaaS Provider | Yes. Continuous container and dependency scanning executes on every build plus weekly host scans; critical CVEs carry a 7-day remediation SLA. |
Figure 2: Completing the CAIQ v4 Shared Responsibility columns without misstating AWS or GCP ownership.
## Three Costly Mistakes When Filling the CAIQ v4 Workbook

### 1. Marking Cloud Datacenter Controls (DCS) as Unqualified "N/A"

SaaS teams hosted on AWS, GCP, or Azure routinely answer "N/A" across all 14 Datacenter Security (DCS) rows because they do not operate physical racks. Automated buyer scoring sheets penalize unexplained "N/A" entries as control gaps. Instead, select "Yes" or "Inherited via Cloud Service Provider" and explicitly reference the AWS/GCP SOC 2 Type II carve-out in Section III of your report.

### 2. Overwriting Locked Dropdown Validations & Summary Macros

Enterprise procurement modifications of the CAIQ v4 workbook often include hidden COUNTIF summary tabs and strict Data Validation lists (Yes | No | Partial | Not Applicable). Writing narrative text directly into a dropdown column, or pasting with naive AI browser tools, breaks validation rules and stalls buyer intake. Always separate the status dropdown value from the adjacent implementation explanation column.

### 3. Missing the 40% Overlap with SOC 2 & Startup Pre-Audit Docs

Roughly 35–40% of CAIQ v4 rows map directly to repeatable AICPA SOC 2 Trust Services Criteria paragraphs across IAM, CEK, LOG, and CCC. Even seed and Series A startups without a completed SOC 2 Type II report can clear enterprise CAIQ reviews accurately by grounding responses in live InfoSec policies, AWS Terraform specs, and external pen test summaries, see our startup security questionnaire guide and SaaS cloud security walkthrough.

## How to Auto-Fill All 261 CAIQ v4 Controls in Under 24 Hours

Upload the buyer's raw .xlsx CAIQ v4 spreadsheet alongside your SOC 2 Type II PDF, ISO 27001 certificate, and internal security policies into Security Review Ready. Our deterministic retrieval engine parses every sheet without stripping dropdown formulas, drafts answers anchored to exact policy page numbers, flags real missing controls explicitly instead of guessing, and outputs a clean review queue for 1-click engineering sign-off.

## Related Templates & Cloud Security Guides

CAIQ v4 In-Depth Framework Guide

v3 vs v4 structural changes, CSA STAR prep, and SOC 2 overlap strategy

68-Question Vendor Excel Template

Standardized vendor assessment workbook mapped to SOC 2 & ISO 27001

SIG Lite Spreadsheet Template

125-question Shared Assessments domain breakdown and macro safety rules

Cloud Security Questionnaire SaaS Guide

15 AWS/GCP multi-tenant Q&As and Terraform citation techniques
Free 24-Hour Evaluation
### Have a CAIQ v4 Spreadsheet to Answer?

Upload your CAIQ workbook and compliance documentation. We'll populate your answers with exact paragraph citations within 24 hours at zero cost.
Start Free CAIQ Pilot100% Verified CitationsZero Public AI TrainingNo Credit Card Required
