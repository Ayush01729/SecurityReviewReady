import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  FileSpreadsheet,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  AlertTriangle,
  Layers,
  Cpu,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SIG Lite Spreadsheet Template: 125 Questions [2027]",
  description:
    "Explore the 125-question SIG Lite questionnaire spreadsheet across 18 Shared Assessments domains, plus how to automate answers without breaking macros.",
  alternates: {
    canonical: "/resources/templates/sig-lite-questionnaire-spreadsheet",
  },
  openGraph: {
    title: "SIG Lite Spreadsheet Template: 125 Questions [2027]",
    description:
      "Explore the 125-question SIG Lite questionnaire spreadsheet across 18 Shared Assessments domains, plus how to automate answers without breaking macros.",
    url: "https://securityreviewready.com/resources/templates/sig-lite-questionnaire-spreadsheet",
    siteName: "Security Review Ready",
    type: "article",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://securityreviewready.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Resources & Guides",
      item: "https://securityreviewready.com/resources",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "SIG Lite Questionnaire Spreadsheet",
      item: "https://securityreviewready.com/resources/templates/sig-lite-questionnaire-spreadsheet",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "SIG Lite Spreadsheet Template: 125 Questions [2027]",
  description:
    "Explore the 125-question SIG Lite questionnaire spreadsheet across 18 Shared Assessments domains, plus how to automate answers without breaking macros.",
  author: {
    "@type": "Person",
    name: "Security Review Ready Team",
    url: "https://securityreviewready.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Security Review Ready",
    logo: {
      "@type": "ImageObject",
      url: "https://securityreviewready.com/icon.svg",
    },
  },
  datePublished: "2026-11-24",
  dateModified: "2026-12-26",
  mainEntityOfPage:
    "https://securityreviewready.com/resources/templates/sig-lite-questionnaire-spreadsheet",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many questions are in the SIG Lite questionnaire spreadsheet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Shared Assessments SIG Lite workbook contains approximately 125 to 150 core baseline questions organized across 18 risk domains, compared with 850+ detailed controls in SIG Core (Full). Exact row count varies slightly by release year and whether the buyer appends AI or DORA addenda.",
      },
    },
    {
      "@type": "Question",
      name: "Why do SIG Lite Excel scoring tabs show #REF! or #VALUE! after editing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Shared Assessments workbooks rely on cross-sheet COUNTIF and SUMPRODUCT formulas, named ranges, and hidden _Validation tabs. Deleting rows, pasting multi-line text over validation dropdowns, or re-saving through CSV or generic spreadsheet converters strips XML validation rules and corrupts the automated Summary scorecard.",
      },
    },
    {
      "@type": "Question",
      name: "Should we submit SIG Lite or CSA CAIQ v4 for a SaaS vendor review?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Submit the framework requested by the buyer's TPRM team. Financial institutions, insurers, and healthcare enterprises typically standardize on SIG Lite, while cloud-native SaaS buyers often accept CSA CAIQ v4. If a buyer sends SIG Core for a low-risk Tier-2 SaaS tool, you can often negotiate down to SIG Lite paired with a current SOC 2 Type II report.",
      },
    },
    {
      "@type": "Question",
      name: "How should evidence citations be formatted inside a SIG Lite workbook?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Keep the primary response column strictly restricted to the exact dropdown enum value (such as Yes, No, or N/A) and place your explanatory narrative, SOC 2 Type II Trust Services Criteria references, and policy section citations inside the adjacent Additional Information or Comments column.",
      },
    },
  ],
};

const SIG_LITE_DOMAINS = [
  {
    domain: "A. Enterprise Risk Management",
    focus:
      "Formal risk management governance, annual risk assessments, risk register tracking, cyber insurance coverage, and third-party risk program ownership.",
    evidence:
      "Enterprise Risk Management Policy, Annual Risk Assessment Summary, Risk Register Export, Certificate of Insurance (COI).",
  },
  {
    domain: "B. Security Policy",
    focus:
      "Documented information security policies, annual executive sign-off, policy exception tracking, and mandatory workforce policy acknowledgment.",
    evidence:
      "Information Security Policy Suite, Policy Review & Approval Log, Policy Exception Register, HR/LMS Attestation Metrics.",
  },
  {
    domain: "C. Organizational Security",
    focus:
      "Named security leadership (CISO/VP Security), segregation of duties, security committee cadence, and supplier/subprocessor oversight.",
    evidence:
      "Security Organization Chart, RACI Matrix, Vendor Risk Management (VRM) Procedure, Public Subprocessor List.",
  },
  {
    domain: "D. Asset Management",
    focus:
      "Hardware and software inventory tracking, data classification tiers, acceptable use standards, and cryptographic media sanitization on disposal.",
    evidence:
      "CMDB / MDM Asset Inventory, Data Classification Policy, Acceptable Use Policy, NIST SP 800-88 Disposal Certificates.",
  },
  {
    domain: "E. Human Resources Security",
    focus:
      "Pre-employment background verification, signed confidentiality/NDAs, annual security awareness training, and timely access revocation upon termination.",
    evidence:
      "Background Check Standard, Employee Onboarding & Offboarding Checklist, Security Awareness Completion Report.",
  },
  {
    domain: "F. Physical & Environmental Security",
    focus:
      "Badge/biometric facility access, visitor escort logs, CCTV retention, environmental protections, and hyperscaler data center controls.",
    evidence:
      "Physical Security Policy, Office Badge Audit Logs, AWS/GCP/Azure SOC 2 Type II Attestation & Shared Responsibility Matrix.",
  },
  {
    domain: "G. Operations Management",
    focus:
      "Peer-reviewed change management, automated vulnerability scanning, CVE remediation SLAs, centralized logging, and capacity monitoring.",
    evidence:
      "Change Management SOP, Vulnerability Management Policy & SLA Matrix, Centralized SIEM Logging Architecture.",
  },
  {
    domain: "H. Access Control",
    focus:
      "Role-based access control (RBAC), phishing-resistant MFA, SSO enforcement, privileged access management (PAM), and quarterly user access reviews.",
    evidence:
      "Access Control Policy, IdP/SSO MFA Configuration Export, Quarterly Access Review Sign-Offs, Offboarding SLA Logs.",
  },
  {
    domain: "I. Application Security",
    focus:
      "Secure SDLC gates, SAST/DAST/SCA scanning in CI/CD, mandatory code review before merge, API authentication, and annual third-party penetration tests.",
    evidence:
      "Secure SDLC Policy, CI/CD Pipeline Scan Summary, Annual Penetration Test Executive Letter & Remediation Tracker.",
  },
  {
    domain: "J. Incident Management",
    focus:
      "Documented incident response plan (IRP), severity classification, contractual breach notification timelines (24–72 hours), and annual tabletop drills.",
    evidence:
      "Incident Response Plan, Tabletop Exercise After-Action Report, Customer Breach Notification SLA Clauses.",
  },
  {
    domain: "K. Business Resiliency",
    focus:
      "Business continuity (BCP) and disaster recovery (DRP) plans, defined RTO/RPO objectives, encrypted off-site backups, and annual failover validation.",
    evidence:
      "BCP/DR Plan, Annual DR Failover Test Report, Backup Replication & Immutability Configuration.",
  },
  {
    domain: "L. Compliance Management",
    focus:
      "Alignment with SOC 2, ISO 27001, GDPR, HIPAA, or PCI DSS, independent external audits, internal audit cadence, and corrective action tracking.",
    evidence:
      "SOC 2 Type II Report, ISO/IEC 27001 Certificate, Regulatory Mapping Matrix, Audit Remediation Log.",
  },
  {
    domain: "M. Endpoint Security",
    focus:
      "EDR/XDR deployment on corporate workstations, full-disk encryption (FileVault/BitLocker), MDM posture enforcement, and host-based firewalls.",
    evidence:
      "MDM Compliance Dashboard Export, EDR Coverage Telemetry, Endpoint Hardening Standard.",
  },
  {
    domain: "N. Network Security",
    focus:
      "VPC/subnet segmentation, TLS 1.2+/1.3 encryption in transit, WAF and DDoS protection, intrusion detection, and semi-annual firewall rule reviews.",
    evidence:
      "Production Network Architecture Diagram, Firewall Rule Review Log, TLS Cipher Audit Report.",
  },
  {
    domain: "O. Privacy Management",
    focus:
      "Data subject access request (DSAR) handling, Data Processing Addenda (DPAs), data minimization, retention schedules, and cross-border transfer safeguards.",
    evidence:
      "Privacy Policy, Standard DPA & SCCs, Record of Processing Activities (RoPA), Data Retention Schedule.",
  },
  {
    domain: "P. Threat Management",
    focus:
      "Threat intelligence monitoring, architecture threat modeling during feature design, zero-day advisory triage, and proactive security alerting.",
    evidence:
      "Threat Modeling Template, Threat Intelligence & CVE Triage Workflow, Security Operations Runbook.",
  },
  {
    domain: "Q. Server Security",
    focus:
      "CIS benchmark server hardening, immutable container/VM baselines, automated OS patching, SSH/service-account restriction, and drift detection.",
    evidence:
      "Server Hardening Baseline (CIS Level 1/2), Patch Compliance Metrics, Infrastructure-as-Code (IaC) Scanning Policy.",
  },
  {
    domain: "R. Cloud Hosting & Nth-Party Operations",
    focus:
      "Multi-tenant logical isolation, KMS/HSM key management, cloud IAM least privilege, AI data-handling controls, and fourth-party subprocessor reviews.",
    evidence:
      "Tenant Isolation Architecture Doc, Key Management Policy, Annual Subprocessor Security Review Log.",
  },
];

const SAMPLE_SIG_LITE_ROWS = [
  {
    id: "A.1: Enterprise Risk",
    prompt:
      "Does your organization maintain a formal, documented information security and risk management program reviewed at least annually?",
    dropdown: "Yes",
    narrative:
      "Yes. Our Information Security & Risk Management Program is reviewed annually by executive leadership and audited under SOC 2 Type II (CC3.1–CC3.4). Risk registers are updated quarterly with named control owners and remediation due dates.",
  },
  {
    id: "H.3: Access Control",
    prompt:
      "Is multi-factor authentication (MFA) enforced for all administrative, production cloud, and remote VPN/SSO access?",
    dropdown: "Yes",
    narrative:
      "Yes. Hardware-backed or phishing-resistant MFA via our enterprise IdP is mandatory for 100% of workforce SSO accounts, cloud console sessions, and production bastion/SSH access. Verified in SOC 2 Type II Section IV (CC6.1).",
  },
  {
    id: "I.4: Application Security",
    prompt:
      "Are external penetration tests performed at least annually by an independent, qualified third party?",
    dropdown: "Yes",
    narrative:
      "Yes. An independent CREST/OSCP-certified firm conducts black-box and gray-box application and API penetration testing every 12 months. High/Critical findings are remediated within 15–30 days; the executive summary letter is available under NDA.",
  },
  {
    id: "J.2: Incident Management",
    prompt:
      "Does your Incident Response Plan define customer breach notification timelines in accordance with contractual and regulatory obligations?",
    dropdown: "Yes",
    narrative:
      "Yes. Under Incident Response Plan Section 4.2, confirmed security incidents impacting customer data trigger notification without undue delay and within 24–48 hours (supporting GDPR 72-hour and DORA reporting windows).",
  },
  {
    id: "K.1: Business Resiliency",
    prompt:
      "Are Business Continuity and Disaster Recovery plans tested at least annually, with documented RTO and RPO targets?",
    dropdown: "Yes",
    narrative:
      "Yes. Production databases replicate across availability zones with encrypted daily snapshots. Defined recovery objectives are RTO <= 4 hours and RPO <= 1 hour, validated through annual full failover exercises documented in our DR Test Report.",
  },
  {
    id: "R.3: Cloud & Nth-Party",
    prompt:
      "Is customer data logically segregated across tenants and encrypted at rest using industry-standard algorithms?",
    dropdown: "Yes",
    narrative:
      "Yes. Each tenant is logically isolated via strict tenant-ID scoping and row-level authorization checks enforced at the API and database layers. All data at rest is encrypted using AES-256 managed via cloud KMS with annual key rotation.",
  },
];

const MACRO_PRESERVATION_RULES = [
  {
    rule: "1. Lock Dropdown Enum Cells Strictly to Allowed Strings",
    failure:
      "Typing 'Yes: see SOC 2 page 14' directly into the Answer cell violates Excel <dataValidations> rules and breaks automated VRM ingestion (Archer, OneTrust, ProcessUnity, Whistic).",
    fix: "Write only the exact list value ('Yes', 'No', 'N/A', or 'Partial') in the response column and place all policy prose and citations into the adjacent Comments / Additional Information column.",
  },
  {
    rule: "2. Never Insert, Delete, or Reorder Rows in Control Tabs",
    failure:
      "Deleting 'not applicable' rows or splitting multi-part questions shifts cell coordinates referenced by the Summary tab's COUNTIF, SUMPRODUCT, and INDIRECT scoring formulas, producing #REF! errors.",
    fix: "Keep every row index fixed. Mark non-applicable controls as 'N/A' with a brief architectural justification in the narrative column.",
  },
  {
    rule: "3. Avoid CSV Exports and Naive pandas.to_excel() Rewrites",
    failure:
      "Converting a SIG Lite .xlsx or .xlsm workbook to CSV, or rewriting sheets with standard dataframe exporters, strips vbaProject.bin macros, hidden _Validation sheets, definedNames, and conditional formatting.",
    fix: "Apply XML-preserving cell updates directly to the original workbook package so every macro, named range, and conditional speed up trigger survives intact.",
  },
  {
    rule: "4. Verify Summary Scorecard Rollups Before Sending to Procurement",
    failure:
      "Hidden conditional follow-up rows often speed up only after parent cells evaluate to 'Yes'. Submitting without checking the Summary tab leaves unanswered child rows and lowers automated compliance percentages.",
    fix: "Inspect the Summary / Dashboard tab after population to confirm 100% completion across all 18 domains and zero #VALUE!, #NAME?, or #REF! formula errors.",
  },
];

export default function SigLiteQuestionnaireSpreadsheetPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      <main className="flex-1 pt-28 pb-20 page-transition">
        <article className="max-w-[880px] mx-auto px-6">
          {/* Breadcrumb Bar */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-mono text-[#566155]"
          >
            <Link href="/" className="hover:text-[#1A1C19] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/resources"
              className="hover:text-[#1A1C19] transition-colors"
            >
              Resources
            </Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">Templates</span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                Shared Assessments Standard
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                10 min read
              </span>
              <span>Updated December 26, 2026</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-4">
              SIG Lite Questionnaire Spreadsheet: Overview &amp; Automation Guide
            </h1>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed">
              The Standardized Information Gathering (SIG) Lite spreadsheet is
              the default assessment standard for enterprise financial
              institutions, healthcare providers, and Fortune 500 procurement
              teams.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#566155]">
              <span>By</span>
              <span className="text-[#1A1C19] font-medium">
                Security Review Ready Team
              </span>
            </div>
          </header>

          {/* SIG Lite Architecture */}
          <section className="bg-white p-6 sm:p-7 rounded-xl border border-[#E7E5DE] shadow-sm mb-8">
            <h2 className="text-base font-semibold text-[#1A1C19] mb-2">
              SIG Lite Spreadsheet Structure (125 Core Controls)
            </h2>
            <p className="text-xs sm:text-sm text-[#566155] leading-relaxed mb-4">
              Unlike the massive 800+ question SIG Full, SIG Lite distills
              vendor assessment into ~125 high-priority questions across 18
              critical risk domains: Enterprise Risk Management, Security
              Policy, Organizational Security, Asset Management, HR Security,
              Physical Security, Communications, Access Control, and Incident
              Management.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 rounded bg-[#FAF9F6] border border-[#E7E5DE]">
                <strong className="text-[#1A1C19] block">~125 Controls</strong>
                <span className="text-[#566155]">
                  Focused on high-impact risks
                </span>
              </div>
              <div className="p-3 rounded bg-[#FAF9F6] border border-[#E7E5DE]">
                <strong className="text-[#1A1C19] block">18 Risk Domains</strong>
                <span className="text-[#566155]">
                  Shared Assessments standard
                </span>
              </div>
              <div className="p-3 rounded bg-[#FAF9F6] border border-[#E7E5DE]">
                <strong className="text-[#1A1C19] block">Multi-Tab Format</strong>
                <span className="text-[#566155]">
                  Macros and scoring formulas
                </span>
              </div>
            </div>
          </section>

          {/* Figure 1 */}
          <ArticleVisual
            src="/images/excel-formula-preservation.svg"
            width={1040}
            height={375}
            alt="SIG Lite spreadsheet tabs preserving Shared Assessments risk-scoring macros and dropdowns"
            caption="Figure 1: Preserving SIG Lite multi-tab formula sheets, conditional rules, and Yes/No dropdowns during automation."
          />

          {/* Workbook Architecture & Column Schema */}
          <section className="mb-12 space-y-4">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] flex items-center gap-2">
              <Layers className="w-6 h-6 text-[#28664A]" />
              Inside the SIG Lite Excel Workbook Architecture
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              When an enterprise Third-Party Risk Management (TPRM) analyst
              emails a SIG Lite spreadsheet, it rarely arrives as a flat CSV.
              Shared Assessments distributes SIG Lite as a structured Microsoft
              Excel workbook (<code>.xlsx</code> or macro-enabled{" "}
              <code>.xlsm</code>) engineered to feed directly into automated
              vendor risk scoring platforms such as Archer, ProcessUnity,
              OneTrust, and Whistic.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              A standard SIG Lite workbook includes four structural layers: an{" "}
              <strong>Instructions &amp; Vendor Profile</strong> cover tab, a
              formula-driven <strong>Summary / Risk Scorecard</strong> tab that
              aggregates completion percentages and domain scores, one or more{" "}
              <strong>Control Questionnaire</strong> tabs containing the ~125
              baseline questions, and hidden lookup sheets (such as{" "}
              <code>_Validation</code> or <code>Lists</code>) that enforce strict
              dropdown values. If your team has not yet confirmed whether the
              buyer actually requires SIG Core or SIG Lite, review our{" "}
              <Link
                href="/resources/sig-vs-sig-lite"
                className="text-[#28664A] font-medium underline underline-offset-2"
              >
                SIG vs SIG Lite comparison guide
              </Link>{" "}
              before committing engineering hours.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-sm font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A]" />
                  Standard SIG Lite Column Layout
                </h3>
                <ul className="space-y-1.5 text-xs text-[#566155] leading-relaxed">
                  <li>
                    <strong className="text-[#1A1C19]">Question ID:</strong>{" "}
                    Domain-prefixed identifier (e.g. <code>A.1</code>,{" "}
                    <code>H.3</code>) mapped to Shared Assessments taxonomy.
                  </li>
                  <li>
                    <strong className="text-[#1A1C19]">Control Question:</strong>{" "}
                    Locked prompt text describing the required control or policy.
                  </li>
                  <li>
                    <strong className="text-[#1A1C19]">Response Dropdown:</strong>{" "}
                    Validated enum (<code>Yes</code>, <code>No</code>,{" "}
                    <code>N/A</code>, or <code>Partial</code>).
                  </li>
                  <li>
                    <strong className="text-[#1A1C19]">
                      Additional Information:
                    </strong>{" "}
                    Free-text cell for implementation details and SOC 2 / ISO
                    citations.
                  </li>
                </ul>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-sm font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#28664A]" />
                  How SIG Lite Compares to Cloud Alternatives
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed mb-2">
                  SIG Lite is framework-agnostic and heavily favored by banks,
                  healthcare networks, and Fortune 500 procurement teams. By
                  contrast, cloud-native SaaS buyers often issue the{" "}
                  <Link
                    href="/resources/templates/caiq-v4-excel-template"
                    className="text-[#28664A] font-medium underline underline-offset-2"
                  >
                    CAIQ v4 Excel template
                  </Link>{" "}
                  maintained by the Cloud Security Alliance.
                </p>
                <p className="text-xs text-[#566155] leading-relaxed">
                  For a broader look at how buyers score vendor questionnaires
                  across both standards, see our{" "}
                  <Link
                    href="/resources/third-party-risk-assessment-questionnaire"
                    className="text-[#28664A] font-medium underline underline-offset-2"
                  >
                    third-party risk assessment questionnaire guide
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Complete 18-Domain SIG Lite Breakdown Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Complete 18-Domain SIG Lite Breakdown
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Every SIG Lite spreadsheet maps its ~125 core questions across 18
              standardized Shared Assessments risk domains. Preparing a clean
              evidence packet mapped to these 18 domains before opening the
              workbook cuts manual completion time from 14+ hours down to a
              single review cycle. Note that newer Shared Assessments releases
              also append supplemental AI governance or EU DORA rows depending on
              the buyer&apos;s template year.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Domain Code &amp; Name
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Focus Area
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Typical Evidence Source
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SIG_LITE_DOMAINS.map((row) => (
                    <tr key={row.domain}>
                      <td className="p-3.5 text-sm font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.domain}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.focus}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.evidence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Figure 2 */}
          <ArticleVisual
            src="/images/vendor-risk-tiering-tree.svg"
            width={1040}
            height={395}
            alt="Tiering logic deciding between SIG Lite 125-question spreadsheet and full 850-question SIG Core"
            caption="Figure 2: When enterprise procurement issues the 125-question SIG Lite workbook."
          />

          {/* Sample Pre-Filled SIG Lite Workbook Rows Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Sample Pre-Filled SIG Lite Workbook Rows
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Enterprise TPRM analysts reject spreadsheets filled with bare{" "}
              <code>Yes</code> checkboxes or vague marketing language. High-trust
              responses keep the dropdown cell strictly compliant with Excel
              validation rules while citing exact document names, control IDs,
              and measurable SLAs in the narrative column:
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Question ID &amp; Domain
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      SIG Lite Control Prompt
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Dropdown Value
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Citation-Grounded Vendor Response
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_SIG_LITE_ROWS.map((row) => (
                    <tr key={row.id}>
                      <td className="p-3.5 text-sm font-mono font-medium text-[#074E34] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.prompt}
                      </td>
                      <td className="p-3.5 text-sm font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.dropdown}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.narrative}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Macro & Formula Preservation Rules */}
          <section className="bg-[#EBF3EF]/40 rounded-xl border border-[#C2DDD0] p-6 sm:p-8 mb-12 space-y-5">
            <h2 className="font-sans text-2xl font-semibold text-[#074E34] flex items-center gap-2">
              <FileSpreadsheet className="w-6 h-6 text-[#28664A]" />
              Macro &amp; Formula Preservation Rules for SIG Lite Workbooks
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19] leading-relaxed">
              Enterprise procurement teams use macro-enabled SIG spreadsheets
              that automatically compute compliance scores across weighted tabs.
              Generic AI browser extensions, manual copy-and-paste workflows, or
              CSV re-exports frequently break nested Excel formulas and hidden
              validation tables, forcing vendors to redo and resubmit the entire
              assessment.
            </p>
            <p className="text-sm text-[#1A1C19] leading-relaxed">
              Follow these four engineering rules whenever editing or automating
              a Shared Assessments SIG Lite workbook:
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Preservation Rule
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Why Generic Copy-Paste / AI Breaks
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Safe Engineering Practice
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MACRO_PRESERVATION_RULES.map((item) => (
                    <tr key={item.rule}>
                      <td className="p-3.5 text-sm font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        <span className="inline-flex items-start gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                          {item.rule}
                        </span>
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {item.failure}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {item.fix}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white rounded-xl border border-[#E7E5DE] p-5 space-y-3">
              <h3 className="font-sans text-base font-semibold text-[#1A1C19] flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#28664A]" />
                Native Multi-Tab Cell Injection Without Formula Corruption
              </h3>
              <p className="text-sm text-[#566155] leading-relaxed">
                Security Review Ready features native multi-tab cell injection
                that parses the exact Shared Assessments workbook structure,
                locks every formula cell and hidden validation tab, and writes
                citation-grounded responses directly into target answer and
                comment cells. Every generated answer traces back to specific
                clauses in your uploaded SOC 2 Type II report, ISO 27001
                policies, and architecture diagrams, preserving every macro,
                dropdown, and scoring script completely intact.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#074E34]">
                <Link
                  href="/resources/sig-vs-sig-lite"
                  className="flex items-center gap-1 hover:underline"
                >
                  SIG vs SIG Lite comparison{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/resources/templates/caiq-v4-excel-template"
                  className="flex items-center gap-1 hover:underline"
                >
                  CAIQ v4 Excel template{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/resources/third-party-risk-assessment-questionnaire"
                  className="flex items-center gap-1 hover:underline"
                >
                  TPRM questionnaire guide{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="flex items-center gap-1 hover:underline"
                >
                  See how formula-safe automation works{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-12 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-6 text-sm">
              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  How many questions are in the SIG Lite questionnaire
                  spreadsheet?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  The Shared Assessments SIG Lite workbook contains
                  approximately 125 to 150 core baseline questions organized
                  across 18 risk domains, compared with 850+ detailed controls
                  in SIG Core (Full). Exact row count varies slightly by
                  release year and whether the buyer appends AI or DORA addenda.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Why do SIG Lite Excel scoring tabs show #REF! or #VALUE! after
                  editing?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Shared Assessments workbooks rely on cross-sheet COUNTIF and
                  SUMPRODUCT formulas, named ranges, and hidden _Validation
                  tabs. Deleting rows, pasting multi-line text over validation
                  dropdowns, or re-saving through CSV or generic spreadsheet
                  converters strips XML validation rules and corrupts the
                  automated Summary scorecard.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Should we submit SIG Lite or CSA CAIQ v4 for a SaaS vendor
                  review?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Submit the framework requested by the buyer&apos;s TPRM team.
                  Financial institutions, insurers, and healthcare enterprises
                  typically standardize on SIG Lite, while cloud-native SaaS
                  buyers often accept CSA CAIQ v4. If a buyer sends SIG Core for
                  a low-risk Tier-2 SaaS tool, you can often negotiate down to
                  SIG Lite paired with a current SOC 2 Type II report.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  How should evidence citations be formatted inside a SIG Lite
                  workbook?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Keep the primary response column strictly restricted to the
                  exact dropdown enum value (such as Yes, No, or N/A) and place
                  your explanatory narrative, SOC 2 Type II Trust Services
                  Criteria references, and policy section citations inside the
                  adjacent Additional Information or Comments column.
                </p>
              </div>
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            source="SIG Lite Questionnaire Spreadsheet"
            badge="Free 24-Hour Evaluation"
            heading="Received a SIG Lite Spreadsheet from an Enterprise Buyer?"
            description="Upload your workbook and compliance policies. We will return completed, citation-grounded answers in under 24 hours at zero cost."
            buttonText="Start Free SIG Lite Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
