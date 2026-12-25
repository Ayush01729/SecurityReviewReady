---
title: "ISO 27001 Supplier Questionnaire [2027]: A.5.19-23"
url: https://securityreviewready.com/resources/iso-27001-supplier-security-questionnaire
description: "Copy 25 ISO/IEC 27001:2022 supplier security questionnaire items mapped to Annex A controls 5.19 to 5.23, SoA evidence, and cloud exit checks."
---

ISO/IEC 27001:202210 min readUpdated December 26, 2026
# ISO 27001 Supplier Security Questionnaire: 25 Copyable Questions (A.5.19 to A.5.23)

ISO/IEC 27001:2022 groups all supplier and cloud supply-chain requirements under Annex A organizational controls 5.19 through 5.23. An ISO 27001 supplier questionnaire checks whether a vendor fulfills those five controls before handling customer data, rather than relying on a standalone certificate PDF.

Auditors expect buyers to vet vendors before onboarding, embed security SLAs in contracts, track fourth-party ICT dependencies, monitor suppliers annually, and document cloud offboarding and exit plans. Copy the 5-control breakdown and 25 ready-to-use questions below to send, answer, or pass any supplier review or combined SOC 2 ISO 27001 trust questionnaire.

## Quick Reference: What Auditors Check First

- Five exact controls: ISO/IEC 27001:2022 consolidates the older 2013 A.15 section into A.5.19, A.5.20, A.5.21, A.5.22, and adds A.5.23 for cloud services.
- Proof beats yes/no answers: Pair every row with Statement of Applicability (SoA) lines, DPA clause numbers, or dated policy references.
- Cloud exit is mandatory: Under A.5.23, procurement teams reject generic “we delete data” notes that omit export formats and backup timelines.
Figure 1: Scoping ISO 27001:2022 Annex A.5.23 responsibilities across cloud infrastructure and SaaS application controls.
## ISO/IEC 27001:2022 Annex A.5.19 to A.5.23 Control Breakdown

Before copying individual spreadsheet rows, map your questionnaire to the five organizational controls in ISO/IEC 27001:2022. Note that A.5.23 is new in the 2022 revision and accounts for most follow-up questions sent to SaaS providers.

| Control | Annex A Title | Core Buyer Check | Primary Evidence |
| --- | --- | --- | --- |
| A.5.19 | Information security in supplier relationships | Run risk-based onboarding checks before granting data access.Tiering, vendor inventory, baseline controls, named owners. | Supplier Security Policy, Tiering Matrix, Vendor Register. |
| A.5.20 | Addressing information security within supplier agreements | Put enforceable security obligations and audit rights in contracts.Breach SLA, audit rights, sub-processor approval, termination. | MSA security addendum, signed DPA, SLA schedule. |
| A.5.21 | Managing information security in the ICT supply chain | Track risks in software dependencies and fourth-party providers.SBOM, signed artifacts, upstream patching, concentration risk. | Secure SDLC Policy, SBOM, sub-processor list, CI signing logs. |
| A.5.22 | Monitoring, review and change management of supplier services | Keep supplier controls current and vet material service changes.Annual reviews, SLA tracking, change notices, exception follow-up. | Vendor review log, bridge letter, change-notice SOP. |
| A.5.23 | Information security for use of cloud services | Govern cloud acquisition, configuration, residency, and exit.Shared responsibility, tenant isolation, export format, deletion SLA. | Cloud Security Policy, SoA A.5.23 row, Cloud Exit Plan. |

## 25-Question Copyable ISO 27001 Supplier Security Questionnaire

Copy this table directly into Excel, Google Sheets, or your GRC portal. Each Annex A control has five direct questions paired with the exact artifact reviewers expect. If you also assess vendors against US federal guidelines, compare these rows against our NIST vendor risk assessment questionnaire.

| ID | Annex A Control | Supplier Question | Required Proof (SoA / DPA / Policy) |
| --- | --- | --- | --- |
| SUP-01 | A.5.19 | Do you keep an inventory of suppliers that access customer data, with assigned internal owners? | Vendor Register export, Supplier Security Policy. |
| SUP-02 | A.5.19 | How do you tier suppliers by risk (data sensitivity, access level, uptime impact) before onboarding? | Vendor Tiering Matrix, SoA A.5.19 row. |
| SUP-03 | A.5.19 | What minimum security evidence must a critical supplier pass before getting production access? | Onboarding checklist, sample due-diligence packet. |
| SUP-04 | A.5.19 | Are supplier staff limited to least-privilege, time-bound access with MFA enforced? | Access Control Policy, IAM config excerpt. |
| SUP-05 | A.5.19 | Do you hold an active ISO/IEC 27001:2022 certificate, and which products and entities are in scope? | ISO 27001:2022 certificate PDF, matching SoA. |
| SUP-06 | A.5.20 | Do supplier contracts and DPAs require sub-processors to match your customer security commitments? | DPA flow-down clause, MSA security addendum. |
| SUP-07 | A.5.20 | Within how many hours must you notify customers of a confirmed data breach, and is it contractual? | DPA breach clause (24 to 72 hrs), IR Policy. |
| SUP-08 | A.5.20 | Do contracts grant a right to audit or accept independent ISO 27001 / SOC 2 Type II reports? | MSA audit-rights clause, current report summary. |
| SUP-09 | A.5.20 | Are confidentiality, data-use limits (including AI training opt-out), and IP rules signed pre-access? | Signed NDA, DPA purpose-limitation clause. |
| SUP-10 | A.5.20 | How much advance notice do customers receive before you add or replace a sub-processor? | DPA sub-processor notice and objection clause. |
| SUP-11 | A.5.21 | Do you publish a current sub-processor list with each provider's hosting region and function? | Trust Center sub-processor URL or dated PDF. |
| SUP-12 | A.5.21 | Do you generate and retain a Software Bill of Materials (SBOM) for production releases? | CycloneDX/SPDX SBOM sample, SDLC Policy. |
| SUP-13 | A.5.21 | How do you verify the integrity of third-party packages, container images, and vendor updates? | CI/CD signing/checksum config, SCA gating logs. |
| SUP-14 | A.5.21 | What is your patch SLA when a critical vulnerability (CVSS 9.0+) affects an upstream component? | Vulnerability Management Policy, patch ticket sample. |
| SUP-15 | A.5.21 | How do you check whether critical suppliers share single-region or single-vendor ICT dependencies? | Fourth-party review notes, BCP/DR risk log. |
| SUP-16 | A.5.22 | How often do you reassess critical suppliers, and who signs off on each review? | Annual review schedule, redacted sign-off log. |
| SUP-17 | A.5.22 | Do you track supplier SLA performance, incidents, and open audit exceptions centrally? | Vendor dashboard export or Risk Register extract. |
| SUP-18 | A.5.22 | How are supplier region, architecture, encryption, or sub-processor changes approved pre-rollout? | Supplier Change SOP, sample impact memo. |
| SUP-19 | A.5.22 | How do you track remediation when a supplier's ISO 27001 or SOC 2 audit flags an exception? | Corrective Action Request SOP, open ticket. |
| SUP-20 | A.5.22 | How fast do you revoke supplier API keys, SSO links, VPNs, and service accounts at offboarding? | Offboarding checklist, timestamped revocation log. |
| SUP-21 | A.5.23 | Do you document a shared responsibility matrix separating cloud provider and SaaS app controls? | Shared Responsibility Matrix, SoA A.5.23 row. |
| SUP-22 | A.5.23 | Which cloud regions store production data and backups, and can buyers lock EU or US residency? | Data Flow Diagram, hosting addendum. |
| SUP-23 | A.5.23 | How is tenant data isolated, and do you use vendor-managed KMS or customer-managed keys? | Cloud Security Policy, KMS architecture note. |
| SUP-24 | A.5.23 | What is your cloud exit plan, covering export formats, transition window, and support terms? | Cloud Exit Plan, DPA data-portability clause. |
| SUP-25 | A.5.23 | Within how many days after termination do you purge live and backup data with written proof? | Retention Policy, Destruction Certificate template. |
Figure 2: Pulling exact Statement of Applicability (SoA) and DPA clauses into supplier assessments.
## How to Pass an ISO 27001 Supplier Questionnaire Using a SOC 2 Report

Many US SaaS teams receive an ISO 27001 supplier spreadsheet before earning ISO certification. Your SOC 2 Type II report covers most operational items, especially access control, monitoring, and vendor risk under CC9.2. See our SOC 2 security questionnaire guide for exact Section III and Section IV citations.

Where buyers send a combined SOC 2 ISO 27001 trust questionnaire, SOC 2 alone leaves predictable gaps. Prepare the extra ISO artifacts below so procurement does not bounce your workbook back for a second round.

| Assessment Area | What SOC 2 Covers | Extra ISO 27001 Items Buyers Ask For |
| --- | --- | --- |
| Vendor onboarding & tiering | Covered under CC9.2 (vendor and business partner risk assessment). | Expects explicit A.5.19 control mapping inside the Statement of Applicability (SoA). |
| Contractual SLAs & audit rights | Not tested in detail inside standard Section IV narratives. | A.5.20 requests exact DPA clauses for breach notice, flow-down rules, and right to audit. |
| ICT dependencies & SBOM | Subservice carve-outs appear in Section III, rarely down to library SBOMs. | A.5.21 checks software signing, dependency scanning, and fourth-party concentration risk. |
| Ongoing reviews & change control | CC9.2 and CC8.1 cover periodic review and internal changes. | A.5.22 asks for dated supplier review logs and upstream change-impact approvals. |
| Cloud exit & data export SLA | C1.2 covers disposal; exit portability is usually out of scope. | A.5.23 explicitly asks for export formats, transition window, and backup deletion timelines. |

### SoA Equivalent

If you lack a formal SoA, attach a short control-mapping table linking ISO A.5.19 to A.5.23 to your SOC 2 CC IDs and internal policy document numbers.

### Cloud Exit SLA

State exact export formats (JSON, CSV, SQL dump), the number of post-termination retrieval days, and backup purge timing.

### Right-to-Audit Clause

Point directly to your MSA or DPA wording explaining how buyers inspect audit reports or schedule scoped follow-ups.

## Four Mistakes That Delay ISO 27001 Supplier Sign-Off

Security reviewers rarely stall a deal over minor formatting quirks. They pause approval when answers omit verifiable scope or contradict attached legal terms.

### 1. Sending an ISO Certificate Without the SoA

A certificate hides which Annex A controls were excluded. Always include the versioned Statement of Applicability date and confirm the sold SaaS product is inside the certified boundary.

### 2. Marking “Not Applicable” on Cloud Exit

Every multi-tenant SaaS vendor stores customer records in cloud infrastructure. Pair A.5.23 answers with your Cloud Exit Plan and cloud security questionnaire evidence.

### 3. Outdated Sub-Processor Lists

If your questionnaire says AWS us-east-1 only, while your DPA lists EU hosting or an unannounced LLM vendor, legal flags a mismatch under A.5.20 and A.5.21.

### 4. Unverified Free-Text Promises

Sales-written claims like “24-hour breach notice” create legal risk if your DPA guarantees 72 hours. Pull notice timelines straight from the executed DPA or IR Policy.

## Complete Supplier Spreadsheets With Source Citations

Answering 25 Annex A rows is manageable once; answering custom 200-row Excel workbooks that mix ISO 27001, SOC 2, and VSA questionnaire tabs drains engineering hours. Security Review Ready indexes your SoA, ISO 27001 certificate, SOC 2 report, DPA, and policies, then writes row-level answers with exact document names and page citations while keeping spreadsheet formulas intact.

You can test it with a $0 free 24-hour pilot on 1 real customer questionnaire (up to 300 rows). Paid plans start at $100/month for small teams and are customizable based on team size, with zero annual lock-in. Want to inspect citation output before uploading? Watch the interactive product demo or review our third-party risk assessment guide.

## Frequently Asked Questions

### Which ISO/IEC 27001:2022 controls apply to supplier security questionnaires?

Supplier and cloud supply-chain checks sit under Annex A controls 5.19 through 5.23: supplier relationships (A.5.19), contract agreements (A.5.20), ICT supply chain (A.5.21), monitoring and change management (A.5.22), and cloud services including exit planning (A.5.23).

### Do we need an ISO 27001 certificate to pass a buyer's ISO 27001 supplier questionnaire?

Not always. Many buyers accept a current SOC 2 Type II report paired with supporting policies, a signed DPA, and a documented cloud exit plan. Regulated European or public-sector buyers may still require accredited ISO/IEC 27001:2022 certification.

### Why do buyers ask for our Statement of Applicability (SoA)?

The certificate shows only scope and dates. The SoA lists which of the 93 Annex A controls are included or excluded, with justification and status, so buyers can confirm supplier and cloud controls apply to the product they buy.

### What is a combined SOC 2 ISO 27001 trust questionnaire?

It merges AICPA Trust Services Criteria questions and ISO/IEC 27001:2022 Annex A items into one workbook. Buyers use it when accepting either report while still asking for ISO-specific artifacts like the SoA and cloud exit SLAs.

## Related Security Questionnaire Guides

SOC 2 Security Questionnaire

Map CC1 to CC9 controls, copy sample answers, and cite report Sections I through IV.

NIST Vendor Risk Assessment Questionnaire

Align supplier questionnaires to NIST SP 800-161 and CSF supply-chain tiers.

Vendor Security Alliance (VSA) Questionnaire

Answer VSA-Core and VSA-Full rows fast with mapped policy and audit citations.

Third-Party Risk Assessment Questionnaire

Full TPRM scoping framework across Tier 1 to Tier 3 vendors and regulatory drivers.

Cloud Security Questionnaire SaaS Guide

Document shared responsibility, tenant isolation, and cloud infrastructure proof.

See Security Review Ready Demo

Watch a real customer spreadsheet auto-filled with verified policy and SoA citations.
Free 24-Hour Pilot (Up to 300 Rows)
### Map Your SoA and Policies to Any Supplier Spreadsheet

Send one real customer questionnaire with your ISO 27001 SoA, SOC 2 report, or DPA. Security Review Ready returns verified answers and page citations within 24 hours at $0.
Start Free 24-Hour Pilot100% Verified CitationsZero Public AI TrainingNo Credit Card Required
