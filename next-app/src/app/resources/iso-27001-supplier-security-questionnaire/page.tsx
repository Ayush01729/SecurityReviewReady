import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  FileText,
  HelpCircle,
  BookOpen,
  AlertTriangle,
  ShieldCheck,
  Scale,
  Cloud,
} from "lucide-react";

export const metadata: Metadata = {
  title: "ISO 27001 Supplier Questionnaire [2027]: A.5.19-23",
  description:
    "Copy 25 ISO/IEC 27001:2022 supplier security questionnaire items mapped to Annex A controls 5.19 to 5.23, SoA evidence, and cloud exit checks.",
  alternates: {
    canonical: "/resources/iso-27001-supplier-security-questionnaire",
  },
  openGraph: {
    title: "ISO 27001 Supplier Questionnaire [2027]: A.5.19-23",
    description:
      "Copy 25 ISO/IEC 27001:2022 supplier security questionnaire items mapped to Annex A controls 5.19 to 5.23, SoA evidence, and cloud exit checks.",
    url: "https://securityreviewready.com/resources/iso-27001-supplier-security-questionnaire",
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
      name: "ISO 27001 Supplier Security Questionnaire",
      item: "https://securityreviewready.com/resources/iso-27001-supplier-security-questionnaire",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "ISO 27001 Supplier Questionnaire [2027]: A.5.19-23",
  description:
    "Copy 25 ISO/IEC 27001:2022 supplier security questionnaire items mapped to Annex A controls 5.19 to 5.23, SoA evidence, and cloud exit checks.",
  author: {
    "@type": "Person",
    name: "Security Review Ready Team",
    url: "https://securityreviewready.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Security Review Ready",
    url: "https://securityreviewready.com",
    logo: {
      "@type": "ImageObject",
      url: "https://securityreviewready.com/icon.svg",
    },
  },
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  mainEntityOfPage:
    "https://securityreviewready.com/resources/iso-27001-supplier-security-questionnaire",
};

const FAQS = [
  {
    q: "Which ISO/IEC 27001:2022 controls apply to supplier security questionnaires?",
    a: "Supplier and cloud supply-chain checks sit under Annex A controls 5.19 through 5.23: supplier relationships (A.5.19), contract agreements (A.5.20), ICT supply chain (A.5.21), monitoring and change management (A.5.22), and cloud services including exit planning (A.5.23).",
  },
  {
    q: "Do we need an ISO 27001 certificate to pass a buyer's ISO 27001 supplier questionnaire?",
    a: "Not always. Many buyers accept a current SOC 2 Type II report paired with supporting policies, a signed DPA, and a documented cloud exit plan. Regulated European or public-sector buyers may still require accredited ISO/IEC 27001:2022 certification.",
  },
  {
    q: "Why do buyers ask for our Statement of Applicability (SoA)?",
    a: "The certificate shows only scope and dates. The SoA lists which of the 93 Annex A controls are included or excluded, with justification and status, so buyers can confirm supplier and cloud controls apply to the product they buy.",
  },
  {
    q: "What is a combined SOC 2 ISO 27001 trust questionnaire?",
    a: "It merges AICPA Trust Services Criteria questions and ISO/IEC 27001:2022 Annex A items into one workbook. Buyers use it when accepting either report while still asking for ISO-specific artifacts like the SoA and cloud exit SLAs.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const CONTROL_BREAKDOWN = [
  {
    id: "A.5.19",
    name: "Information security in supplier relationships",
    intent: "Run risk-based onboarding checks before granting data access.",
    checks: "Tiering, vendor inventory, baseline controls, named owners.",
    proof: "Supplier Security Policy, Tiering Matrix, Vendor Register.",
  },
  {
    id: "A.5.20",
    name: "Addressing information security within supplier agreements",
    intent: "Put enforceable security obligations and audit rights in contracts.",
    checks: "Breach SLA, audit rights, sub-processor approval, termination.",
    proof: "MSA security addendum, signed DPA, SLA schedule.",
  },
  {
    id: "A.5.21",
    name: "Managing information security in the ICT supply chain",
    intent: "Track risks in software dependencies and fourth-party providers.",
    checks: "SBOM, signed artifacts, upstream patching, concentration risk.",
    proof: "Secure SDLC Policy, SBOM, sub-processor list, CI signing logs.",
  },
  {
    id: "A.5.22",
    name: "Monitoring, review and change management of supplier services",
    intent: "Keep supplier controls current and vet material service changes.",
    checks: "Annual reviews, SLA tracking, change notices, exception follow-up.",
    proof: "Vendor review log, bridge letter, change-notice SOP.",
  },
  {
    id: "A.5.23",
    name: "Information security for use of cloud services",
    intent: "Govern cloud acquisition, configuration, residency, and exit.",
    checks: "Shared responsibility, tenant isolation, export format, deletion SLA.",
    proof: "Cloud Security Policy, SoA A.5.23 row, Cloud Exit Plan.",
  },
];

const QUESTIONS = [
  // A.5.19
  {
    id: "SUP-01",
    control: "A.5.19",
    question:
      "Do you keep an inventory of suppliers that access customer data, with assigned internal owners?",
    proof: "Vendor Register export, Supplier Security Policy.",
  },
  {
    id: "SUP-02",
    control: "A.5.19",
    question:
      "How do you tier suppliers by risk (data sensitivity, access level, uptime impact) before onboarding?",
    proof: "Vendor Tiering Matrix, SoA A.5.19 row.",
  },
  {
    id: "SUP-03",
    control: "A.5.19",
    question:
      "What minimum security evidence must a critical supplier pass before getting production access?",
    proof: "Onboarding checklist, sample due-diligence packet.",
  },
  {
    id: "SUP-04",
    control: "A.5.19",
    question:
      "Are supplier staff limited to least-privilege, time-bound access with MFA enforced?",
    proof: "Access Control Policy, IAM config excerpt.",
  },
  {
    id: "SUP-05",
    control: "A.5.19",
    question:
      "Do you hold an active ISO/IEC 27001:2022 certificate, and which products and entities are in scope?",
    proof: "ISO 27001:2022 certificate PDF, matching SoA.",
  },
  // A.5.20
  {
    id: "SUP-06",
    control: "A.5.20",
    question:
      "Do supplier contracts and DPAs require sub-processors to match your customer security commitments?",
    proof: "DPA flow-down clause, MSA security addendum.",
  },
  {
    id: "SUP-07",
    control: "A.5.20",
    question:
      "Within how many hours must you notify customers of a confirmed data breach, and is it contractual?",
    proof: "DPA breach clause (24 to 72 hrs), IR Policy.",
  },
  {
    id: "SUP-08",
    control: "A.5.20",
    question:
      "Do contracts grant a right to audit or accept independent ISO 27001 / SOC 2 Type II reports?",
    proof: "MSA audit-rights clause, current report summary.",
  },
  {
    id: "SUP-09",
    control: "A.5.20",
    question:
      "Are confidentiality, data-use limits (including AI training opt-out), and IP rules signed pre-access?",
    proof: "Signed NDA, DPA purpose-limitation clause.",
  },
  {
    id: "SUP-10",
    control: "A.5.20",
    question:
      "How much advance notice do customers receive before you add or replace a sub-processor?",
    proof: "DPA sub-processor notice and objection clause.",
  },
  // A.5.21
  {
    id: "SUP-11",
    control: "A.5.21",
    question:
      "Do you publish a current sub-processor list with each provider's hosting region and function?",
    proof: "Trust Center sub-processor URL or dated PDF.",
  },
  {
    id: "SUP-12",
    control: "A.5.21",
    question:
      "Do you generate and retain a Software Bill of Materials (SBOM) for production releases?",
    proof: "CycloneDX/SPDX SBOM sample, SDLC Policy.",
  },
  {
    id: "SUP-13",
    control: "A.5.21",
    question:
      "How do you verify the integrity of third-party packages, container images, and vendor updates?",
    proof: "CI/CD signing/checksum config, SCA gating logs.",
  },
  {
    id: "SUP-14",
    control: "A.5.21",
    question:
      "What is your patch SLA when a critical vulnerability (CVSS 9.0+) affects an upstream component?",
    proof: "Vulnerability Management Policy, patch ticket sample.",
  },
  {
    id: "SUP-15",
    control: "A.5.21",
    question:
      "How do you check whether critical suppliers share single-region or single-vendor ICT dependencies?",
    proof: "Fourth-party review notes, BCP/DR risk log.",
  },
  // A.5.22
  {
    id: "SUP-16",
    control: "A.5.22",
    question:
      "How often do you reassess critical suppliers, and who signs off on each review?",
    proof: "Annual review schedule, redacted sign-off log.",
  },
  {
    id: "SUP-17",
    control: "A.5.22",
    question:
      "Do you track supplier SLA performance, incidents, and open audit exceptions centrally?",
    proof: "Vendor dashboard export or Risk Register extract.",
  },
  {
    id: "SUP-18",
    control: "A.5.22",
    question:
      "How are supplier region, architecture, encryption, or sub-processor changes approved pre-rollout?",
    proof: "Supplier Change SOP, sample impact memo.",
  },
  {
    id: "SUP-19",
    control: "A.5.22",
    question:
      "How do you track remediation when a supplier's ISO 27001 or SOC 2 audit flags an exception?",
    proof: "Corrective Action Request SOP, open ticket.",
  },
  {
    id: "SUP-20",
    control: "A.5.22",
    question:
      "How fast do you revoke supplier API keys, SSO links, VPNs, and service accounts at offboarding?",
    proof: "Offboarding checklist, timestamped revocation log.",
  },
  // A.5.23
  {
    id: "SUP-21",
    control: "A.5.23",
    question:
      "Do you document a shared responsibility matrix separating cloud provider and SaaS app controls?",
    proof: "Shared Responsibility Matrix, SoA A.5.23 row.",
  },
  {
    id: "SUP-22",
    control: "A.5.23",
    question:
      "Which cloud regions store production data and backups, and can buyers lock EU or US residency?",
    proof: "Data Flow Diagram, hosting addendum.",
  },
  {
    id: "SUP-23",
    control: "A.5.23",
    question:
      "How is tenant data isolated, and do you use vendor-managed KMS or customer-managed keys?",
    proof: "Cloud Security Policy, KMS architecture note.",
  },
  {
    id: "SUP-24",
    control: "A.5.23",
    question:
      "What is your cloud exit plan, covering export formats, transition window, and support terms?",
    proof: "Cloud Exit Plan, DPA data-portability clause.",
  },
  {
    id: "SUP-25",
    control: "A.5.23",
    question:
      "Within how many days after termination do you purge live and backup data with written proof?",
    proof: "Retention Policy, Destruction Certificate template.",
  },
];

const SOC2_VS_ISO = [
  {
    area: "Vendor onboarding & tiering",
    soc2: "Covered under CC9.2 (vendor and business partner risk assessment).",
    isoExtra: "Expects explicit A.5.19 control mapping inside the Statement of Applicability (SoA).",
  },
  {
    area: "Contractual SLAs & audit rights",
    soc2: "Not tested in detail inside standard Section IV narratives.",
    isoExtra: "A.5.20 requests exact DPA clauses for breach notice, flow-down rules, and right to audit.",
  },
  {
    area: "ICT dependencies & SBOM",
    soc2: "Subservice carve-outs appear in Section III, rarely down to library SBOMs.",
    isoExtra: "A.5.21 checks software signing, dependency scanning, and fourth-party concentration risk.",
  },
  {
    area: "Ongoing reviews & change control",
    soc2: "CC9.2 and CC8.1 cover periodic review and internal changes.",
    isoExtra: "A.5.22 asks for dated supplier review logs and upstream change-impact approvals.",
  },
  {
    area: "Cloud exit & data export SLA",
    soc2: "C1.2 covers disposal; exit portability is usually out of scope.",
    isoExtra: "A.5.23 explicitly asks for export formats, transition window, and backup deletion timelines.",
  },
];

const RELATED_GUIDES = [
  {
    href: "/resources/soc-2-security-questionnaire",
    label: "SOC 2 Security Questionnaire",
    desc: "Map CC1 to CC9 controls, copy sample answers, and cite report Sections I through IV.",
  },
  {
    href: "/resources/nist-vendor-risk-assessment-questionnaire",
    label: "NIST Vendor Risk Assessment Questionnaire",
    desc: "Align supplier questionnaires to NIST SP 800-161 and CSF supply-chain tiers.",
  },
  {
    href: "/resources/vendor-security-alliance-vsa-questionnaire",
    label: "Vendor Security Alliance (VSA) Questionnaire",
    desc: "Answer VSA-Core and VSA-Full rows fast with mapped policy and audit citations.",
  },
  {
    href: "/resources/third-party-risk-assessment-questionnaire",
    label: "Third-Party Risk Assessment Questionnaire",
    desc: "Full TPRM scoping framework across Tier 1 to Tier 3 vendors and regulatory drivers.",
  },
  {
    href: "/resources/cloud-security-questionnaire-saas-guide",
    label: "Cloud Security Questionnaire SaaS Guide",
    desc: "Document shared responsibility, tenant isolation, and cloud infrastructure proof.",
  },
  {
    href: "/demo",
    label: "See Security Review Ready Demo",
    desc: "Watch a real customer spreadsheet auto-filled with verified policy and SoA citations.",
  },
];

export default function Iso27001SupplierSecurityQuestionnairePage() {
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
        <article className="max-w-[920px] mx-auto px-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-mono text-[#566155]"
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
              ISO 27001 Supplier Security Questionnaire
            </span>
          </nav>

          {/* Header with Direct Answer in P1 and P2 */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                ISO/IEC 27001:2022
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                10 min read
              </span>
              <span>Updated December 26, 2026</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-4">
              ISO 27001 Supplier Security Questionnaire: 25 Copyable Questions (A.5.19 to A.5.23)
            </h1>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed mb-4">
              ISO/IEC 27001:2022 groups all supplier and cloud supply-chain
              requirements under Annex A organizational controls{" "}
              <strong className="text-[#1A1C19]">5.19 through 5.23</strong>. An{" "}
              <strong className="text-[#1A1C19]">
                ISO 27001 supplier questionnaire
              </strong>{" "}
              checks whether a vendor fulfills those five controls before
              handling customer data, rather than relying on a standalone
              certificate PDF.
            </p>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed">
              Auditors expect buyers to vet vendors before onboarding, embed
              security SLAs in contracts, track fourth-party ICT dependencies,
              monitor suppliers annually, and document cloud offboarding and
              exit plans. Copy the 5-control breakdown and 25 ready-to-use
              questions below to send, answer, or pass any supplier review or
              combined{" "}
              <strong className="text-[#1A1C19]">
                SOC 2 ISO 27001 trust questionnaire
              </strong>
              .
            </p>
          </header>

          {/* TL;DR Summary Box */}
          <section className="bg-[#EBF3EF]/60 p-6 rounded-xl border border-[#C2DDD0] shadow-sm mb-10">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#074E34] font-semibold mb-2">
              Quick Reference: What Auditors Check First
            </h2>
            <ul className="text-xs sm:text-sm text-[#566155] space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Five exact controls:</strong>{" "}
                  ISO/IEC 27001:2022 consolidates the older 2013 A.15 section
                  into A.5.19, A.5.20, A.5.21, A.5.22, and adds A.5.23 for cloud
                  services.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Proof beats yes/no answers:</strong>{" "}
                  Pair every row with Statement of Applicability (SoA) lines,
                  DPA clause numbers, or dated policy references.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Cloud exit is mandatory:</strong>{" "}
                  Under A.5.23, procurement teams reject generic &ldquo;we delete
                  data&rdquo; notes that omit export formats and backup timelines.
                </span>
              </li>
            </ul>
          </section>

          <ArticleVisual
            src="/images/cloud-shared-responsibility-matrix.svg"
            width={1040}
            height={375}
            alt="Cloud service security and exit controls mapped to ISO 27001 Annex A.5.23"
            caption="Figure 1: Scoping ISO 27001:2022 Annex A.5.23 responsibilities across cloud infrastructure and SaaS application controls."
          />

          {/* Section 1: 5-Control Breakdown Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              ISO/IEC 27001:2022 Annex A.5.19 to A.5.23 Control Breakdown
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-5">
              Before copying individual spreadsheet rows, map your questionnaire
              to the five organizational controls in ISO/IEC 27001:2022. Note
              that A.5.23 is new in the 2022 revision and accounts for most
              follow-up questions sent to SaaS providers.
            </p>
            <div className="overflow-x-auto bg-white rounded-xl border border-[#E7E5DE] shadow-sm">
              <table className="w-full border-collapse min-w-[680px]">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-24">
                      Control
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-56">
                      Annex A Title
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Core Buyer Check
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-52">
                      Primary Evidence
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CONTROL_BREAKDOWN.map((row) => (
                    <tr key={row.id}>
                      <td className="p-3.5 text-sm font-mono font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top">
                        {row.id}
                      </td>
                      <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top leading-snug">
                        {row.name}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                        <span className="text-[#1A1C19] block mb-1">
                          {row.intent}
                        </span>
                        <span className="text-xs">{row.checks}</span>
                      </td>
                      <td className="p-3.5 text-xs text-[#566155] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                        {row.proof}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: 25-Question Copyable Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              25-Question Copyable ISO 27001 Supplier Security Questionnaire
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-5">
              Copy this table directly into Excel, Google Sheets, or your GRC
              portal. Each Annex A control has five direct questions paired with
              the exact artifact reviewers expect. If you also assess vendors
              against US federal guidelines, compare these rows against our{" "}
              <Link
                href="/resources/nist-vendor-risk-assessment-questionnaire"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                NIST vendor risk assessment questionnaire
              </Link>
              .
            </p>
            <div className="overflow-x-auto bg-white rounded-xl border border-[#E7E5DE] shadow-sm">
              <table className="w-full border-collapse min-w-[720px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-24">
                      ID
                    </th>
                    <th className="text-left p-3 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-28">
                      Annex A Control
                    </th>
                    <th className="text-left p-3 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Supplier Question
                    </th>
                    <th className="text-left p-3 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-56">
                      Required Proof (SoA / DPA / Policy)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {QUESTIONS.map((item) => (
                    <tr key={item.id}>
                      <td className="p-3 text-xs font-mono font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {item.id}
                      </td>
                      <td className="p-3 text-xs font-mono text-[#074E34] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {item.control}
                      </td>
                      <td className="p-3 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                        {item.question}
                      </td>
                      <td className="p-3 text-xs text-[#566155] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                        {item.proof}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <ArticleVisual
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="ISO 27001 Statement of Applicability and policy citation matched to supplier questionnaire row"
            caption="Figure 2: Pulling exact Statement of Applicability (SoA) and DPA clauses into supplier assessments."
          />

          {/* Section 3: SOC 2 Report Overlap */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              How to Pass an ISO 27001 Supplier Questionnaire Using a SOC 2 Report
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Many US SaaS teams receive an ISO 27001 supplier spreadsheet
              before earning ISO certification. Your SOC 2 Type II report covers
              most operational items, especially access control, monitoring, and
              vendor risk under CC9.2. See our{" "}
              <Link
                href="/resources/soc-2-security-questionnaire"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                SOC 2 security questionnaire guide
              </Link>{" "}
              for exact Section III and Section IV citations.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-5">
              Where buyers send a combined{" "}
              <strong className="text-[#1A1C19]">
                SOC 2 ISO 27001 trust questionnaire
              </strong>
, SOC 2 alone leaves predictable gaps. Prepare the extra ISO
              artifacts below so procurement does not bounce your workbook back
              for a second round.
            </p>

            <div className="overflow-x-auto bg-white rounded-xl border border-[#E7E5DE] shadow-sm mb-5">
              <table className="w-full border-collapse min-w-[640px]">
                <thead>
                  <tr>
                    <th className="text-left p-3 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-48">
                      Assessment Area
                    </th>
                    <th className="text-left p-3 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      What SOC 2 Covers
                    </th>
                    <th className="text-left p-3 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Extra ISO 27001 Items Buyers Ask For
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SOC2_VS_ISO.map((row) => (
                    <tr key={row.area}>
                      <td className="p-3 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.area}
                      </td>
                      <td className="p-3 text-xs sm:text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                        {row.soc2}
                      </td>
                      <td className="p-3 text-xs sm:text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                        {row.isoExtra}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl border border-[#E7E5DE]">
                <h3 className="text-sm font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#28664A]" />
                  SoA Equivalent
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  If you lack a formal SoA, attach a short control-mapping table
                  linking ISO A.5.19 to A.5.23 to your SOC 2 CC IDs and internal
                  policy document numbers.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E7E5DE]">
                <h3 className="text-sm font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <Cloud className="w-4 h-4 text-[#28664A]" />
                  Cloud Exit SLA
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  State exact export formats (JSON, CSV, SQL dump), the number
                  of post-termination retrieval days, and backup purge timing.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E7E5DE]">
                <h3 className="text-sm font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#28664A]" />
                  Right-to-Audit Clause
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Point directly to your MSA or DPA wording explaining how
                  buyers inspect audit reports or schedule scoped follow-ups.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Common Rejection Triggers */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Four Mistakes That Delay ISO 27001 Supplier Sign-Off
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Security reviewers rarely stall a deal over minor formatting
              quirks. They pause approval when answers omit verifiable scope or
              contradict attached legal terms.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE]">
                <h3 className="text-sm font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#28664A]" />
                  1. Sending an ISO Certificate Without the SoA
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  A certificate hides which Annex A controls were excluded.
                  Always include the versioned Statement of Applicability date
                  and confirm the sold SaaS product is inside the certified
                  boundary.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE]">
                <h3 className="text-sm font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#28664A]" />
                  2. Marking &ldquo;Not Applicable&rdquo; on Cloud Exit
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Every multi-tenant SaaS vendor stores customer records in
                  cloud infrastructure. Pair A.5.23 answers with your Cloud Exit
                  Plan and{" "}
                  <Link
                    href="/resources/cloud-security-questionnaire-saas-guide"
                    className="text-[#28664A] underline underline-offset-2 hover:text-[#074E34]"
                  >
                    cloud security questionnaire evidence
                  </Link>
                  .
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE]">
                <h3 className="text-sm font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#28664A]" />
                  3. Outdated Sub-Processor Lists
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  If your questionnaire says AWS us-east-1 only, while your DPA
                  lists EU hosting or an unannounced LLM vendor, legal flags a
                  mismatch under A.5.20 and A.5.21.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE]">
                <h3 className="text-sm font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#28664A]" />
                  4. Unverified Free-Text Promises
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Sales-written claims like &ldquo;24-hour breach notice&rdquo;
                  create legal risk if your DPA guarantees 72 hours. Pull notice
                  timelines straight from the executed DPA or IR Policy.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5: Practical Automation & Pricing */}
          <section className="bg-[#EBF3EF]/50 rounded-xl border border-[#C2DDD0] p-6 sm:p-8 mb-12 space-y-4">
            <h2 className="font-sans text-2xl font-semibold text-[#074E34] flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#28664A]" />
              Complete Supplier Spreadsheets With Source Citations
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19] leading-relaxed">
              Answering 25 Annex A rows is manageable once; answering custom
              200-row Excel workbooks that mix ISO 27001, SOC 2, and{" "}
              <Link
                href="/resources/vendor-security-alliance-vsa-questionnaire"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                VSA questionnaire
              </Link>{" "}
              tabs drains engineering hours. Security Review Ready indexes your
              SoA, ISO 27001 certificate, SOC 2 report, DPA, and policies, then
              writes row-level answers with exact document names and page
              citations while keeping spreadsheet formulas intact.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed">
              You can test it with a <strong className="text-[#1A1C19]">$0 free 24-hour pilot</strong>{" "}
              on 1 real customer questionnaire (up to 300 rows). Paid plans start
              at <strong className="text-[#1A1C19]">$100/month for small teams</strong>{" "}
              and are customizable based on team size, with zero annual lock-in.
              Want to inspect citation output before uploading?{" "}
              <Link
                href="/demo"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                Watch the interactive product demo
              </Link>{" "}
              or review our{" "}
              <Link
                href="/resources/third-party-risk-assessment-questionnaire"
                className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
              >
                third-party risk assessment guide
              </Link>
              .
            </p>
          </section>

          {/* Section 6: FAQs */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-12 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-6 text-sm">
              {FAQS.map((item, idx) => (
                <div
                  key={item.q}
                  className={
                    idx < FAQS.length - 1
                      ? "border-b border-[#E7E5DE]/60 pb-5"
                      : ""
                  }
                >
                  <h3 className="font-semibold text-[#1A1C19] mb-2">
                    {item.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 7: Related Guides */}
          <section className="mb-12">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4">
              Related Security Questionnaire Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RELATED_GUIDES.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="flex items-start gap-3 p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group"
                >
                  <BookOpen className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#1A1C19] group-hover:text-[#074E34] transition-colors flex items-center justify-between gap-2">
                      <span>{guide.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#28664A] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </p>
                    <p className="text-xs text-[#566155] mt-1 leading-relaxed">
                      {guide.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            source="ISO 27001 Supplier Security Questionnaire"
            badge="Free 24-Hour Pilot (Up to 300 Rows)"
            heading="Map Your SoA and Policies to Any Supplier Spreadsheet"
            description="Send one real customer questionnaire with your ISO 27001 SoA, SOC 2 report, or DPA. Security Review Ready returns verified answers and page citations within 24 hours at $0."
            buttonText="Start Free 24-Hour Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
