import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  Clock,
  ArrowRight,
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Cpu,
  Scale,
} from "lucide-react";

export const metadata: Metadata = {
  title: "VSA Questionnaire Guide [2027]: Core vs Full + Q&As",
  description:
    "Complete Vendor Security Alliance (VSA) questionnaire guide: VSA-Core (122 Qs) vs VSA-Full (278 Qs), 21 sections, sample answers, and automation.",
  alternates: {
    canonical: "/resources/vendor-security-alliance-vsa-questionnaire",
  },
  openGraph: {
    title: "VSA Questionnaire Guide [2027]: Core vs Full + Q&As",
    description:
      "Complete Vendor Security Alliance (VSA) questionnaire guide: VSA-Core (122 Qs) vs VSA-Full (278 Qs), 21 sections, sample answers, and automation.",
    url: "https://securityreviewready.com/resources/vendor-security-alliance-vsa-questionnaire",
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
      name: "VSA Questionnaire Guide",
      item: "https://securityreviewready.com/resources/vendor-security-alliance-vsa-questionnaire",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "VSA Questionnaire Guide [2027]: Core vs Full + Q&As",
  description:
    "Complete Vendor Security Alliance (VSA) questionnaire guide: VSA-Core (122 Qs) vs VSA-Full (278 Qs), 21 sections, sample answers, and automation.",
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
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  mainEntityOfPage:
    "https://securityreviewready.com/resources/vendor-security-alliance-vsa-questionnaire",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many questions are in VSA-Core vs VSA-Full?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "VSA-Core includes up to 122 questions across 21 sections for baseline screening of lower-risk vendors. VSA-Full includes up to 278 questions across the same 21 sections, and every VSA-Core question appears word-for-word inside VSA-Full.",
      },
    },
    {
      "@type": "Question",
      name: "Is the Vendor Security Alliance questionnaire free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The Vendor Security Alliance maintains VSAQ as a free, standardized third-party risk questionnaire so buyers and suppliers can reuse consistent security assessments without licensing fees.",
      },
    },
    {
      "@type": "Question",
      name: "Can I answer a VSA questionnaire using my SOC 2 Type II or ISO 27001 report?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Core governance, access control, encryption, vulnerability management, and incident response sections map directly to SOC 2 Trust Services Criteria and ISO/IEC 27001 Annex A controls. You still need supplementary answers for product-specific privacy, AI training policies, and sub-processor details.",
      },
    },
    {
      "@type": "Question",
      name: "Why should I check the VSA edition year before starting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Older VSAQ spreadsheets used fewer top-level tabs and lacked dedicated AI governance, operational resilience, and multi-region privacy modules. Reusing answers from an outdated edition causes misaligned rows, broken dropdown validations, and avoidable buyer follow-ups.",
      },
    },
    {
      "@type": "Question",
      name: "How much does Security Review Ready cost for VSA questionnaires?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Security Review Ready offers a $0 free 24-hour pilot on 1 real customer questionnaire up to 300 rows, which covers both VSA-Core (122 questions) and VSA-Full (278 questions). Paid plans start at $100/month for small teams and are customizable based on team size, with zero annual lock-in.",
      },
    },
  ],
};

const CORE_VS_FULL_ROWS = [
  {
    factor: "Question count",
    core: "Up to 122 questions",
    full: "Up to 278 questions",
  },
  {
    factor: "Sections",
    core: "21 sections",
    full: "Same 21 sections (every Core question verbatim)",
  },
  {
    factor: "Supplier tier",
    core: "Lower-risk SaaS, startups, baseline screening",
    full: "Critical or high-risk vendors handling sensitive data",
  },
  {
    factor: "License cost",
    core: "Free (Vendor Security Alliance)",
    full: "Free (Vendor Security Alliance)",
  },
  {
    factor: "Upgrade path",
    core: "Start here; extend later without rework",
    full: "Full superset of Core",
  },
  {
    factor: "Key evidence",
    core: "SOC 2/ISO summary, DPA, sub-processor list",
    full: "Full SOC 2/ISO, pen test, DR logs, AI & privacy docs",
  },
  {
    factor: "SRR pilot fit",
    core: "Covered by $0 pilot (up to 300 rows)",
    full: "Covered by $0 pilot (up to 300 rows)",
  },
];

const VSA_SECTIONS = [
  {
    num: "01",
    name: "Service Overview & Scoping",
    tests: "Product scope, cloud host, data types processed.",
    artifact: "Architecture diagram & overview",
  },
  {
    num: "02",
    name: "Legal, Definitions & Attestations",
    tests: "Legal entity, active audits, report validity dates.",
    artifact: "SOC 2 Type II / ISO 27001 / CSA STAR",
  },
  {
    num: "03",
    name: "Data Inventory & Flows",
    tests: "Classification, storage regions, cross-border transfers, retention.",
    artifact: "Data flow map & retention schedule",
  },
  {
    num: "04",
    name: "Security Governance & Program",
    tests: "Executive owner, policy cadence, risk register.",
    artifact: "InfoSec Policy & risk register",
  },
  {
    num: "05",
    name: "Personnel Security & Training",
    tests: "Background checks, annual training, offboarding SLAs.",
    artifact: "HR screening & training logs",
  },
  {
    num: "06",
    name: "Identity & Access Management",
    tests: "SSO/MFA, RBAC, least privilege, access reviews, PAM.",
    artifact: "IAM policy & quarterly review log",
  },
  {
    num: "07",
    name: "Data Protection & Cryptography",
    tests: "Encryption in transit/rest, KMS rotation, data deletion.",
    artifact: "Encryption standard & KMS config",
  },
  {
    num: "08",
    name: "Infrastructure, Cloud & Tenant Isolation",
    tests: "Tenant separation, container hardening, env isolation.",
    artifact: "Cloud architecture & IaC baseline",
  },
  {
    num: "09",
    name: "Network Security & Endpoint Controls",
    tests: "WAF/firewall rules, VPC segmentation, disk encryption, EDR.",
    artifact: "Network diagram & MDM/EDR summary",
  },
  {
    num: "10",
    name: "Vulnerability Management & Security Testing",
    tests: "Scan cadence, external pen tests, patch SLAs.",
    artifact: "Pen test letter & patch SLA matrix",
  },
  {
    num: "11",
    name: "Secure Development & Software Supply Chain",
    tests: "Code review, SAST/SCA, build signing, SBOM support.",
    artifact: "SDLC policy & CI/CD gate logs",
  },
  {
    num: "12",
    name: "Detection, Incident Response & Notification",
    tests: "Logging, alerting, tabletop drills, breach SLA.",
    artifact: "IR Plan & DPA notification clause",
  },
  {
    num: "13",
    name: "Operational Resilience & Disaster Recovery",
    tests: "RTO/RPO, immutable backups, restore tests, ransomware prep.",
    artifact: "BC/DR plan & restore test report",
  },
  {
    num: "14",
    name: "Sub-processors, Fourth Parties & Exit",
    tests: "Vendor vetting, change notices, termination data export.",
    artifact: "Sub-processor list & exit procedure",
  },
  {
    num: "15",
    name: "Customer-Facing Application Controls",
    tests: "SAML SSO, audit logs, API auth, session timeouts.",
    artifact: "Product security doc & admin guide",
  },
  {
    num: "16",
    name: "AI: Customer Data & Model Training",
    tests: "Model training opt-outs, retention, ZDR contracts.",
    artifact: "AI data addendum & ZDR terms",
  },
  {
    num: "17",
    name: "AI: Governance & Oversight",
    tests: "AI risk reviews, feature inventory, human oversight.",
    artifact: "AI Governance Policy & inventory",
  },
  {
    num: "18",
    name: "AI: Security & Abuse Prevention",
    tests: "Prompt-injection defenses, output filters, agent permissions.",
    artifact: "AI threat model & eval summary",
  },
  {
    num: "19",
    name: "Privacy: Global Baseline",
    tests: "Processor roles, DSAR workflows, DPA availability.",
    artifact: "Signed DPA & DSAR runbook",
  },
  {
    num: "20",
    name: "Privacy: EU/EEA/UK (GDPR)",
    tests: "SCCs, transfer impact assessments, UK addendum.",
    artifact: "EU/UK GDPR addendum & TIA",
  },
  {
    num: "21",
    name: "Privacy: Regional Modules (US, India, Philippines)",
    tests: "CCPA/CPRA terms, US state laws, India DPDP, Philippines DPA.",
    artifact: "Regional privacy addendum",
  },
];

const SAMPLE_QA = [
  {
    id: "Q01",
    section: "Governance",
    citation: "SOC 2 CC1.2, CC2.1",
    question: "Are information security policies documented and reviewed annually?",
    answer:
      "Yes. Policies cover access, encryption, change control, and incident response. Leadership reviews and approves them annually with version history logged (SOC 2 CC1.2, CC2.1).",
  },
  {
    id: "Q02",
    section: "Certifications",
    citation: "SOC 2 Type II / ISO 27001",
    question: "Does production undergo an independent third-party audit?",
    answer:
      "Yes. An independent CPA firm audits production annually under SOC 2 Type II (Security, Availability, Confidentiality). Reports and bridge letters are shared under NDA.",
  },
  {
    id: "Q03",
    section: "Identity & Access",
    citation: "SOC 2 CC6.1",
    question: "Is MFA required for production and administrative access?",
    answer:
      "Yes. Phishing-resistant MFA is enforced via central SSO for workforce accounts, source control, cloud consoles, and production. Password-only access is disabled (SOC 2 CC6.1).",
  },
  {
    id: "Q04",
    section: "Access Reviews",
    citation: "SOC 2 CC6.2, CC6.3",
    question: "How do you enforce least privilege and handle offboarding?",
    answer:
      "RBAC requires owner approval before provisioning. Managers review production access quarterly, and IdP deactivation revokes active tokens immediately on departure (SOC 2 CC6.2, CC6.3).",
  },
  {
    id: "Q05",
    section: "Cryptography",
    citation: "SOC 2 CC6.6, CC6.7",
    question: "How is customer data encrypted in transit and at rest?",
    answer:
      "Transit uses TLS 1.2 or TLS 1.3 with strong ciphers; HTTP redirects to HTTPS. Data at rest uses AES-256 via cloud KMS with annual key rotation (SOC 2 CC6.6, CC6.7).",
  },
  {
    id: "Q06",
    section: "Tenant Isolation",
    citation: "SOC 2 CC6.6",
    question: "How do you prevent cross-tenant data access?",
    answer:
      "Queries and object paths enforce server-side tenant ID scoping tied to the authenticated session. Automated integration tests verify isolation before release (SOC 2 CC6.6).",
  },
  {
    id: "Q07",
    section: "Vulnerability Mgmt",
    citation: "SOC 2 CC7.1",
    question: "What are your scanning cadence and patch SLAs?",
    answer:
      "Container, OS, and dependency scans run on every build and weekly in production. SLAs: 24-72h critical, 7d high, 30d medium, 90d low (SOC 2 CC7.1).",
  },
  {
    id: "Q08",
    section: "Pen Testing",
    citation: "SOC 2 CC4.1, CC7.1",
    question: "Do you run external penetration tests?",
    answer:
      "Yes. An independent firm tests the web app and API annually and after major changes. Executive summaries listing remediation status are available under NDA (SOC 2 CC4.1).",
  },
  {
    id: "Q09",
    section: "Incident Response",
    citation: "SOC 2 CC7.3, CC7.4",
    question: "What is your breach notification SLA?",
    answer:
      "Our Incident Response Plan is tested via annual tabletop drills. Confirmed unauthorized disclosure of customer data triggers written notice within 48 hours per our DPA (SOC 2 CC7.3, CC7.4).",
  },
  {
    id: "Q10",
    section: "Resilience",
    citation: "SOC 2 A1.2, A1.3",
    question: "What are your RTO, RPO, and restore test cadence?",
    answer:
      "Immutable encrypted backups span separate availability zones. Targets are under 4h RTO and under 1h RPO, validated by quarterly staging restores (SOC 2 A1.2, A1.3).",
  },
  {
    id: "Q11",
    section: "Supply Chain",
    citation: "SOC 2 CC9.2",
    question: "How do you vet sub-processors and notify customers?",
    answer:
      "Sub-processors undergo SOC 2 or ISO 27001 review and sign DPAs before onboarding. We publish our vendor list with 30-day advance notice of additions (SOC 2 CC9.2).",
  },
  {
    id: "Q12",
    section: "AI & Privacy",
    citation: "DPA / AI Policy",
    question: "Is customer data used to train AI models?",
    answer:
      "No. Customer inputs and outputs never train foundation models or cross tenant boundaries. Optional LLM calls run under zero-data-retention (ZDR) terms per our AI addendum.",
  },
];

export default function VsaQuestionnaireGuidePage() {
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
            <span className="text-[#074E34] font-medium">
              VSA Questionnaire Guide
            </span>
          </nav>

          <header className="border-b border-[#E7E5DE] pb-8 mb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                Framework Guides
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                11 min read
              </span>
              <span>Updated December 26, 2026</span>
              <span>By Security Review Ready Team</span>
            </div>

            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-5">
              VSA Questionnaire Guide [2027]: Core vs Full + Q&amp;As
            </h1>

            <p className="text-base sm:text-lg text-[#1A1C19] leading-relaxed mb-4">
              The Vendor Security Alliance questionnaire (VSAQ) is a free,
              standardized third-party risk assessment maintained by the Vendor
              Security Alliance. It ships in two editions sharing the same 21
              sections: VSA-Core (up to 122 questions) for lower-risk suppliers,
              startups, or fast baseline screening, and VSA-Full (up to 278
              questions) for critical or high-risk vendors handling sensitive
              customer data. Every VSA-Core question appears word-for-word
              inside VSA-Full.
            </p>

            <p className="text-base text-[#566155] leading-relaxed">
              You do not need to draft answers from scratch. Map your{" "}
              <Link
                href="/resources/soc-2-security-questionnaire"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                SOC 2 Type II report
              </Link>
, ISO/IEC 27001 Statement of Applicability, or{" "}
              <Link
                href="/resources/caiq-v4-guide"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                CSA STAR (CAIQ v4)
              </Link>{" "}
              submission directly to the core technical sections, then layer in
              product-specific details for AI data handling, regional privacy,
              and sub-processors.
            </p>
          </header>

          <ArticleVisual
            src="/images/vendor-risk-tiering-tree.svg"
            width={1040}
            height={395}
            alt="Decision tree choosing between VSA-Core 122 questions and VSA-Full 278 questions by supplier risk tier"
            caption="Figure 1: Scoping Vendor Security Alliance Core vs Full editions based on data sensitivity and criticality."
          />

          <section className="bg-white p-6 sm:p-7 rounded-xl border border-[#E7E5DE] shadow-sm mb-12">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#074E34] font-semibold mb-2">
              Quick Mapping Strategy
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19] leading-relaxed mb-2">
              Pull three files before opening the workbook: your SOC 2 Type II
              report (or ISO 27001 SoA), DPA with sub-processor list, and pen
              test summary. SOC 2 CC6 to CC9 directly answer IAM, encryption,
              vulnerability, incident, and vendor rows.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed">
              ISO 27001 Annex A fills governance gaps, and CSA STAR (CAIQ v4)
              covers cloud shared responsibility. Write fresh answers only for
              AI data use, regional privacy flags, and custom SLAs.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <Scale className="w-6 h-6 text-[#28664A]" />
              VSA-Core vs VSA-Full Comparison
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Choosing the right edition saves days of back-and-forth with
              procurement. If a buyer sends VSA-Full for a low-risk, no-PII tool,
              ask whether VSA-Core paired with your SOC 2 report clears intake.
              Because VSA-Core sits verbatim inside VSA-Full, completing Core
              never creates wasted work if a deal expands later.
            </p>

            <div className="overflow-x-auto my-6 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Factor
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      VSA-Core
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      VSA-Full
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CORE_VS_FULL_ROWS.map((row) => (
                    <tr key={row.factor}>
                      <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.factor}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.core}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.full}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
              Need a structured spreadsheet baseline while waiting on a buyer
              portal invite? Check our{" "}
              <Link
                href="/resources/templates/vendor-security-questionnaire-excel"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                vendor security questionnaire Excel template
              </Link>{" "}
              or our broader{" "}
              <Link
                href="/resources/vendor-security-questionnaire-guide"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                vendor security questionnaire guide
              </Link>
              .
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <Layers className="w-6 h-6 text-[#28664A]" />
              The 21 Sections of VSA-Core and VSA-Full
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Both editions follow the same 21-section layout. Exact section
              labels can vary slightly across custom buyer copies, but the
              controls tested and expected evidence artifacts stay consistent.
              Use the table below to assign owners before filling out rows.
            </p>

            <div className="overflow-x-auto my-6 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Section
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      What Buyers Test
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Best Evidence Artifact
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {VSA_SECTIONS.map((sec) => (
                    <tr key={sec.num}>
                      <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        <span className="font-mono text-xs text-[#074E34] mr-1.5">
                          {sec.num}
                        </span>
                        {sec.name}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {sec.tests}
                      </td>
                      <td className="p-3.5 text-sm text-[#074E34] border-b border-[#E7E5DE]/60 align-top">
                        {sec.artifact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#28664A]" />
              Modern Additions: AI Governance, Resilience, and Regional Privacy
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Legacy VSAQ releases focused on baseline SaaS security: access
              control, encryption, patching, and policies. Current VSA editions
              expand into three areas where enterprise reviews stall most often.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-base font-semibold text-[#074E34] mb-2">
                  AI/ML Governance
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Expect explicit questions on training opt-outs, LLM ZDR
                  contracts, prompt-injection defenses, and AI agent
                  permissions.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-base font-semibold text-[#074E34] mb-2">
                  Operational Resilience
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Reviewers verify immutable backups, RTO/RPO targets, recent
                  restore test dates, and clean data-export exit plans.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-base font-semibold text-[#074E34] mb-2">
                  Multi-Region Privacy
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Privacy splits into a global baseline plus EU/EEA/UK, US
                  (CCPA/CPRA), India, and Philippines modules. Answer only
                  in-scope regions.
                </p>
              </div>
            </div>
          </section>

          <ArticleVisual
            src="/images/excel-formula-preservation.svg"
            width={1040}
            height={375}
            alt="VSA Excel spreadsheet columns preserving conditional dropdowns and evidence citation links"
            caption="Figure 2: Completing multi-tab VSA workbooks without breaking scoring logic or validation dropdowns."
          />

          <section className="bg-[#EBF3EF]/40 rounded-xl border border-[#C2DDD0] p-6 sm:p-8 mb-12 space-y-4">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#074E34] flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-[#28664A]" />
              The Version-Mismatch Pitfall (Confirm the Edition Year First)
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19] leading-relaxed">
              The costliest mistake happens before row one: pasting answers from
              an old VSAQ file into a newer buyer workbook without checking the
              edition year on the cover tab.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed">
              Legacy VSAQ versions had fewer sections and different conditional
              follow-ups. Reusing them shifts rows, skips AI and privacy items,
              and breaks Excel dropdowns (never put &quot;Yes - see SOC 2&quot;
              in a strict Yes/No cell). Keep exact enum values in answer cells
              and citations in the adjacent notes column.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              12 Realistic Sample VSA Questions and Audit-Proof Answers
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Lead with a direct status, state the concrete control or SLA, and
              cite the audit criterion. Adjust timelines and cloud specifics to
              match your real environment.
            </p>

            <div className="space-y-4">
              {SAMPLE_QA.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-5 rounded-xl border border-[#E7E5DE] shadow-sm"
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#EBF3EF] text-[#074E34]">
                      {item.id}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5DE] text-[#566155]">
                      {item.section}
                    </span>
                    <span className="font-mono text-[11px] text-[#28664A]">
                      {item.citation}
                    </span>
                  </div>
                  <h3 className="font-sans text-sm font-semibold text-[#1A1C19] mb-2">
                    {item.question}
                  </h3>
                  <p className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE] text-xs sm:text-sm text-[#1A1C19] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <Cpu className="w-6 h-6 text-[#28664A]" />
              Choosing Between VSA, SIG, and CAIQ v4 (Plus Pre-Flight Checks)
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              If a buyer lets you choose a standard questionnaire, pick the one
              that matches your product and their risk team. VSA works well for
              modern SaaS and startups needing clear AI and privacy coverage.
              For banking and heavily regulated enterprises, compare{" "}
              <Link
                href="/resources/sig-vs-sig-lite"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                SIG vs SIG Lite
              </Link>
              . For cloud-first infrastructure reviews tied to CSA STAR, use{" "}
              <Link
                href="/resources/caiq-v4-guide"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                CAIQ v4
              </Link>
              .
            </p>

            <ul className="space-y-2.5 text-sm text-[#566155] mb-6">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">
                    Match Core or Full to risk tier:
                  </strong>{" "}
                  push back politely with SOC 2 evidence when VSA-Full is sent
                  for a non-sensitive deployment.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">
                    Keep spreadsheet integrity intact:
                  </strong>{" "}
                  never delete rows, overwrite formulas, or break dropdown enums
                  when injecting answers.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">
                    Attach cited proof upfront:
                  </strong>{" "}
                  link each answer to the exact SOC 2 section, policy page, or
                  pen test letter to skip follow-up rounds.
                </span>
              </li>
            </ul>

            <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm text-[#1A1C19]">
                <strong className="block mb-1">
                  Transparent Pricing for VSA Automation
                </strong>
                <span className="text-[#566155]">
                  Run 1 real customer questionnaire (up to 300 rows, covering
                  both VSA-Core and VSA-Full) on our $0 free 24-hour pilot. Paid
                  plans start at $100/month for small teams and are customizable
                  based on team size, with zero annual lock-in.
                </span>
              </div>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#28664A] text-white text-xs font-medium whitespace-nowrap hover:bg-[#1B4D36] transition-colors"
              >
                See Interactive Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-12 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-5 text-sm">
              <div className="border-b border-[#E7E5DE]/60 pb-4">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5">
                  How many questions are in VSA-Core vs VSA-Full?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  VSA-Core includes up to 122 questions across 21 sections for
                  baseline screening of lower-risk vendors. VSA-Full includes up
                  to 278 questions across the same 21 sections, and every
                  VSA-Core question appears word-for-word inside VSA-Full.
                </p>
              </div>
              <div className="border-b border-[#E7E5DE]/60 pb-4">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5">
                  Is the Vendor Security Alliance questionnaire free to use?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Yes. The Vendor Security Alliance maintains VSAQ as a free,
                  standardized third-party risk questionnaire so buyers and
                  suppliers can reuse consistent security assessments without
                  licensing fees.
                </p>
              </div>
              <div className="border-b border-[#E7E5DE]/60 pb-4">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5">
                  Can I answer a VSA questionnaire using my SOC 2 Type II or ISO
                  27001 report?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Yes. Core governance, access control, encryption,
                  vulnerability management, and incident response sections map
                  directly to SOC 2 Trust Services Criteria and ISO/IEC 27001
                  Annex A controls. You still need supplementary answers for
                  product-specific privacy, AI training policies, and
                  sub-processor details.
                </p>
              </div>
              <div className="border-b border-[#E7E5DE]/60 pb-4">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5">
                  Why should I check the VSA edition year before starting?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Older VSAQ spreadsheets used fewer top-level tabs and lacked
                  dedicated AI governance, operational resilience, and
                  multi-region privacy modules. Reusing answers from an outdated
                  edition causes misaligned rows, broken dropdown validations,
                  and avoidable buyer follow-ups.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-1.5">
                  How much does Security Review Ready cost for VSA
                  questionnaires?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Security Review Ready offers a $0 free 24-hour pilot on 1 real
                  customer questionnaire up to 300 rows, which covers both
                  VSA-Core (122 questions) and VSA-Full (278 questions). Paid
                  plans start at $100/month for small teams and are customizable
                  based on team size, with zero annual lock-in.
                </p>
              </div>
            </div>
          </section>

          <InlineCta
            source="VSA Questionnaire Guide"
            badge="Free 24-Hour VSA Pilot"
            heading="Complete Your VSA-Core or VSA-Full Workbook With Citations"
            description="Both VSA-Core (122 questions) and VSA-Full (278 questions) fit inside our $0 free 24-hour pilot (up to 300 rows). Paid plans start at $100/month for small teams and scale to your team size with zero annual lock-in."
            buttonText="Run My VSA Free"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
