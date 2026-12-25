import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  FileSpreadsheet,
  ShieldCheck,
  Clock,
  ArrowRight,
  HelpCircle,
  Scale,
  Cpu,
  AlertTriangle,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SIG vs SIG Lite: Full Comparison & Questions [2027]",
  description:
    "Compare Shared Assessments SIG Full (850+ questions) vs SIG Lite (125 questions): 19 risk domains, negotiation scripts, and Excel macro automation.",
  alternates: {
    canonical: "/resources/sig-vs-sig-lite",
  },
  openGraph: {
    title: "SIG vs SIG Lite: Full Comparison & Questions [2027]",
    description:
      "Compare Shared Assessments SIG Full (850+ questions) vs SIG Lite (125 questions): 19 risk domains, negotiation scripts, and Excel macro automation.",
    url: "https://securityreviewready.com/resources/sig-vs-sig-lite",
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
      name: "Resources",
      item: "https://securityreviewready.com/resources",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "SIG vs SIG Lite Comparison",
      item: "https://securityreviewready.com/resources/sig-vs-sig-lite",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "SIG vs SIG Lite: Full Comparison & Questions [2027]",
  description:
    "Compare Shared Assessments SIG Full (850+ questions) vs SIG Lite (125 questions): 19 risk domains, negotiation scripts, and Excel macro automation.",
  author: {
    "@type": "Person",
    name: "Security Review Ready Team",
    url: "https://securityreviewready.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Security Review Ready",
    url: "https://securityreviewready.com",
    logo: "https://securityreviewready.com/icon.svg",
  },
  datePublished: "2026-10-23T08:00:00Z",
  dateModified: "2026-12-26T00:00:00Z",
  mainEntityOfPage: "https://securityreviewready.com/resources/sig-vs-sig-lite",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between Full SIG and SIG Lite?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Standardized Information Gathering (SIG) questionnaire created by Shared Assessments exists in two primary formats: SIG Core (Full), containing 850+ in-depth questions across 19 risk domains for critical Tier-1 suppliers handling sensitive PII or financial data, and SIG Lite, condensed into roughly 125–150 core questions for faster Tier-2 SaaS screening.",
      },
    },
    {
      "@type": "Question",
      name: "Can a B2B SaaS company submit SIG Lite instead of Full SIG?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, in most non-regulated SaaS procurements. Unless your product directly processes payment cardholder data (PCI DSS), clinical PHI (HIPAA), or connects directly to the buyer's internal corporate network, procurement teams frequently accept a completed SIG Lite paired with a current SOC 2 Type II report and penetration test summary.",
      },
    },
    {
      "@type": "Question",
      name: "Who owns and maintains the SIG questionnaire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The SIG assessment is developed, updated, and published annually by Shared Assessments, a global member organization specializing in third-party risk management (TPRM) and regulatory alignment.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to fill out a Full SIG manually vs automated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Manually completing SIG Lite takes 10–18 engineering hours, whereas Full SIG routinely burns 40–80 hours across security, DevOps, and legal teams. With macro-safe automated citation mapping through Security Review Ready, SIG workbooks are completed with exact evidence references in under 2 hours.",
      },
    },
    {
      "@type": "Question",
      name: "How does SIG compare to CSA CAIQ v4?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Shared Assessments SIG is a cross-industry third-party risk framework favored by banks, insurers, and healthcare enterprises. CSA CAIQ v4 is maintained by the Cloud Security Alliance specifically for cloud and SaaS architectures. SIG includes deeper corporate governance, physical operations, and DORA/fourth-party oversight questions.",
      },
    },
  ],
};

const DOMAIN_COMPARISON = [
  {
    name: "Enterprise Risk Governance & Resilience",
    fullScope:
      "Board oversight, formal risk registers, executive KRIs, cyber insurance limits, DORA ICT governance, and regulatory compliance programs.",
    liteScope:
      "Existence of a documented risk management program, named security owner, and annual executive reviews.",
    fullQ: "35+ questions",
    liteQ: "5 questions",
  },
  {
    name: "Access Control & Identity (IAM)",
    fullScope:
      "Phishing-resistant MFA enforcement, privileged access management (PAM), bastion hosts, SSH key rotation, just-in-time access, and SCIM offboarding SLAs.",
    liteScope:
      "Mandatory MFA for production and SSO, unique user IDs, RBAC, and formal termination revocation SLAs.",
    fullQ: "65+ questions",
    liteQ: "10 questions",
  },
  {
    name: "Application Security & SDLC",
    fullScope:
      "Threat modeling, SAST/DAST gates, SCA dependency scanning, peer review, signed artifacts, production deployment gating, and OWASP ASVS controls.",
    liteScope:
      "Documented SDLC policy, automated vulnerability scanning, and pre-deployment peer code reviews.",
    fullQ: "70+ questions",
    liteQ: "9 questions",
  },
  {
    name: "Cryptographic Controls",
    fullScope:
      "Hardware Security Modules (HSMs), FIPS 140-2/140-3 validation, key ceremony logs, automated rotation intervals, and TLS cipher suite deprecation.",
    liteScope:
      "AES-256 encryption at rest, TLS 1.2/1.3 in transit, and centralized KMS key management.",
    fullQ: "45+ questions",
    liteQ: "6 questions",
  },
  {
    name: "Incident Management & Breach Notification",
    fullScope:
      "SIEM/SOAR triage workflows, forensic chain-of-custody, root cause analysis, statutory DORA/GDPR reporting windows, and annual tabletop evidence.",
    liteScope:
      "Documented incident response plan, contractual customer notification SLA, and annual testing.",
    fullQ: "50+ questions",
    liteQ: "7 questions",
  },
  {
    name: "Business Continuity & Disaster Recovery",
    fullScope:
      "Active-active multi-region failover, immutable backups, contractual RTO/RPO metrics, annual full restoration audits, and exit portability testing.",
    liteScope:
      "Tested disaster recovery plan, automated backup verification, and defined RTO/RPO targets.",
    fullQ: "40+ questions",
    liteQ: "6 questions",
  },
  {
    name: "Cloud Hosting, AI & Virtualization",
    fullScope:
      "Container runtime hardening, hypervisor isolation, cloud IAM least privilege, IaC policy-as-code linting, and ISO 42001 AI model governance.",
    liteScope:
      "Hyperscaler compliance (AWS/GCP/Azure SOC 2), tenant isolation, and baseline AI data-handling disclosures.",
    fullQ: "55+ questions",
    liteQ: "8 questions",
  },
  {
    name: "Third-Party & Nth-Party Risk",
    fullScope:
      "Subprocessor tiering, continuous attack-surface monitoring, contractual security flow-down terms, concentration risk, and fourth-party oversight.",
    liteScope:
      "Formal vendor due diligence checklist and publicly maintained subprocessor directory.",
    fullQ: "45+ questions",
    liteQ: "6 questions",
  },
];

const REGULATORY_2026_UPDATES = [
  {
    framework: "EU DORA (Digital Operational Resilience Act)",
    sigDomains: "BCP/DR, Incident Response, Third-Party Risk, Asset Management",
    newScrutiny:
      "Mandatory 24-hour/72-hour ICT incident classification, tested exit/portability plans for critical ICT providers, and full subprocessor chain visibility.",
    requiredArtifact:
      "ICT Incident Runbook, Exit Strategy & Data Portability SLA, Subprocessor Register with hosting regions.",
  },
  {
    framework: "ISO/IEC 42001 (AI Management System)",
    sigDomains: "AI Governance, Application Security, Privacy, Enterprise Risk",
    newScrutiny:
      "Training-data provenance, zero-data-retention (ZDR) LLM API guarantees, prompt-injection testing, model drift monitoring, and human-in-the-loop overrides.",
    requiredArtifact:
      "AI Acceptable Use & Governance Policy, LLM Subprocessor ZDR Attestation, Red-Team Evaluation Summary.",
  },
  {
    framework: "Supply Chain & SBOM Attestation",
    sigDomains: "SDLC, Configuration Management, Threat Intelligence",
    newScrutiny:
      "CycloneDX/SPDX Software Bill of Materials availability, critical CVE remediation SLAs (e.g. 24h–7d), and signed CI/CD build provenance.",
    requiredArtifact:
      "Vulnerability Management SLA Matrix, Dependency Scanning Policy, CI/CD Artifact Signing Evidence.",
  },
];

const MACRO_BREAKAGE_MODES = [
  {
    symptom: "Summary Scorecard Shows #REF! or #VALUE!",
    rootCause:
      "Manual row deletion or pasting unescaped multi-line text shifts named ranges referenced by the Dashboard / Summary tab's COUNTIF and SUMPRODUCT formulas.",
    prevention:
      "Never insert or delete rows inside control tabs; write responses strictly to designated answer/comment cells using XML-preserving cell updates.",
  },
  {
    symptom: "Dropdown Validation Rejected on Buyer Import",
    rootCause:
      "Buyer VRM platforms (Archer, ProcessUnity, OneTrust, Whistic) validate exact strings against a hidden _Validation sheet (e.g. 'Yes', 'No', 'N/A', 'Compensating Control'). Freeform 'Yes - see SOC 2' breaks parsing.",
    prevention:
      "Keep the exact dropdown enum value in the primary response column and place SOC 2 / policy citations inside the adjacent Comments or Evidence column.",
  },
  {
    symptom: "Conditional Follow-Up Rows Stay Locked or Hidden",
    rootCause:
      "Shared Assessments workbooks use VBA macros or conditional formatting triggers that speed up sub-questions only when a parent row equals 'Yes'. Copy-pasting over cells strips data validation and macro event hooks.",
    prevention:
      "Preserve workbook XML relationships, definedNames, and VBA binary parts (vbaProject.bin) rather than re-saving through generic CSV or plain-text LLM exports.",
  },
];

export default function SigVsSigLitePage() {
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
            <Link href="/resources" className="hover:text-[#1A1C19] transition-colors">
              Resources
            </Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">SIG vs SIG Lite</span>
          </nav>

          {/* Article Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="flex items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                Framework Standards
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                14 min read
              </span>
              <span>Updated December 26, 2026</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-4">
              SIG vs SIG Lite: Core Differences, Question Breakdown &amp; Response Guide
            </h1>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed mb-4">
              SIG vs SIG Lite comes down to assessment depth: Shared Assessments&apos; SIG Core (Full) contains 850+ detailed questions across 19 risk domains for critical Tier-1 vendors handling sensitive PII or financial data, while SIG Lite trims scope to roughly 125–150 core questions for faster Tier-2 SaaS screening.
            </p>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed">
              Both questionnaires arrive as complex multi-tab Excel workbooks with embedded conditional formulas and dropdown validation. Completing SIG Lite manually takes 10–18 hours, whereas SIG Full routinely burns 40–80 engineering hours unless automated with macro-safe citation software.
            </p>
          </header>

          {/* Figure 1: Early visual after P1-P2 */}
          <div className="mb-12">
            <ArticleVisual
              src="/images/excel-formula-preservation.svg"
              width={1040}
              height={375}
              alt="SIG Lite and SIG Core multi-tab Excel workbook preserving conditional macros and summary calculations"
              caption="Figure 1: Keeping Shared Assessments SIG Excel validation dropdowns and summary formula tabs intact during AI autofill."
            />
          </div>

          {/* Quotable Definition Block */}
          <section className="bg-white p-6 sm:p-7 rounded-xl border border-[#E7E5DE] shadow-sm mb-12">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#074E34] font-semibold mb-2">
              Definition: Shared Assessments SIG vs SIG Lite
            </h2>
            <p className="font-sans text-[15px] text-[#1A1C19] leading-relaxed">
              The <strong>Standardized Information Gathering (SIG) questionnaire</strong> is an industry-standard third-party risk management (TPRM) workbook published annually by{" "}
              <a
                href="https://sharedassessments.org/sig/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#28664A] underline underline-offset-2"
              >
                Shared Assessments
              </a>
              . <strong>SIG Core (Full)</strong> spans 850+ granular inquiries across 19 risk domains (including specialized sub-tabs for cloud, privacy, AI, and operational resilience). <strong>SIG Lite</strong> extracts roughly 125–150 foundational controls so buyers can baseline low-to-moderate risk SaaS vendors without triggering an eight-week compliance bottleneck.
            </p>
          </section>

          {/* Side by Side Comparison Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Side-by-Side Comparison: SIG Full vs SIG Lite
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Before assigning engineering hours to a spreadsheet, benchmark the buyer&apos;s request across row volume, workbook complexity, and acceptable compensating evidence. If you need a clean reference structure before starting, review our{" "}
              <Link
                href="/resources/templates/sig-lite-questionnaire-spreadsheet"
                className="text-[#28664A] font-medium underline underline-offset-2"
              >
                SIG Lite questionnaire spreadsheet template
              </Link>
              .
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Evaluation Factor
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      SIG Core (Full)
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      SIG Lite
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Total Question Volume
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      850+ detailed controls (expands with conditional sub-rows)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      ~125–150 core baseline questions
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Risk Domains Covered
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      All 19 Shared Assessments domains in full procedural depth
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Same 19 domain headers, trimmed to high-level control presence
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Target Vendor Risk Tier
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Tier 1: Payment processors, PHI custodians, core infrastructure, direct network access
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Tier 2 &amp; Tier 3: Multi-tenant B2B SaaS, productivity tools, non-sensitive metadata
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Workbook Structure
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      20+ tabs with cross-sheet rollup formulas, hidden validation lists, and conditional scoring
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Condensed workbook tabs with Summary dashboard, dropdown enums, and evidence columns
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Manual Engineering Effort
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      40–80 hours across Security, DevOps, Legal, and HR
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      10–18 hours for initial completion and evidence verification
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Automated Turnaround (SRR)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Under 2 hours with SOC 2 / policy paragraph citations
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Under 30 minutes with macro-safe cell injection
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Typical Enterprise Acceptance
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Mandatory for Tier-1 banks, insurers, and regulated DORA critical ICT suppliers
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Widely accepted for SaaS when bundled with SOC 2 Type II or ISO 27001
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Risk-Tier Scoping Decision Tree + Figure 2 */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              When Enterprise Buyers Issue SIG Core vs SIG Lite
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Buyers score vendors on inherent risk before selecting an assessment track. Four triggers almost always force a Tier-1 SIG Core (Full) review: regulated data residency (PCI cardholder data, HIPAA ePHI, or banking ledgers), persistent network peering into the buyer&apos;s internal VPC/Active Directory, single-point-of-failure operational dependency under EU DORA, or uncertified security posture (no current SOC 2 Type II or ISO 27001). For broader intake readiness, cross-check your evidence packet against our{" "}
              <Link
                href="/resources/due-diligence-questionnaire-checklist"
                className="text-[#28664A] font-medium underline underline-offset-2"
              >
                due diligence questionnaire checklist
              </Link>
              .
            </p>

            <ArticleVisual
              src="/images/vendor-risk-tiering-tree.svg"
              width={1040}
              height={395}
              alt="Decision tree determining when buyers issue SIG Full (850+ rows) vs SIG Lite (125 rows)"
              caption="Figure 2: Risk-tier scoping rules that govern SIG Core vs SIG Lite distribution."
            />
          </section>

          {/* Domain by Domain Comparison */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Domain-by-Domain Scope Across the 19 SIG Domains
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Shared Assessments organizes both SIG Core and SIG Lite across 19 risk domains, covering Enterprise Risk Management, Asset &amp; Information Management, Human Resources Security, Physical &amp; Environmental Security, IT Operations, Access Control, Application Security, Incident Event &amp; Communications Management, Business Resiliency, Compliance Management, Endpoint Security, Network Security, Privacy, Threat Management, Server Security, Cloud Hosting, Third-Party Management, Nth-Party Governance, and AI/Emerging Tech. SIG Lite retains every domain header while stripping out procedural sub-inquiries:
            </p>

            <div className="space-y-4">
              {DOMAIN_COMPARISON.map((domain) => (
                <div
                  key={domain.name}
                  className="bg-white p-5 rounded-xl border border-[#E7E5DE] shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                    <h3 className="font-sans text-base font-semibold text-[#1A1C19]">
                      {domain.name}
                    </h3>
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5DE] text-[#566155]">
                        Full: {domain.fullQ}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] font-medium">
                        Lite: {domain.liteQ}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                      <strong className="text-[#1A1C19] block mb-1">
                        SIG Core (Full) Focus:
                      </strong>
                      <span className="text-[#566155]">{domain.fullScope}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#EBF3EF]/40 border border-[#C2DDD0]">
                      <strong className="text-[#074E34] block mb-1">
                        SIG Lite Focus:
                      </strong>
                      <span className="text-[#1A1C19]">{domain.liteScope}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Angle 3: 2027 DORA and ISO 42001 Updates in SIG Domains */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#28664A]" />
              2027 DORA and ISO 42001 Updates Inside SIG Domains
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Even when a buyer issues SIG Lite, 2027 procurement addenda increasingly append full-depth rows from Shared Assessments&apos; updated regulatory modules. Two compliance shifts drive almost every follow-up clarification request from European financial buyers and enterprise AI review boards: <strong>EU DORA</strong> operational resilience mandates and <strong>ISO/IEC 42001</strong> AI governance controls.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      2027 Regulatory Driver
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Impacted SIG Domains
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      New Auditor &amp; VRM Scrutiny
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Required Proof Artifact
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {REGULATORY_2026_UPDATES.map((row) => (
                    <tr key={row.framework}>
                      <td className="p-3.5 text-sm font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.framework}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.sigDomains}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.newScrutiny}
                      </td>
                      <td className="p-3.5 text-sm text-[#074E34] border-b border-[#E7E5DE]/60 align-top">
                        {row.requiredArtifact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
              Practical takeaway: if your SaaS embeds LLM APIs (even via third-party inference providers) or sells to EU financial entities subject to DORA, pre-drafting a 1-page AI Data Governance &amp; DORA Exit Addendum eliminates 60–90% of ad-hoc SIG Core follow-up tickets.
            </p>
          </section>

          {/* Angle 1: Verbatim Email Negotiation Script */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-12 shadow-sm space-y-5">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#1A1C19] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#28664A]" />
              Verbatim Email Script: Downgrade SIG Core to SIG Lite
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed">
              Enterprise procurement analysts frequently dispatch an 850-row SIG Core workbook by default before checking your actual integration footprint. Sending a polite pushback without compensating evidence fails; sending a risk-tiered downgrade request bundled with auditor-verified proof works in the majority of Tier-2 SaaS deals.
            </p>

            <div className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] font-semibold border-b border-[#E7E5DE] pb-2">
                <Mail className="w-4 h-4" />
                Copy-Paste Negotiation Email Template
              </div>
              <div className="font-mono text-xs text-[#1A1C19] space-y-2 leading-relaxed">
                <p>
                  <strong>Subject:</strong> Security Review Packet &amp; Scoping Request, [Your Company] / [Buyer Company]
                </p>
                <p>Hi [Procurement / TPRM Contact Name],</p>
                <p>
                  Thank you for sharing the Shared Assessments SIG workbook. To keep our security review moving quickly for [Target Go-Live Date], we reviewed the integration scope for [Product Name]:
                </p>
                <p>
                  1. [Product Name] operates in an isolated multi-tenant cloud architecture ([AWS/GCP/Azure Region]) with no inbound access to [Buyer Company]&apos;s corporate network or Active Directory.
                  <br />
                  2. Our deployment does not process PCI cardholder data, HIPAA ePHI, or core financial ledger records.
                  <br />
                  3. We maintain an active, unmodified SOC 2 Type II report [and ISO 27001 / ISO 42001 certification, if applicable] covering all production controls.
                </p>
                <p>
                  Because SIG Core (850+ controls) is scoped for Tier-1 infrastructure and regulated data custodians, completing full procedural sub-tabs adds 2–3 weeks of turnaround without changing the underlying risk profile. Can we submit a completed <strong>SIG Lite</strong> workbook alongside our attached <strong>SOC 2 Type II report</strong>, <strong>latest external penetration test executive summary</strong>, and <strong>subprocessor directory</strong>?
                </p>
                <p>
                  If your risk committee requires deeper detail on any specific domain, such as Privacy, AI Governance, or Business Continuity, we are happy to complete those individual SIG Core tabs in addition to SIG Lite.
                </p>
                <p>
                  Best regards,
                  <br />
                  [Your Name], [Title]
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#EBF3EF]/50 border border-[#C2DDD0] text-xs sm:text-sm text-[#1A1C19] leading-relaxed">
              <strong className="text-[#074E34]">When NOT to use this script:</strong> If you are selling core banking infrastructure, healthcare EHR integrations, or an in-scope DORA critical ICT service, or if you lack an active SOC 2 Type II / ISO 27001 report, skip negotiation and complete the full SIG Core workbook directly. You can also check whether the buyer accepts{" "}
              <Link
                href="/resources/caiq-v4-guide"
                className="text-[#28664A] font-medium underline underline-offset-2"
              >
                CSA CAIQ v4
              </Link>{" "}
              as a cloud-native alternative for SaaS reviews.
            </div>
          </section>

          {/* Angle 2: Multi-Tab Macro-Breakage Diagnosis */}
          <section className="bg-[#EBF3EF]/40 rounded-xl border border-[#C2DDD0] p-6 sm:p-8 mb-12 space-y-5">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#074E34] flex items-center gap-2">
              <FileSpreadsheet className="w-6 h-6 text-[#28664A]" />
              Multi-Tab Macro-Breakage Diagnosis in Shared Assessments .xlsx Workbooks
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19] leading-relaxed">
              Shared Assessments distributes both SIG Core and SIG Lite as heavily engineered Microsoft Excel workbooks (`.xlsx` and `.xlsm`). Unlike flat question lists, SIG workbooks wire together hidden lookup sheets, dropdown data validation (`&lt;dataValidations&gt;`), conditional speed up rules, and cross-tab `COUNTIF`/`SUMPRODUCT` scoring matrices.
            </p>
            <p className="text-sm text-[#1A1C19] leading-relaxed">
              Standard AI chat copy-pasting, or naive Python scripts that overwrite sheets with `pandas.to_excel()`, strips XML validation rules and corrupts the buyer&apos;s automated VRM ingestion pipeline. Below are the three exact failure modes security engineers hit when editing SIG files:
            </p>

            <div className="overflow-x-auto my-6 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Failure Symptom
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Excel / XML Root Cause
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Engineering Prevention Rule
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MACRO_BREAKAGE_MODES.map((mode) => (
                    <tr key={mode.symptom}>
                      <td className="p-3.5 text-sm font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        <span className="inline-flex items-start gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                          {mode.symptom}
                        </span>
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {mode.rootCause}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {mode.prevention}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white rounded-xl border border-[#E7E5DE] p-5 space-y-3">
              <h3 className="font-sans text-base font-semibold text-[#1A1C19] flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#28664A]" />
                How Security Review Ready Automates SIG Without Breaking Formulas
              </h3>
              <p className="text-sm text-[#566155] leading-relaxed">
                <strong>Security Review Ready</strong> parses the original Shared Assessments workbook structure, locks every formula cell, hidden validation tab, and conditional macro, and writes verified answers exclusively into target response and comment cells. Every answer is grounded in your uploaded SOC 2 Type II report, ISO policies, and architecture docs with exact document and page/paragraph citations, turning an 80-hour SIG Core slog into a sub-2-hour engineering review.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#074E34]">
                <Link
                  href="/resources/templates/sig-lite-questionnaire-spreadsheet"
                  className="flex items-center gap-1 hover:underline"
                >
                  SIG Lite spreadsheet template <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/resources/caiq-v4-guide"
                  className="flex items-center gap-1 hover:underline"
                >
                  View CSA CAIQ v4 guide <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/resources/due-diligence-questionnaire-checklist"
                  className="flex items-center gap-1 hover:underline"
                >
                  Due diligence checklist <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/resources/best-security-questionnaire-automation-software"
                  className="flex items-center gap-1 hover:underline"
                >
                  Compare automation software <ArrowRight className="w-3.5 h-3.5" />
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
                  What is the difference between Full SIG and SIG Lite?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  The Standardized Information Gathering (SIG) questionnaire created by Shared Assessments exists in two primary formats: SIG Core (Full), containing 850+ in-depth questions across 19 risk domains for critical Tier-1 suppliers handling sensitive PII or financial data, and SIG Lite, condensed into roughly 125–150 core questions for faster Tier-2 SaaS screening.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Can a B2B SaaS company submit SIG Lite instead of Full SIG?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Yes, in most non-regulated SaaS procurements. Unless your product directly processes payment cardholder data (PCI DSS), clinical PHI (HIPAA), or connects directly to the buyer&apos;s internal corporate network, procurement teams frequently accept a completed SIG Lite paired with a current SOC 2 Type II report and penetration test summary.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Who owns and maintains the SIG questionnaire?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  The SIG assessment is developed, updated, and published annually by Shared Assessments, a global member organization specializing in third-party risk management (TPRM) and regulatory alignment.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  How long does it take to fill out a Full SIG manually vs automated?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Manually completing SIG Lite takes 10–18 engineering hours, whereas Full SIG routinely burns 40–80 hours across security, DevOps, and legal teams. With macro-safe automated citation mapping through Security Review Ready, SIG workbooks are completed with exact evidence references in under 2 hours.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  How does SIG compare to CSA CAIQ v4?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Shared Assessments SIG is a cross-industry third-party risk framework favored by banks, insurers, and healthcare enterprises. CSA CAIQ v4 is maintained by the Cloud Security Alliance specifically for cloud and SaaS architectures. SIG includes deeper corporate governance, physical operations, and DORA/fourth-party oversight questions.
                </p>
              </div>
            </div>
          </section>

          {/* Inline CTA Form */}
          <InlineCta
            source="SIG vs SIG Lite Guide"
            badge="Free SIG Evaluation"
            heading="Automate Your SIG or SIG Lite Workbook"
            description="Whether you are facing 125 questions or 850+ rows, Security Review Ready preserves your Excel macros and auto-fills responses with exact paragraph citations from your verified documentation."
            buttonText="Automate My SIG Review Free"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
