---
title: "SIG Lite Spreadsheet Template: 125 Questions [2027]"
url: https://securityreviewready.com/resources/templates/sig-lite-questionnaire-spreadsheet
description: "Explore the 125-question SIG Lite questionnaire spreadsheet across 18 Shared Assessments domains, plus how to automate answers without breaking macros."
---

Shared Assessments Standard10 min readUpdated December 26, 2026
# SIG Lite Questionnaire Spreadsheet: Overview & Automation Guide

The Standardized Information Gathering (SIG) Lite spreadsheet is the default assessment standard for enterprise financial institutions, healthcare providers, and Fortune 500 procurement teams.
BySecurity Review Ready Team
## SIG Lite Spreadsheet Structure (125 Core Controls)

Unlike the massive 800+ question SIG Full, SIG Lite distills vendor assessment into ~125 high-priority questions across 18 critical risk domains: Enterprise Risk Management, Security Policy, Organizational Security, Asset Management, HR Security, Physical Security, Communications, Access Control, and Incident Management.
~125 ControlsFocused on high-impact risks18 Risk DomainsShared Assessments standardMulti-Tab FormatMacros and scoring formulasFigure 1: Preserving SIG Lite multi-tab formula sheets, conditional rules, and Yes/No dropdowns during automation.
## Inside the SIG Lite Excel Workbook Architecture

When an enterprise Third-Party Risk Management (TPRM) analyst emails a SIG Lite spreadsheet, it rarely arrives as a flat CSV. Shared Assessments distributes SIG Lite as a structured Microsoft Excel workbook (.xlsx or macro-enabled .xlsm) engineered to feed directly into automated vendor risk scoring platforms such as Archer, ProcessUnity, OneTrust, and Whistic.

A standard SIG Lite workbook includes four structural layers: an Instructions & Vendor Profile cover tab, a formula-driven Summary / Risk Scorecard tab that aggregates completion percentages and domain scores, one or more Control Questionnaire tabs containing the ~125 baseline questions, and hidden lookup sheets (such as _Validation or Lists) that enforce strict dropdown values. If your team has not yet confirmed whether the buyer actually requires SIG Core or SIG Lite, review our SIG vs SIG Lite comparison guide before committing engineering hours.

### Standard SIG Lite Column Layout

- Question ID: Domain-prefixed identifier (e.g. A.1, H.3) mapped to Shared Assessments taxonomy.
- Control Question: Locked prompt text describing the required control or policy.
- Response Dropdown: Validated enum (Yes, No, N/A, or Partial).
- Additional Information: Free-text cell for implementation details and SOC 2 / ISO citations.

### How SIG Lite Compares to Cloud Alternatives

SIG Lite is framework-agnostic and heavily favored by banks, healthcare networks, and Fortune 500 procurement teams. By contrast, cloud-native SaaS buyers often issue the CAIQ v4 Excel template maintained by the Cloud Security Alliance.

For a broader look at how buyers score vendor questionnaires across both standards, see our third-party risk assessment questionnaire guide.

## Complete 18-Domain SIG Lite Breakdown

Every SIG Lite spreadsheet maps its ~125 core questions across 18 standardized Shared Assessments risk domains. Preparing a clean evidence packet mapped to these 18 domains before opening the workbook cuts manual completion time from 14+ hours down to a single review cycle. Note that newer Shared Assessments releases also append supplemental AI governance or EU DORA rows depending on the buyer's template year.

| Domain Code & Name | Focus Area | Typical Evidence Source |
| --- | --- | --- |
| A. Enterprise Risk Management | Formal risk management governance, annual risk assessments, risk register tracking, cyber insurance coverage, and third-party risk program ownership. | Enterprise Risk Management Policy, Annual Risk Assessment Summary, Risk Register Export, Certificate of Insurance (COI). |
| B. Security Policy | Documented information security policies, annual executive sign-off, policy exception tracking, and mandatory workforce policy acknowledgment. | Information Security Policy Suite, Policy Review & Approval Log, Policy Exception Register, HR/LMS Attestation Metrics. |
| C. Organizational Security | Named security leadership (CISO/VP Security), segregation of duties, security committee cadence, and supplier/subprocessor oversight. | Security Organization Chart, RACI Matrix, Vendor Risk Management (VRM) Procedure, Public Subprocessor List. |
| D. Asset Management | Hardware and software inventory tracking, data classification tiers, acceptable use standards, and cryptographic media sanitization on disposal. | CMDB / MDM Asset Inventory, Data Classification Policy, Acceptable Use Policy, NIST SP 800-88 Disposal Certificates. |
| E. Human Resources Security | Pre-employment background verification, signed confidentiality/NDAs, annual security awareness training, and timely access revocation upon termination. | Background Check Standard, Employee Onboarding & Offboarding Checklist, Security Awareness Completion Report. |
| F. Physical & Environmental Security | Badge/biometric facility access, visitor escort logs, CCTV retention, environmental protections, and hyperscaler data center controls. | Physical Security Policy, Office Badge Audit Logs, AWS/GCP/Azure SOC 2 Type II Attestation & Shared Responsibility Matrix. |
| G. Operations Management | Peer-reviewed change management, automated vulnerability scanning, CVE remediation SLAs, centralized logging, and capacity monitoring. | Change Management SOP, Vulnerability Management Policy & SLA Matrix, Centralized SIEM Logging Architecture. |
| H. Access Control | Role-based access control (RBAC), phishing-resistant MFA, SSO enforcement, privileged access management (PAM), and quarterly user access reviews. | Access Control Policy, IdP/SSO MFA Configuration Export, Quarterly Access Review Sign-Offs, Offboarding SLA Logs. |
| I. Application Security | Secure SDLC gates, SAST/DAST/SCA scanning in CI/CD, mandatory code review before merge, API authentication, and annual third-party penetration tests. | Secure SDLC Policy, CI/CD Pipeline Scan Summary, Annual Penetration Test Executive Letter & Remediation Tracker. |
| J. Incident Management | Documented incident response plan (IRP), severity classification, contractual breach notification timelines (24–72 hours), and annual tabletop drills. | Incident Response Plan, Tabletop Exercise After-Action Report, Customer Breach Notification SLA Clauses. |
| K. Business Resiliency | Business continuity (BCP) and disaster recovery (DRP) plans, defined RTO/RPO objectives, encrypted off-site backups, and annual failover validation. | BCP/DR Plan, Annual DR Failover Test Report, Backup Replication & Immutability Configuration. |
| L. Compliance Management | Alignment with SOC 2, ISO 27001, GDPR, HIPAA, or PCI DSS, independent external audits, internal audit cadence, and corrective action tracking. | SOC 2 Type II Report, ISO/IEC 27001 Certificate, Regulatory Mapping Matrix, Audit Remediation Log. |
| M. Endpoint Security | EDR/XDR deployment on corporate workstations, full-disk encryption (FileVault/BitLocker), MDM posture enforcement, and host-based firewalls. | MDM Compliance Dashboard Export, EDR Coverage Telemetry, Endpoint Hardening Standard. |
| N. Network Security | VPC/subnet segmentation, TLS 1.2+/1.3 encryption in transit, WAF and DDoS protection, intrusion detection, and semi-annual firewall rule reviews. | Production Network Architecture Diagram, Firewall Rule Review Log, TLS Cipher Audit Report. |
| O. Privacy Management | Data subject access request (DSAR) handling, Data Processing Addenda (DPAs), data minimization, retention schedules, and cross-border transfer safeguards. | Privacy Policy, Standard DPA & SCCs, Record of Processing Activities (RoPA), Data Retention Schedule. |
| P. Threat Management | Threat intelligence monitoring, architecture threat modeling during feature design, zero-day advisory triage, and proactive security alerting. | Threat Modeling Template, Threat Intelligence & CVE Triage Workflow, Security Operations Runbook. |
| Q. Server Security | CIS benchmark server hardening, immutable container/VM baselines, automated OS patching, SSH/service-account restriction, and drift detection. | Server Hardening Baseline (CIS Level 1/2), Patch Compliance Metrics, Infrastructure-as-Code (IaC) Scanning Policy. |
| R. Cloud Hosting & Nth-Party Operations | Multi-tenant logical isolation, KMS/HSM key management, cloud IAM least privilege, AI data-handling controls, and fourth-party subprocessor reviews. | Tenant Isolation Architecture Doc, Key Management Policy, Annual Subprocessor Security Review Log. |
Figure 2: When enterprise procurement issues the 125-question SIG Lite workbook.
## Sample Pre-Filled SIG Lite Workbook Rows

Enterprise TPRM analysts reject spreadsheets filled with bare Yes checkboxes or vague marketing language. High-trust responses keep the dropdown cell strictly compliant with Excel validation rules while citing exact document names, control IDs, and measurable SLAs in the narrative column:

| Question ID & Domain | SIG Lite Control Prompt | Dropdown Value | Citation-Grounded Vendor Response |
| --- | --- | --- | --- |
| A.1: Enterprise Risk | Does your organization maintain a formal, documented information security and risk management program reviewed at least annually? | Yes | Yes. Our Information Security & Risk Management Program is reviewed annually by executive leadership and audited under SOC 2 Type II (CC3.1–CC3.4). Risk registers are updated quarterly with named control owners and remediation due dates. |
| H.3: Access Control | Is multi-factor authentication (MFA) enforced for all administrative, production cloud, and remote VPN/SSO access? | Yes | Yes. Hardware-backed or phishing-resistant MFA via our enterprise IdP is mandatory for 100% of workforce SSO accounts, cloud console sessions, and production bastion/SSH access. Verified in SOC 2 Type II Section IV (CC6.1). |
| I.4: Application Security | Are external penetration tests performed at least annually by an independent, qualified third party? | Yes | Yes. An independent CREST/OSCP-certified firm conducts black-box and gray-box application and API penetration testing every 12 months. High/Critical findings are remediated within 15–30 days; the executive summary letter is available under NDA. |
| J.2: Incident Management | Does your Incident Response Plan define customer breach notification timelines in accordance with contractual and regulatory obligations? | Yes | Yes. Under Incident Response Plan Section 4.2, confirmed security incidents impacting customer data trigger notification without undue delay and within 24–48 hours (supporting GDPR 72-hour and DORA reporting windows). |
| K.1: Business Resiliency | Are Business Continuity and Disaster Recovery plans tested at least annually, with documented RTO and RPO targets? | Yes | Yes. Production databases replicate across availability zones with encrypted daily snapshots. Defined recovery objectives are RTO <= 4 hours and RPO <= 1 hour, validated through annual full failover exercises documented in our DR Test Report. |
| R.3: Cloud & Nth-Party | Is customer data logically segregated across tenants and encrypted at rest using industry-standard algorithms? | Yes | Yes. Each tenant is logically isolated via strict tenant-ID scoping and row-level authorization checks enforced at the API and database layers. All data at rest is encrypted using AES-256 managed via cloud KMS with annual key rotation. |

## Macro & Formula Preservation Rules for SIG Lite Workbooks

Enterprise procurement teams use macro-enabled SIG spreadsheets that automatically compute compliance scores across weighted tabs. Generic AI browser extensions, manual copy-and-paste workflows, or CSV re-exports frequently break nested Excel formulas and hidden validation tables, forcing vendors to redo and resubmit the entire assessment.

Follow these four engineering rules whenever editing or automating a Shared Assessments SIG Lite workbook:

| Preservation Rule | Why Generic Copy-Paste / AI Breaks | Safe Engineering Practice |
| --- | --- | --- |
| 1. Lock Dropdown Enum Cells Strictly to Allowed Strings | Typing 'Yes: see SOC 2 page 14' directly into the Answer cell violates Excel <dataValidations> rules and breaks automated VRM ingestion (Archer, OneTrust, ProcessUnity, Whistic). | Write only the exact list value ('Yes', 'No', 'N/A', or 'Partial') in the response column and place all policy prose and citations into the adjacent Comments / Additional Information column. |
| 2. Never Insert, Delete, or Reorder Rows in Control Tabs | Deleting 'not applicable' rows or splitting multi-part questions shifts cell coordinates referenced by the Summary tab's COUNTIF, SUMPRODUCT, and INDIRECT scoring formulas, producing #REF! errors. | Keep every row index fixed. Mark non-applicable controls as 'N/A' with a brief architectural justification in the narrative column. |
| 3. Avoid CSV Exports and Naive pandas.to_excel() Rewrites | Converting a SIG Lite .xlsx or .xlsm workbook to CSV, or rewriting sheets with standard dataframe exporters, strips vbaProject.bin macros, hidden _Validation sheets, definedNames, and conditional formatting. | Apply XML-preserving cell updates directly to the original workbook package so every macro, named range, and conditional speed up trigger survives intact. |
| 4. Verify Summary Scorecard Rollups Before Sending to Procurement | Hidden conditional follow-up rows often speed up only after parent cells evaluate to 'Yes'. Submitting without checking the Summary tab leaves unanswered child rows and lowers automated compliance percentages. | Inspect the Summary / Dashboard tab after population to confirm 100% completion across all 18 domains and zero #VALUE!, #NAME?, or #REF! formula errors. |

### Native Multi-Tab Cell Injection Without Formula Corruption

Security Review Ready features native multi-tab cell injection that parses the exact Shared Assessments workbook structure, locks every formula cell and hidden validation tab, and writes citation-grounded responses directly into target answer and comment cells. Every generated answer traces back to specific clauses in your uploaded SOC 2 Type II report, ISO 27001 policies, and architecture diagrams, preserving every macro, dropdown, and scoring script completely intact.
SIG vs SIG Lite comparison CAIQ v4 Excel template TPRM questionnaire guide See how formula-safe automation works
## Frequently Asked Questions

### How many questions are in the SIG Lite questionnaire spreadsheet?

The Shared Assessments SIG Lite workbook contains approximately 125 to 150 core baseline questions organized across 18 risk domains, compared with 850+ detailed controls in SIG Core (Full). Exact row count varies slightly by release year and whether the buyer appends AI or DORA addenda.

### Why do SIG Lite Excel scoring tabs show #REF! or #VALUE! after editing?

Shared Assessments workbooks rely on cross-sheet COUNTIF and SUMPRODUCT formulas, named ranges, and hidden _Validation tabs. Deleting rows, pasting multi-line text over validation dropdowns, or re-saving through CSV or generic spreadsheet converters strips XML validation rules and corrupts the automated Summary scorecard.

### Should we submit SIG Lite or CSA CAIQ v4 for a SaaS vendor review?

Submit the framework requested by the buyer's TPRM team. Financial institutions, insurers, and healthcare enterprises typically standardize on SIG Lite, while cloud-native SaaS buyers often accept CSA CAIQ v4. If a buyer sends SIG Core for a low-risk Tier-2 SaaS tool, you can often negotiate down to SIG Lite paired with a current SOC 2 Type II report.

### How should evidence citations be formatted inside a SIG Lite workbook?

Keep the primary response column strictly restricted to the exact dropdown enum value (such as Yes, No, or N/A) and place your explanatory narrative, SOC 2 Type II Trust Services Criteria references, and policy section citations inside the adjacent Additional Information or Comments column.
Free 24-Hour Evaluation
### Received a SIG Lite Spreadsheet from an Enterprise Buyer?

Upload your workbook and compliance policies. We will return completed, citation-grounded answers in under 24 hours at zero cost.
Start Free SIG Lite Pilot100% Verified CitationsZero Public AI TrainingNo Credit Card Required
