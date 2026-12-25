---
title: "What is CAIQ v4? Complete Guide & Controls [2027]"
url: https://securityreviewready.com/resources/caiq-v4-guide
description: "Complete CAIQ v4 guide covering all 261 CCM 4.0 controls across 17 domains, v3 vs v4 changes, sample answers, and automated citation workflows."
---

Framework Guides12 min readUpdated December 26, 2026By Security Review Ready Team
# What is CAIQ v4? Complete Guide & Controls [2027]

CAIQ v4 (Consensus Assessments Initiative Questionnaire v4) is the Cloud Security Alliance's standardized 261-question vendor assessment mapped to the Cloud Controls Matrix (CCM v4.0) across 17 cloud security domains. Enterprise buyers require it to evaluate how SaaS and cloud vendors share security responsibilities.

Unlike CAIQ v3's 310-question legacy structure, CAIQ v4 consolidates overlapping inquiries and adds deeper coverage of DevSecOps, cryptography key management, and supply chain transparency. Completing all 261 controls manually takes 15–30 engineering hours; mapping your SOC 2 Type II report and AWS/GCP controls automatically reduces drafting to minutes with page-level citations.
Figure 1: Mapping CAIQ v4 Shared Responsibility columns accurately between AWS/GCP infrastructure and your SaaS application layer.
## CAIQ v3 vs CAIQ v4: What Changed in CCM v4.0

Procurement teams have migrated away from legacy CAIQ v3.x spreadsheets in favor of the Cloud Security Alliance (CSA) CCM v4.0 workbook. If your team still maintains an older v3.0.1 or v3.1 response bank, row IDs and responsibility columns will not align 1:1 with current buyer workbooks.

| Dimension | CAIQ v3 (Legacy) | CAIQ v4 (Current Standard) |
| --- | --- | --- |
| Underlying Control Matrix | CCM v3.0.1 | CCM v4.0 |
| Question Count | 310 legacy questions (consolidated across v3.x revisions) | 261 streamlined, non-overlapping questions |
| Security Domains | 16 domains (bundled encryption, IAM, and endpoint controls) | 17 dedicated domains (separates CEK, IAM, CCC, and adds UEM) |
| Shared Responsibility Columns | Free-text ownership notes with ambiguous IaaS/PaaS/SaaS boundaries | Explicit Shared Security Responsibility Model (SSRM) columns for CSP vs. CSC ownership |
| DevSecOps & Supply Chain | Minimal CI/CD pipeline and subprocessor change-control coverage | Dedicated coverage across CCC, AIS, CEK, and STA supply chain controls |
| Crosswalk & Regulatory Mappings | ISO/IEC 27001:2013 and older AICPA SOC 2 criteria | ISO/IEC 27001:2022, SOC 2 Trust Services Criteria, NIST SP 800-53 Rev 5, and GDPR |

## Practitioner Field Notes: Avoiding Common CAIQ v4 Rejections

Enterprise Third-Party Risk Management (TPRM) analysts reject more CAIQ workbooks for sloppy scope boundaries than for missing security tooling. Three operational patterns separate an accepted CAIQ v4 submission from a multi-week follow-up loop:

### 1. The Shared Responsibility Trap in DCS Datacenter Controls

The fastest way to trigger a TPRM escalation is writing an unqualified "N/A" across all nine DCS (Datacenter Security) rows because your SaaS runs on AWS, Google Cloud, or Azure. Enterprise auditors read unqualified "N/A" as an unverified blind spot.

Instead, mark the Cloud Service Provider (CSP) responsibility column accordingly, select Yes (Inherited / CSP-Managed) where your workbook supports it, and cite your subservice carve-out explicitly: reference your hosting provider's SOC 2 Type II report retrieved via AWS Artifact, Google Cloud Compliance Reports Manager, or Azure Service Trust Portal, along with your annual vendor review date under STA-01.

### 2. Exploiting the 35–40% Overlap with SOC 2 CC Criteria

You do not need to author 261 distinct narrative explanations from scratch. Roughly 35% to 40% of CAIQ v4 controls map directly to Common Criteria (CC) controls already audited in your SOC 2 security questionnaire evidence base.

In practice, a single well-evidenced SOC 2 section frequently resolves 12 to 15 CAIQ rows at once. For example, CC6.1 and CC6.2 (logical access, SSO/MFA, provisioning, and quarterly access reviews) populate IAM-01 through IAM-14; CC6.6 and CC6.7 anchor CEK encryption answers; and CC8.1 covers CCC change-management approvals and CI/CD separation of duties.

### 3. Submitting to the CSA STAR Registry vs. Custom Buyer CAIQs

Publishing a canonical CAIQ v4 self-assessment to the public CSA STAR Level 1 Registry lets security-conscious prospects download your baseline posture before procurement even opens. However, Fortune 500 buyers routinely send customized Excel workbooks derived from CAIQ v4 with extra compliance columns, proprietary risk-rating dropdowns, or supplemental vendor-specific tabs.

Keep your canonical answers decoupled from spreadsheet layout so you can populate both the official registry submission and modified buyer workbooks without corrupting formulas or data-validation lists. You can inspect the exact column structure in our CAIQ v4 Excel template breakdown.

## Automated CAIQ: Mapping SOC 2 & Cloud Evidence to 261 Rows

Manually completing all 261 rows in a CSA CAIQ v4 workbook breaks down when every implementation column requires a specific policy reference, AWS/GCP control boundary, and audit citation rather than a bare "Yes" or "No."
1. Evidence IngestionSOC 2 Type II reports, ISO 27001 ISMS policies, DPAs, and cloud architecture notes are indexed with page-level provenance.2. CCM 4.0 CrosswalkEach of the 261 controls is matched to verified audit paragraphs and tagged with CSP vs. SaaS shared responsibility boundaries.3. Structure-Safe ExportAnswers write back into the buyer's exact Excel workbook, preserving dropdown validations, formulas, and custom columns.Figure 2: Populating CAIQ v4 implementation explanations directly from indexed SOC 2 Type II and AWS architecture evidence.
## Real-World Sample Answers for Core CAIQ v4 Controls

Enterprise procurement teams look for affirmative confirmation paired with concrete control owners, technical mechanisms, and audit criteria. Here are audit-tested implementation responses across six high-scrutiny domains:
IAM-01
### Are policies and procedures established and maintained to govern identity and access management?
Recommended Answer Template:Yes. Our formal Identity and Access Management (IAM) Policy establishes role-based access control (RBAC), mandatory multi-factor authentication (MFA) via FIDO2/WebAuthn, and quarterly access reviews. Documented in Information Security Policy Section 3.1 and audited under SOC 2 CC6.1.CEK-01
### Is sensitive customer data encrypted at rest and in transit using industry-accepted cryptographic algorithms?
Recommended Answer Template:Yes. Data at rest is encrypted using AES-256 via AWS KMS with annual key rotation. Data in transit enforces TLS 1.3 (with TLS 1.2 minimum fallback) with modern cipher suites. Audited under SOC 2 CC6.6.TVM-01
### Are automated vulnerability scans conducted regularly on all network and application components?
Recommended Answer Template:Yes. Automated container vulnerability and dependency scanning runs continuously on every commit in our CI/CD pipeline. External network penetration testing is executed annually by an accredited third-party assessment firm.SEF-01
### Do you maintain a documented incident response plan that includes defined customer breach notification timelines?
Recommended Answer Template:Yes. We maintain a documented Incident Response Plan tested via annual tabletop simulations. Affected customers are notified in writing within 48 hours of a confirmed breach involving customer confidential data per our Data Processing Addendum (DPA).BCR-01
### Are business continuity and disaster recovery plans tested at least annually with documented RTO and RPO targets?
Recommended Answer Template:Yes. Our BC/DR architecture targets an RTO of under 4 hours and an RPO of under 1 hour for primary production data stores. Automated database restoration testing is conducted quarterly in an isolated staging environment.STA-01
### Do you assess the security risks of third-party vendors and critical subprocessors before sharing customer data?
Recommended Answer Template:Yes. All prospective subprocessors undergo mandatory due diligence, including verification of annual SOC 2 Type II or ISO 27001 reports. We maintain a public subprocessor directory and provide 30-day advance notice of any vendor additions.
## The 17 Cloud Controls Matrix (CCM 4.0) Domains

CAIQ v4 groups its 261 questions into 17 technical and governance domains. Below is the complete domain breakdown:
A&A
### Audit & Assurance

Independent audit frequency, audit trail retention, and risk assessment schedules.
AIS
### Application & Interface Security

Application security standards, secure coding practices, API authentication, and web vulnerability testing.
BCR
### Business Continuity & Resilience

Disaster recovery, data replication, and high-availability architecture across cloud regions.
CCC
### Change Control & Configuration

Code promotion pipelines, emergency change approval, and infrastructure-as-code linting.
CEK
### Cryptography & Key Management

Cryptographic algorithms, key generation, key rotation schedules, and hardware security modules (HSMs).
DCS
### Datacenter Security

Physical perimeter security, biometric access, and environmental controls for hosting facilities.
DSP
### Data Security & Privacy

Data classification, sensitive data discovery, secure data disposal, and privacy regulation compliance.
GRC
### Governance, Risk & Compliance

Security policy management, executive reporting, and formal third-party regulatory alignment.
HRS
### Human Resources Security

Employee background verification, mandatory security awareness training, and termination offboarding.
IAM
### Identity & Access Management

Multi-Factor Authentication (MFA), role-based privilege enforcement, and credential hygiene.
IVS
### Infrastructure & Virtualization

Hypervisor isolation, cloud container hardening, and software-defined network segmentation.
IPY
### Interoperability & Portability

Data portability standards, API documentation, and customer exit strategies.
MOS
### Mobile Security

Mobile device management (MDM) policies and enterprise application sandbox isolation.
SEF
### Security Incident Management

Incident triage, forensic readiness, and client breach notification timeframes.
STA
### Supply Chain & Third-Party Risk

Vendor risk assessment, cloud hosting SLAs, and sub-processor evaluation policies.
TVM
### Threat & Vulnerability Management

Penetration testing, continuous vulnerability discovery, and patch turnaround SLAs.
UEM
### Universal Endpoint Management

Workstation disk encryption, endpoint detection and response (EDR), and local administrative privilege bans.

## Checklist Before Returning a Completed CAIQ v4 Workbook

- Declare Shared Responsibility Explicitly: For physical datacenter (DCS) and hypervisor (IVS) controls, document your AWS/GCP/Azure inheritance and cite the CSP's current SOC 2 report instead of leaving bare "N/A" cells.
- Attach Audit Criteria Citations: Enterprise reviewers reject unsubstantiated "Yes" responses. Cite the exact SOC 2 Trust Services Criteria (e.g. CC6.1, CC6.6, CC8.1) or ISO 27001 Annex A control supporting the answer.
- Keep Registry and Custom Workbooks Synced: Maintain one verified answer library that feeds both your public CSA STAR Level 1 submission and buyer-modified spreadsheets.
Explore the CAIQ v4 Excel TemplateSOC 2 to Security Questionnaire Mapping
## Frequently Asked Questions

### What is the Cloud Security Alliance CAIQ v4?

The Consensus Assessments Initiative Questionnaire v4 (CAIQ v4) is an industry-standard vendor assessment created by the Cloud Security Alliance (CSA). It provides a standardized set of 261 questions mapped directly to the Cloud Controls Matrix (CCM v4.0) to evaluate security posture across cloud service providers and SaaS platforms.

### Can CAIQ v4 questionnaire responses be automated?

Yes. Automated CAIQ solutions ingest your SOC 2 Type II report, ISO 27001 policies, and cloud architectural specs. Semantic retrieval maps each of the 261 CAIQ v4 controls to verified paragraphs in your documentation, completing the full workbook in minutes while preserving workbook formulas and formatting.

### How many questions are in CAIQ v4?

CAIQ v4 contains 261 objective questions spanning 17 architectural domains, consolidating overlapping inquiries from CAIQ v3's 310-question legacy structure while expanding coverage of DevSecOps, cryptography key management, and supply chain transparency.

### How does CAIQ relate to the CSA STAR Registry?

Submitting a completed CAIQ v4 workbook is the primary requirement for achieving CSA STAR Level 1 (Self-Assessment) status, demonstrating transparent compliance to prospective cloud buyers on the public CSA registry.

### How long does it take to fill out a CAIQ v4 spreadsheet manually vs automated?

Manually answering all 261 controls with shared responsibility boundaries and evidence references typically takes 15 to 30 engineering hours. Automated mapping from your SOC 2 Type II report and cloud architecture reduces drafting to minutes with page-level citations ready for human review.
Free CAIQ v4 Evaluation
### Need to Fill a CAIQ v4 Workbook Fast?

Drop your CAIQ spreadsheet into Security Review Ready. Our engine maps your SOC 2 audit report to all 261 controls with exact paragraph citations in minutes.
Auto-Fill My CAIQ v4 Free100% Verified CitationsZero Public AI TrainingNo Credit Card Required
