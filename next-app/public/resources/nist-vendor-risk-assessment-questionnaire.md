---
title: "NIST Vendor Risk Assessment Questionnaire [2027]"
url: https://securityreviewready.com/resources/nist-vendor-risk-assessment-questionnaire
description: "Copy 25 NIST CSF 2.0 and SP 800-161 vendor risk assessment questions with control IDs (GV.SC, PR.AA, PR.DS), evidence mappings, and answers."
---

NIST CSF 2.0 + SP 800-161 · Dec 26, 20269 min read
# NIST Vendor Risk Assessment Questionnaire (CSF 2.0 & SP 800-161)

A NIST vendor risk assessment questionnaire measures supplier risk using NIST CSF 2.0 outcomes and SP 800-161 Rev 1 (C-SCRM) practices. CSF 2.0 moved vendor oversight into the new Govern function (GV.SC), making supplier tiering, executive ownership, and lifecycle monitoring explicit review requirements.

Paired with SP 800-161, buyers go beyond IAM and encryption to test fourth-party subcontractors, contractual flow-downs (GV.SC-05 / SA-9), SBOMs (SR-4), and vendor offboarding (GV.SC-10), alongside Identify, Protect, Detect, and Respond controls. Copy the 25 questions below straight into Excel or your review portal.
Figure 1: Applying NIST CSF 2.0 Govern (GV.SC) and SP 800-161 depth proportionally by supplier risk tier.
Sections
GV.SC Govern (Q1 to Q10)ID Identify (Q11 to Q14)PR Protect & SBOM (Q15 to Q21)DE/RS Detect & Respond (Q22 to Q25)800-53 vs CSF 2.0 vs SOC 2Buyer TipsFAQ
## 25-Question NIST Vendor Risk Table

Select any table to paste into Excel or Sheets. Every row pairs a control ID with the artifact that clears review on the first pass.
Blank Template
### 1. Govern: Supply Chain Risk Management (GV.SC, GV.PO, GV.RR)

Tests program ownership, fourth-party tracking, contracts, and ongoing oversight.

| Control ID | Assessment Question | Expected Evidence Artifact | What Passes Review |
| --- | --- | --- | --- |
| Q1GV.SC-01 | Do you maintain a C-SCRM or vendor risk policy approved within the last 12 months? | C-SCRM / Vendor Risk Policy PDF with version history. | Covers onboarding, monitoring, and offboarding; dated within 12 months with named approver. |
| Q2GV.SC-02 | How are security duties split between your team, our org, and your cloud providers? | Shared Responsibility Matrix or SOC 2 CUEC list. | Clear owner per layer: IAM, patching, backups, logging, and incident escalation. |
| Q3GV.SC-04 | Do you track all sub-processors ranked by criticality and customer data access? | Live sub-processor list with service, region, and tier. | Includes cloud, CDN, auth, and AI/LLM APIs plus a 30-day change notice SLA. |
| Q4GV.SC-06 | What due diligence runs before onboarding a critical supplier or third-party SDK? | Redacted vendor intake record and tiering rubric. | Pre-production gates covering inherent risk score, SOC 2 review, DPA, and sign-off. |
| Q5GV.SC-06 (SP 800-161 SA-9) | Do fourth-party contracts flow down security, breach notice, and deletion terms (GV.SC-05/10)? | Redacted sub-processor DPA clause excerpt. | Binding equal-or-stricter clauses, breach SLAs, and post-exit data deletion timelines. |
| Q6GV.SC-07 | How often do you reassess critical suppliers and track open risk exceptions? | Annual review log and exception tracker (redacted). | Annual Tier 1 reviews plus event triggers; every exception has an expiry date. |
| Q7GV.SC-08 | Are key suppliers included in incident planning, breach SLAs, and recovery tests? | Incident Response Plan vendor section and SLA table. | Named emergency contacts, 24 to 72 hour notice SLA, and annual joint drill notes. |
| Q8GV.SC-09 | Which supply chain metrics do you track across the product lifecycle? | Quarterly KPI slide or compliance dashboard export. | Tracks overdue vendor reviews, dependency patch age, or unsigned build counts. |
| Q9GV.PO-02 | How often are security policies reviewed, updated, and acknowledged by staff? | Policy change log and LMS completion report. | Annual plus change-triggered updates; 95%+ employee sign-off within 30 days. |
| Q10GV.RR-01 | Which executive owns supply chain security and reports material risks to leadership? | Org chart excerpt and governance review cadence. | Named CISO or VP Security independent of shipping deadlines; quarterly briefings. |

### 2. Identify: Asset & Risk Management (ID.AM, ID.RA)

Confirms accurate production inventory and timely flaw detection.

| Control ID | Assessment Question | Expected Evidence Artifact | What Passes Review |
| --- | --- | --- | --- |
| Q11ID.AM-01 | How do you inventory laptops, servers, and cloud compute resources? | MDM (Jamf/Kandji/Intune) and CSPM asset export. | Daily automated sync tracking owner, OS patch level, disk encryption, and env tag. |
| Q12ID.AM-02 | Do you inventory all production software, containers, SaaS tools, and external APIs? | Data-flow diagram and production service catalog. | Maps every service touching customer data with clear production boundaries. |
| Q13ID.RA-01 | What automated vulnerability scans run, and what are remediation SLAs? | Vulnerability Policy SLA table and 30-day scan summary. | Continuous or weekly scans; SLAs like Critical 7d, High 30d, Medium 90d. |
| Q14ID.RA-01 (SP 800-161 RA-5) | How often do external pentests run, and how do you triage dependency zero-days? | Annual pentest summary letter and CVE runbook. | Yearly third-party pentest with retest proof plus KEV emergency patch workflow. |

### 3. Protect: IAM, Encryption & Software Integrity (PR.AA, PR.DS, SBOM)

Checks access enforcement, cryptography, build integrity, and SBOM delivery.

| Control ID | Assessment Question | Expected Evidence Artifact | What Passes Review |
| --- | --- | --- | --- |
| Q15PR.AA-01 | How are workforce and service identities provisioned and revoked on exit? | Offboarding Policy and SOC 2 CC6.2/CC6.3 sample. | HRIS/IdP-driven revocation within 24h standard and immediate for involuntary exits. |
| Q16PR.AA-03 | Is MFA enforced internally, and does the product support SAML 2.0 or OIDC SSO? | IdP MFA screenshot (Okta/Entra) and SSO docs. | FIDO2/phishing-resistant MFA enforced, no shared admins, quarterly access reviews. |
| Q17PR.DS-01 | How is customer data encrypted at rest, and how are KMS keys rotated? | Encryption Standard and KMS rotation config. | AES-256 (or FIPS 140-3 if required); KMS-isolated keys rotated annually or faster. |
| Q18PR.DS-02 | What TLS protocols protect external APIs, webhooks, and internal traffic? | SSL Labs output and ingress/architecture diagram. | TLS 1.3 preferred (1.2 min), HSTS enabled, mTLS or encrypted VPC internally. |
| Q19PR.DS-06 | How do you protect source code, CI/CD pipelines, and build artifacts from tampering? | Branch protection screenshot and signing config (cosign). | Mandatory PR review, isolated runners, and cryptographic artifact signing on deploy. |
| Q20SBOM (SP 800-161 SR-4) | Can you deliver a CycloneDX or SPDX SBOM for each major release? | Sample SBOM JSON/XML generated by Syft or Trivy. | CI-generated per release with direct and transitive packages, versions, and hashes. |
| Q21SBOM (SP 800-161 SA-4 / SR-3) | How do you verify provenance and block vulnerable open-source packages pre-build? | SCA gate rules (Snyk/Dependabot/Grype) and lockfiles. | Pinned checksums, vetted registries, and build breaks on Critical CVEs. |

### 4. Detect & Respond: Monitoring & Incident Coordination (DE.CM, RS.CO, RS.MA)

Verifies runtime visibility, immutable logs, and real breach escalation.

| Control ID | Assessment Question | Expected Evidence Artifact | What Passes Review |
| --- | --- | --- | --- |
| Q22DE.CM-01 | How do you monitor networks, cloud control planes, and endpoints for threats? | GuardDuty/EDR/SIEM alert catalog and on-call flow. | 24x7 centralized SIEM alerts for IAM escalation, odd egress, and auth spikes. |
| Q23DE.CM-01 (SP 800-161 SI-4) | Are auth and data-access audit logs immutable and retained for forensics? | S3 Object Lock / SIEM retention config and CC7.2. | Separate tamper-resistant log account, NTP sync, and 365-day minimum retention. |
| Q24RS.CO-02 | What triggers customer breach notice, and what is your binding SLA? | DPA/MSA breach clause and redacted notice template. | 24 to 72 hour SLA from confirmation with scope, affected data, and remediation. |
| Q25RS.MA-01 | When was your Incident Response Plan last tested via tabletop or drill? | IRP summary, latest tabletop notes, and PIR template. | Assigned Incident Commander, supply-chain scenario, and drill inside 12 months. |
Figure 2: Linking NIST supply-chain questions directly to exact policy sections and audit report pages.
## SP 800-53 Rev 5 vs. CSF 2.0 vs. SOC 2 Overlap

You do not need to write 300 answers from scratch when an 800-53 Rev 5 workbook arrives. A current SOC 2 Type II PDF covers roughly two-thirds of the technical controls; see our SOC 2 security questionnaire guide for section mappings.

The real gaps sit in supply chain controls: SBOM generation, build signing, fourth-party DPA flow-downs, and deletion timelines. Keep a small packet ready for those items (and compare ISO forms via our ISO 27001 supplier security questionnaire).

| Area | CSF 2.0 | SP 800-53 Rev 5 | SOC 2 TSC | Reuse Strategy |
| --- | --- | --- | --- | --- |
| Access & MFA | PR.AA-01, PR.AA-03 | AC-2, AC-6, IA-2 | CC6.1 to CC6.3 | Direct reuse; attach IdP policy for FIDO2/SSO. |
| Encryption & Keys | PR.DS-01, PR.DS-02 | SC-8, SC-12, SC-28 | CC6.7 | High overlap; note FIPS 140-3 only if required. |
| Vuln & Pentest | ID.RA-01 | RA-5, CA-8 | CC7.1 | Reuse scan cadence; add external pentest letter. |
| Monitoring & Logs | DE.CM-01 | SI-4, AU-2, AU-9 | CC7.2, CC7.3 | Direct reuse; state exact retention window. |
| Incident Response | GV.SC-08, RS.CO-02, RS.MA-01 | IR-4, IR-6, IR-8 | CC7.4, CC7.5 | Attach DPA clause for binding notice SLA. |
| Supply Chain | GV.SC-01 to GV.SC-10 | SR-1 to SR-6, SA-9 | CC9.2 | Gap: CC9.2 skips flow-downs and exit clauses. |
| SBOM & Provenance | PR.DS-06 (+ 800-161) | SR-4, SA-4(12), CM-14 | CC8.1 (partial) | Gap: provide CycloneDX/SPDX and signing config. |

Cite exact pages: Reference SOC2-TypeII.pdf, Section IV, CC6.1, p. 42 instead of vague paragraphs. Reviewers clear cited rows far faster.

## Buyer Administration Tips

Sending a 250-row workbook to every small SaaS tool creates boilerplate, not signal. Four rules keep reviews fast and defensible.

### 1. Risk-Tier Before Sending

Use GV.SC-04 criticality tiers. Tier 3 gets 5 checks; Tier 2 gets these 25 rows; only Tier 1 code or PII suppliers get full SP 800-161 SBOMs.
TPRM tiering guide
### 2. Evidence Over Yes/No Boxes

A bare 'Yes' proves nothing. Ask for an IdP screenshot, SOC 2 page reference, or CycloneDX file, and log missing proof as an open finding.
VRQ scoring pillars
### 3. Pair with Outside-In Checks

Cross-check TLS versions, HSTS, exposed admin ports, SPF/DMARC, and breach feeds. Mismatches against claimed answers surface right away.
Template checklist
### 4. Lock Offboarding Upfront

Define GV.SC-10 exit terms before signature: export format, token revocation window, and 30-day data destruction confirmation.
See review workflow
## Drafting Inbound NIST Workbooks Faster

Security Review Ready reads your SOC 2 PDF, policies, and past answers, drafts each row with exact page citations, flags missing items like SBOMs explicitly instead of fabricating compliance, and exports back into the buyer's spreadsheet.

Run a $0 free 24-hour pilot on 1 real customer questionnaire (up to 300 rows). Paid plans are starting at $100/month for small teams and customizable based on team size, with zero annual lock-in.
Inspect the demo
## NIST Vendor Risk Assessment FAQ

### What changed for vendor questionnaires in NIST CSF 2.0?

CSF 2.0 moved supply chain risk out of Identify (ID.SC) into the new Govern function (GV.SC-01 to GV.SC-10). Buyers now ask directly for executive ownership, criticality tiering, contractual flow-downs (GV.SC-05), joint incident planning (GV.SC-08), and post-contract offboarding (GV.SC-10).

### Should we use CSF 2.0, SP 800-161, or SP 800-53 Rev 5?

Use CSF 2.0 as the scoring spine so SaaS vendors can map straight from SOC 2 or ISO 27001. Layer SP 800-161 Rev 1 controls (SBOM provenance SR-4, flow-downs SA-9) onto Tier 1 software and federal suppliers; save full 800-53 baselines for FedRAMP workloads.

### Can a SOC 2 Type II report answer a NIST vendor questionnaire?

Usually 65% to 75% of technical controls (IAM, encryption, logging, incident response) reuse directly. SOC 2 rarely covers CycloneDX/SPDX SBOMs, fourth-party DPA flow-downs, or written deletion SLAs, so attach a small supplemental packet for those gaps.

### How many questions should a NIST vendor assessment include?

Skip 300-row spreadsheets for low-risk tools. Send 5 to 8 scoping checks to Tier 3 vendors, the 25 questions here to Tier 2 SaaS tools, and 60+ rows plus SBOM and pentest artifacts to Tier 1 production suppliers.

## Related Guides

Third-Party Risk Assessment Questionnaire

8 TPRM domains, Tier 1 to 3 scoping, and DORA/SEC context.

Vendor Risk Questionnaire (VRQ)

Six scoring pillars buyers use on incoming spreadsheets.

ISO 27001 Supplier Questionnaire

Annex A 5.19 to 5.23 supplier checks mapped to evidence.

SOC 2 Security Questionnaire

Map CC1 to CC9 controls and cite Sections I to IV.

Security Questionnaire Template

Copyable spreadsheet layout for intake and responses.

See Security Review Ready Live

Inspect citation-grounded drafting on real spreadsheets.
Free 24-Hour Questionnaire Evaluation
### Clear your next NIST questionnaire in under 24 hours

Send 1 real customer questionnaire (up to 300 rows) with your SOC 2 PDF and policies for a $0 free 24-hour pilot with page citations.
Start $0 Free Pilot100% Verified CitationsZero Public AI TrainingNo Credit Card Required
