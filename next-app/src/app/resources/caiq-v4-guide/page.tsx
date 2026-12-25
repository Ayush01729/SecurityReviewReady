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
  HelpCircle,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "What is CAIQ v4? Complete Guide & Controls [2027]",
  description:
    "Complete CAIQ v4 guide covering all 261 CCM 4.0 controls across 17 domains, v3 vs v4 changes, sample answers, and automated citation workflows.",
  alternates: {
    canonical: "/resources/caiq-v4-guide",
  },
  openGraph: {
    title: "What is CAIQ v4? Complete Guide & Controls [2027]",
    description:
      "Complete CAIQ v4 guide covering all 261 CCM 4.0 controls across 17 domains, v3 vs v4 changes, sample answers, and automated citation workflows.",
    url: "https://securityreviewready.com/resources/caiq-v4-guide",
    siteName: "Security Review Ready",
    type: "article",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://securityreviewready.com",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Resources",
      "item": "https://securityreviewready.com/resources",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "CAIQ v4 Guide",
      "item": "https://securityreviewready.com/resources/caiq-v4-guide",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": "What is CAIQ v4? Complete Guide & Controls [2027]",
  "description":
    "Complete CAIQ v4 guide covering all 261 CCM 4.0 controls across 17 domains, v3 vs v4 changes, sample answers, and automated citation workflows.",
  "author": {
    "@type": "Person",
    "name": "Security Review Ready Team",
    "url": "https://securityreviewready.com",
  },
  "publisher": {
    "@type": "Organization",
    "name": "Security Review Ready",
    "url": "https://securityreviewready.com",
    "logo": "https://securityreviewready.com/icon.svg",
  },
  "datePublished": "2026-10-24T08:00:00+00:00",
  "dateModified": "2026-12-26T00:00:00Z",
  "mainEntityOfPage": "https://securityreviewready.com/resources/caiq-v4-guide",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the Cloud Security Alliance CAIQ v4?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Consensus Assessments Initiative Questionnaire v4 (CAIQ v4) is an industry-standard vendor assessment created by the Cloud Security Alliance (CSA). It provides a standardized set of 261 questions mapped directly to the Cloud Controls Matrix (CCM v4.0) to evaluate security posture across cloud service providers and SaaS platforms.",
      },
    },
    {
      "@type": "Question",
      "name": "Can CAIQ v4 questionnaire responses be automated?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Automated CAIQ solutions ingest your SOC 2 Type II report, ISO 27001 policies, and cloud architectural specs. Semantic retrieval maps each of the 261 CAIQ v4 controls to verified paragraphs in your documentation, completing the full workbook in minutes while preserving workbook formulas and formatting.",
      },
    },
    {
      "@type": "Question",
      "name": "How many questions are in CAIQ v4?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CAIQ v4 contains 261 objective questions spanning 17 architectural domains, consolidating overlapping inquiries from CAIQ v3's 310-question legacy structure while expanding coverage of DevSecOps, cryptography key management, and supply chain transparency.",
      },
    },
    {
      "@type": "Question",
      "name": "How does CAIQ relate to the CSA STAR Registry?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Submitting a completed CAIQ v4 workbook is the primary requirement for achieving CSA STAR Level 1 (Self-Assessment) status, demonstrating transparent compliance to prospective cloud buyers on the public CSA registry.",
      },
    },
    {
      "@type": "Question",
      "name": "How long does it take to fill out a CAIQ v4 spreadsheet manually vs automated?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Manually answering all 261 controls with shared responsibility boundaries and evidence references typically takes 15 to 30 engineering hours. Automated mapping from your SOC 2 Type II report and cloud architecture reduces drafting to minutes with page-level citations ready for human review.",
      },
    },
  ],
};

const CCM_DOMAINS = [
  { code: "A&A", name: "Audit & Assurance", desc: "Independent audit frequency, audit trail retention, and risk assessment schedules." },
  { code: "AIS", name: "Application & Interface Security", desc: "Application security standards, secure coding practices, API authentication, and web vulnerability testing." },
  { code: "BCR", name: "Business Continuity & Resilience", desc: "Disaster recovery, data replication, and high-availability architecture across cloud regions." },
  { code: "CCC", name: "Change Control & Configuration", desc: "Code promotion pipelines, emergency change approval, and infrastructure-as-code linting." },
  { code: "CEK", name: "Cryptography & Key Management", desc: "Cryptographic algorithms, key generation, key rotation schedules, and hardware security modules (HSMs)." },
  { code: "DCS", name: "Datacenter Security", desc: "Physical perimeter security, biometric access, and environmental controls for hosting facilities." },
  { code: "DSP", name: "Data Security & Privacy", desc: "Data classification, sensitive data discovery, secure data disposal, and privacy regulation compliance." },
  { code: "GRC", name: "Governance, Risk & Compliance", desc: "Security policy management, executive reporting, and formal third-party regulatory alignment." },
  { code: "HRS", name: "Human Resources Security", desc: "Employee background verification, mandatory security awareness training, and termination offboarding." },
  { code: "IAM", name: "Identity & Access Management", desc: "Multi-Factor Authentication (MFA), role-based privilege enforcement, and credential hygiene." },
  { code: "IVS", name: "Infrastructure & Virtualization", desc: "Hypervisor isolation, cloud container hardening, and software-defined network segmentation." },
  { code: "IPY", name: "Interoperability & Portability", desc: "Data portability standards, API documentation, and customer exit strategies." },
  { code: "MOS", name: "Mobile Security", desc: "Mobile device management (MDM) policies and enterprise application sandbox isolation." },
  { code: "SEF", name: "Security Incident Management", desc: "Incident triage, forensic readiness, and client breach notification timeframes." },
  { code: "STA", name: "Supply Chain & Third-Party Risk", desc: "Vendor risk assessment, cloud hosting SLAs, and sub-processor evaluation policies." },
  { code: "TVM", name: "Threat & Vulnerability Management", desc: "Penetration testing, continuous vulnerability discovery, and patch turnaround SLAs." },
  { code: "UEM", name: "Universal Endpoint Management", desc: "Workstation disk encryption, endpoint detection and response (EDR), and local administrative privilege bans." },
];

const SAMPLE_CAIQ_ANSWERS = [
  {
    domain: "IAM-01",
    question: "Are policies and procedures established and maintained to govern identity and access management?",
    answer:
      "Yes. Our formal Identity and Access Management (IAM) Policy establishes role-based access control (RBAC), mandatory multi-factor authentication (MFA) via FIDO2/WebAuthn, and quarterly access reviews. Documented in Information Security Policy Section 3.1 and audited under SOC 2 CC6.1.",
  },
  {
    domain: "CEK-01",
    question: "Is sensitive customer data encrypted at rest and in transit using industry-accepted cryptographic algorithms?",
    answer:
      "Yes. Data at rest is encrypted using AES-256 via AWS KMS with annual key rotation. Data in transit enforces TLS 1.3 (with TLS 1.2 minimum fallback) with modern cipher suites. Audited under SOC 2 CC6.6.",
  },
  {
    domain: "TVM-01",
    question: "Are automated vulnerability scans conducted regularly on all network and application components?",
    answer:
      "Yes. Automated container vulnerability and dependency scanning runs continuously on every commit in our CI/CD pipeline. External network penetration testing is executed annually by an accredited third-party assessment firm.",
  },
  {
    domain: "SEF-01",
    question: "Do you maintain a documented incident response plan that includes defined customer breach notification timelines?",
    answer:
      "Yes. We maintain a documented Incident Response Plan tested via annual tabletop simulations. Affected customers are notified in writing within 48 hours of a confirmed breach involving customer confidential data per our Data Processing Addendum (DPA).",
  },
  {
    domain: "BCR-01",
    question: "Are business continuity and disaster recovery plans tested at least annually with documented RTO and RPO targets?",
    answer:
      "Yes. Our BC/DR architecture targets an RTO of under 4 hours and an RPO of under 1 hour for primary production data stores. Automated database restoration testing is conducted quarterly in an isolated staging environment.",
  },
  {
    domain: "STA-01",
    question: "Do you assess the security risks of third-party vendors and critical subprocessors before sharing customer data?",
    answer:
      "Yes. All prospective subprocessors undergo mandatory due diligence, including verification of annual SOC 2 Type II or ISO 27001 reports. We maintain a public subprocessor directory and provide 30-day advance notice of any vendor additions.",
  },
];

export default function CaiqV4GuidePage() {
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
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-[#566155]">
            <Link href="/" className="hover:text-[#1A1C19] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/resources" className="hover:text-[#1A1C19] transition-colors">
              Resources
            </Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">CAIQ v4 Guide</span>
          </nav>

          {/* Article Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                Framework Guides
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                12 min read
              </span>
              <span>Updated December 26, 2026</span>
              <span>By Security Review Ready Team</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-5">
              What is CAIQ v4? Complete Guide &amp; Controls [2027]
            </h1>
            <p className="text-base sm:text-lg text-[#1A1C19] leading-relaxed mb-4">
              CAIQ v4 (Consensus Assessments Initiative Questionnaire v4) is the Cloud Security Alliance&apos;s standardized 261-question vendor assessment mapped to the Cloud Controls Matrix (CCM v4.0) across 17 cloud security domains. Enterprise buyers require it to evaluate how SaaS and cloud vendors share security responsibilities.
            </p>
            <p className="text-base text-[#566155] leading-relaxed">
              Unlike CAIQ v3&apos;s 310-question legacy structure, CAIQ v4 consolidates overlapping inquiries and adds deeper coverage of DevSecOps, cryptography key management, and supply chain transparency. Completing all 261 controls manually takes 15–30 engineering hours; mapping your SOC 2 Type II report and AWS/GCP controls automatically reduces drafting to minutes with page-level citations.
            </p>
          </header>

          {/* Visual Proof 1: Cloud Shared Responsibility Matrix */}
          <ArticleVisual
            src="/images/cloud-shared-responsibility-matrix.svg"
            width={1040}
            height={375}
            alt="Cloud Shared Responsibility Matrix showing IaaS vs PaaS vs SaaS ownership across CAIQ v4 domains"
            caption="Figure 1: Mapping CAIQ v4 Shared Responsibility columns accurately between AWS/GCP infrastructure and your SaaS application layer."
          />

          {/* Section 1: CAIQ v3 vs CAIQ v4 Comparison Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              CAIQ v3 vs CAIQ v4: What Changed in CCM v4.0
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Procurement teams have migrated away from legacy CAIQ v3.x spreadsheets in favor of the{" "}
              <a
                href="https://cloudsecurityalliance.org/research/cloud-controls-matrix"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#28664A] underline underline-offset-2"
              >
                Cloud Security Alliance (CSA) CCM v4.0
              </a>{" "}
              workbook. If your team still maintains an older v3.0.1 or v3.1 response bank, row IDs and responsibility columns will not align 1:1 with current buyer workbooks.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Dimension
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      CAIQ v3 (Legacy)
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      CAIQ v4 (Current Standard)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Underlying Control Matrix
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      CCM v3.0.1
                    </td>
                    <td className="p-3.5 text-sm font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top">
                      CCM v4.0
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Question Count
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      310 legacy questions (consolidated across v3.x revisions)
                    </td>
                    <td className="p-3.5 text-sm font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top">
                      261 streamlined, non-overlapping questions
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Security Domains
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      16 domains (bundled encryption, IAM, and endpoint controls)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      17 dedicated domains (separates CEK, IAM, CCC, and adds UEM)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Shared Responsibility Columns
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      Free-text ownership notes with ambiguous IaaS/PaaS/SaaS boundaries
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Explicit Shared Security Responsibility Model (SSRM) columns for CSP vs. CSC ownership
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      DevSecOps &amp; Supply Chain
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      Minimal CI/CD pipeline and subprocessor change-control coverage
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Dedicated coverage across CCC, AIS, CEK, and STA supply chain controls
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Crosswalk &amp; Regulatory Mappings
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      ISO/IEC 27001:2013 and older AICPA SOC 2 criteria
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      ISO/IEC 27001:2022, SOC 2 Trust Services Criteria, NIST SP 800-53 Rev 5, and GDPR
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Practitioner Playbook */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <Layers className="w-6 h-6 text-[#28664A]" />
              Practitioner Field Notes: Avoiding Common CAIQ v4 Rejections
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Enterprise Third-Party Risk Management (TPRM) analysts reject more CAIQ workbooks for sloppy scope boundaries than for missing security tooling. Three operational patterns separate an accepted CAIQ v4 submission from a multi-week follow-up loop:
            </p>

            <div className="space-y-5">
              <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-lg font-semibold text-[#074E34] mb-2">
                  1. The Shared Responsibility Trap in DCS Datacenter Controls
                </h3>
                <p className="text-sm text-[#1A1C19] leading-relaxed mb-3">
                  The fastest way to trigger a TPRM escalation is writing an unqualified <strong>&quot;N/A&quot;</strong> across all nine <code>DCS</code> (Datacenter Security) rows because your SaaS runs on AWS, Google Cloud, or Azure. Enterprise auditors read unqualified &quot;N/A&quot; as an unverified blind spot.
                </p>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Instead, mark the Cloud Service Provider (CSP) responsibility column accordingly, select <strong>Yes (Inherited / CSP-Managed)</strong> where your workbook supports it, and cite your subservice carve-out explicitly: reference your hosting provider&apos;s SOC 2 Type II report retrieved via <strong>AWS Artifact</strong>, Google Cloud Compliance Reports Manager, or Azure Service Trust Portal, along with your annual vendor review date under <code>STA-01</code>.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-lg font-semibold text-[#074E34] mb-2">
                  2. Exploiting the 35–40% Overlap with SOC 2 CC Criteria
                </h3>
                <p className="text-sm text-[#1A1C19] leading-relaxed mb-3">
                  You do not need to author 261 distinct narrative explanations from scratch. Roughly <strong>35% to 40% of CAIQ v4 controls</strong> map directly to Common Criteria (<code>CC</code>) controls already audited in your{" "}
                  <Link
                    href="/resources/soc-2-security-questionnaire"
                    className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
                  >
                    SOC 2 security questionnaire evidence base
                  </Link>
                  .
                </p>
                <p className="text-sm text-[#566155] leading-relaxed">
                  In practice, a single well-evidenced SOC 2 section frequently resolves <strong>12 to 15 CAIQ rows</strong> at once. For example, <code>CC6.1</code> and <code>CC6.2</code> (logical access, SSO/MFA, provisioning, and quarterly access reviews) populate <code>IAM-01</code> through <code>IAM-14</code>; <code>CC6.6</code> and <code>CC6.7</code> anchor <code>CEK</code> encryption answers; and <code>CC8.1</code> covers <code>CCC</code> change-management approvals and CI/CD separation of duties.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-lg font-semibold text-[#074E34] mb-2">
                  3. Submitting to the CSA STAR Registry vs. Custom Buyer CAIQs
                </h3>
                <p className="text-sm text-[#1A1C19] leading-relaxed mb-3">
                  Publishing a canonical CAIQ v4 self-assessment to the public <strong>CSA STAR Level 1 Registry</strong> lets security-conscious prospects download your baseline posture before procurement even opens. However, Fortune 500 buyers routinely send customized Excel workbooks derived from CAIQ v4 with extra compliance columns, proprietary risk-rating dropdowns, or supplemental vendor-specific tabs.
                </p>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Keep your canonical answers decoupled from spreadsheet layout so you can populate both the official registry submission and modified buyer workbooks without corrupting formulas or data-validation lists. You can inspect the exact column structure in our{" "}
                  <Link
                    href="/resources/templates/caiq-v4-excel-template"
                    className="text-[#28664A] font-medium underline underline-offset-2 hover:text-[#074E34]"
                  >
                    CAIQ v4 Excel template breakdown
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Automated CAIQ Workflow & Visual Proof 2 */}
          <section className="bg-[#EBF3EF]/50 rounded-xl border border-[#C2DDD0] p-6 sm:p-8 mb-8 space-y-4">
            <h2 className="font-sans text-2xl font-semibold text-[#074E34] flex items-center gap-2">
              <Cpu className="w-6 h-6 text-[#28664A]" />
              Automated CAIQ: Mapping SOC 2 &amp; Cloud Evidence to 261 Rows
            </h2>
            <p className="text-sm text-[#1A1C19] leading-relaxed">
              Manually completing all 261 rows in a CSA CAIQ v4 workbook breaks down when every implementation column requires a specific policy reference, AWS/GCP control boundary, and audit citation rather than a bare &quot;Yes&quot; or &quot;No.&quot;
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-2">
              <div className="p-3.5 bg-white rounded-lg border border-[#C2DDD0]">
                <strong className="text-[#074E34] block mb-1">1. Evidence Ingestion</strong>
                <span className="text-[#566155]">
                  SOC 2 Type II reports, ISO 27001 ISMS policies, DPAs, and cloud architecture notes are indexed with page-level provenance.
                </span>
              </div>
              <div className="p-3.5 bg-white rounded-lg border border-[#C2DDD0]">
                <strong className="text-[#074E34] block mb-1">2. CCM 4.0 Crosswalk</strong>
                <span className="text-[#566155]">
                  Each of the 261 controls is matched to verified audit paragraphs and tagged with CSP vs. SaaS shared responsibility boundaries.
                </span>
              </div>
              <div className="p-3.5 bg-white rounded-lg border border-[#C2DDD0]">
                <strong className="text-[#074E34] block mb-1">3. Structure-Safe Export</strong>
                <span className="text-[#566155]">
                  Answers write back into the buyer&apos;s exact Excel workbook, preserving dropdown validations, formulas, and custom columns.
                </span>
              </div>
            </div>
          </section>

          {/* Visual Proof 2: Evidence Inspector */}
          <ArticleVisual
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="Automated CAIQ v4 control answer paired with exact SOC 2 citation inside Security Review Ready"
            caption="Figure 2: Populating CAIQ v4 implementation explanations directly from indexed SOC 2 Type II and AWS architecture evidence."
          />

          {/* Section 4: Sample CAIQ v4 Answers */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Real-World Sample Answers for Core CAIQ v4 Controls
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-6">
              Enterprise procurement teams look for affirmative confirmation paired with concrete control owners, technical mechanisms, and audit criteria. Here are audit-tested implementation responses across six high-scrutiny domains:
            </p>
            <div className="space-y-4">
              {SAMPLE_CAIQ_ANSWERS.map((sample) => (
                <div key={sample.domain} className="bg-white p-5 rounded-xl border border-[#E7E5DE] shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#EBF3EF] text-[#074E34]">
                      {sample.domain}
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-[#1A1C19]">{sample.question}</h3>
                  </div>
                  <div className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE] text-xs text-[#1A1C19] leading-relaxed">
                    <strong className="text-[#074E34] block mb-0.5 uppercase tracking-wider font-mono text-[10px]">
                      Recommended Answer Template:
                    </strong>
                    {sample.answer}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: The 17 CCM Domains */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#28664A]" />
              The 17 Cloud Controls Matrix (CCM 4.0) Domains
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-6">
              CAIQ v4 groups its 261 questions into 17 technical and governance domains. Below is the complete domain breakdown:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {CCM_DOMAINS.map((domain) => (
                <div key={domain.code} className="bg-white p-4 rounded-lg border border-[#E7E5DE]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#EBF3EF] text-[#074E34]">
                      {domain.code}
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-[#1A1C19]">
                      {domain.name}
                    </h3>
                  </div>
                  <p className="text-xs text-[#566155] leading-relaxed">{domain.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Best Practices & Related Resources */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Checklist Before Returning a Completed CAIQ v4 Workbook
            </h2>
            <ul className="text-sm text-[#566155] space-y-3 mb-6">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Declare Shared Responsibility Explicitly:</strong> For physical datacenter (<code>DCS</code>) and hypervisor (<code>IVS</code>) controls, document your AWS/GCP/Azure inheritance and cite the CSP&apos;s current SOC 2 report instead of leaving bare &quot;N/A&quot; cells.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Attach Audit Criteria Citations:</strong> Enterprise reviewers reject unsubstantiated &quot;Yes&quot; responses. Cite the exact SOC 2 Trust Services Criteria (e.g. <code>CC6.1</code>, <code>CC6.6</code>, <code>CC8.1</code>) or ISO 27001 Annex A control supporting the answer.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Keep Registry and Custom Workbooks Synced:</strong> Maintain one verified answer library that feeds both your public CSA STAR Level 1 submission and buyer-modified spreadsheets.
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 text-xs">
              <Link
                href="/resources/templates/caiq-v4-excel-template"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E7E5DE] text-[#074E34] font-medium hover:border-[#28664A] transition-colors"
              >
                Explore the CAIQ v4 Excel Template
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/soc-2-security-questionnaire"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#E7E5DE] text-[#074E34] font-medium hover:border-[#28664A] transition-colors"
              >
                SOC 2 to Security Questionnaire Mapping
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          {/* Section 7: FAQs */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-12 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-6 text-sm">
              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  What is the Cloud Security Alliance CAIQ v4?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  The Consensus Assessments Initiative Questionnaire v4 (CAIQ v4) is an industry-standard vendor assessment created by the Cloud Security Alliance (CSA). It provides a standardized set of 261 questions mapped directly to the Cloud Controls Matrix (CCM v4.0) to evaluate security posture across cloud service providers and SaaS platforms.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Can CAIQ v4 questionnaire responses be automated?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Yes. Automated CAIQ solutions ingest your SOC 2 Type II report, ISO 27001 policies, and cloud architectural specs. Semantic retrieval maps each of the 261 CAIQ v4 controls to verified paragraphs in your documentation, completing the full workbook in minutes while preserving workbook formulas and formatting.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  How many questions are in CAIQ v4?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  CAIQ v4 contains 261 objective questions spanning 17 architectural domains, consolidating overlapping inquiries from CAIQ v3&apos;s 310-question legacy structure while expanding coverage of DevSecOps, cryptography key management, and supply chain transparency.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  How does CAIQ relate to the CSA STAR Registry?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Submitting a completed CAIQ v4 workbook is the primary requirement for achieving CSA STAR Level 1 (Self-Assessment) status, demonstrating transparent compliance to prospective cloud buyers on the public CSA registry.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  How long does it take to fill out a CAIQ v4 spreadsheet manually vs automated?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Manually answering all 261 controls with shared responsibility boundaries and evidence references typically takes 15 to 30 engineering hours. Automated mapping from your SOC 2 Type II report and cloud architecture reduces drafting to minutes with page-level citations ready for human review.
                </p>
              </div>
            </div>
          </section>

          {/* Inline CTA Form */}
          <InlineCta
            source="CAIQ v4 Guide"
            badge="Free CAIQ v4 Evaluation"
            heading="Need to Fill a CAIQ v4 Workbook Fast?"
            description="Drop your CAIQ spreadsheet into Security Review Ready. Our engine maps your SOC 2 audit report to all 261 controls with exact paragraph citations in minutes."
            buttonText="Auto-Fill My CAIQ v4 Free"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
