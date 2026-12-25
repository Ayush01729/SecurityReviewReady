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
  Layers,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "CAIQ v4 Excel Template: 261 Controls & Answers",
  description:
    "Get the complete CAIQ v4 Excel template structure across all 261 CCM 4.0 controls and 17 domains, plus automated SOC 2 population in 24 hours.",
  alternates: {
    canonical: "/resources/templates/caiq-v4-excel-template",
  },
  openGraph: {
    title: "CAIQ v4 Excel Template: 261 Controls & Answers",
    description:
      "Get the complete CAIQ v4 Excel template structure across all 261 CCM 4.0 controls and 17 domains, plus automated SOC 2 population in 24 hours.",
    url: "https://securityreviewready.com/resources/templates/caiq-v4-excel-template",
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
      "name": "Resources & Guides",
      "item": "https://securityreviewready.com/resources",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "CAIQ v4 Excel Template",
      "item": "https://securityreviewready.com/resources/templates/caiq-v4-excel-template",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": "CAIQ v4 Excel Template: 261 Controls & Answers",
  "description":
    "Get the complete CAIQ v4 Excel template structure across all 261 CCM 4.0 controls and 17 domains, plus automated SOC 2 population in 24 hours.",
  "author": {
    "@type": "Person",
    "name": "Security Review Ready Team",
    "url": "https://securityreviewready.com",
  },
  "publisher": {
    "@type": "Organization",
    "name": "Security Review Ready",
    "logo": {
      "@type": "ImageObject",
      "url": "https://securityreviewready.com/icon.svg",
    },
  },
  "datePublished": "2026-11-24",
  "dateModified": "2026-12-26",
};

const CCM_DOMAINS = [
  { code: "A&A", name: "Audit & Assurance", count: 10, focus: "Independent audits, SOC 2 Type II, penetration tests, compliance scope" },
  { code: "AIS", name: "Application & Interface Security", count: 12, focus: "SDLC gates, OWASP testing, API authentication, input validation" },
  { code: "BCR", name: "Business Continuity & Operational Resilience", count: 15, focus: "BCP/DR testing cadence, RTO/RPO targets, immutable backups" },
  { code: "CCC", name: "Change Control & Configuration Management", count: 14, focus: "PR reviews, CI/CD segregation of duties, emergency changes" },
  { code: "CEK", name: "Cryptography, Encryption & Key Management", count: 16, focus: "AES-256 at rest, TLS 1.3 in transit, KMS key rotation policies" },
  { code: "DCS", name: "Datacenter Security", count: 14, focus: "Physical perimeter, biometrics, cloud IaaS carve-outs (AWS/GCP)" },
  { code: "DSP", name: "Data Security & Privacy Lifecycle", count: 24, focus: "Classification, GDPR/CCPA deletion SLAs, retention, DLP" },
  { code: "GRC", name: "Governance, Risk & Compliance", count: 14, focus: "InfoSec policies, board oversight, annual risk assessments" },
  { code: "HRS", name: "Human Resources Security", count: 16, focus: "Background checks, NDAs, security training, termination SLAs" },
  { code: "IAM", name: "Identity & Access Management", count: 24, focus: "SAML SSO, phishing-resistant MFA, RBAC, quarterly access reviews" },
  { code: "IPY", name: "Interoperability & Portability", count: 9, focus: "Open APIs, tenant data export formats, exit transition terms" },
  { code: "IVS", name: "Infrastructure & Virtualization Security", count: 19, focus: "VPC segmentation, container hardening, network firewall rules" },
  { code: "LOG", name: "Logging & Monitoring", count: 17, focus: "Centralized SIEM, immutable audit trails, alerting latency" },
  { code: "SEF", name: "Security Incident Management & Forensics", count: 16, focus: "Incident runbooks, breach notification SLAs, tabletop tests" },
  { code: "STA", name: "Supply Chain Management & Accountability", count: 18, focus: "Sub-processor reviews, annual SOC 2 vendor checks, DPAs" },
  { code: "TVM", name: "Threat & Vulnerability Management", count: 16, focus: "CVE remediation SLAs, automated SAST/DAST, pen testing" },
  { code: "UEM", name: "Universal Endpoint Management", count: 7, focus: "MDM enrollment, disk encryption, EDR deployment on laptops" },
];

const SAMPLE_ROWS = [
  {
    id: "A&A-01.1",
    domain: "Audit & Assurance",
    question: "Are audit and assurance policies, procedures, and standards established, documented, approved, and reviewed annually?",
    ssrm: "SaaS Provider",
    note: "Yes. Information Security Policy (§1.2) establishes annual audit review approved by CISO and Audit Committee; evidenced in SOC 2 Type II CC2.2 (p. 21).",
  },
  {
    id: "A&A-03.1",
    domain: "Audit & Assurance",
    question: "Are independent third-party security assessments conducted at least annually against recognized standards?",
    ssrm: "SaaS Provider",
    note: "Yes. Annual SOC 2 Type II examination and third-party grey-box penetration test executed every 12 months; executive summary available under NDA.",
  },
  {
    id: "AIS-04.1",
    domain: "Application Security",
    question: "Is secure software development lifecycle (SDLC) governance enforced across production code changes?",
    ssrm: "SaaS Provider",
    note: "Yes. Mandatory pull-request peer review, automated SAST/SCA scans in CI/CD, and protected main branches documented in SDLC Policy (§3.1) & SOC 2 CC8.1.",
  },
  {
    id: "BCR-02.1",
    domain: "Business Continuity",
    question: "Are business continuity and disaster recovery plans tested at least annually with documented lessons learned?",
    ssrm: "Shared (IaaS / SaaS)",
    note: "Yes. Automated database restore and multi-AZ failover drills executed semi-annually meeting RPO <= 1h and RTO <= 4h per BCDR Report §4.",
  },
  {
    id: "CCC-03.1",
    domain: "Change Control",
    question: "Do production deployments enforce segregation of duties between code authors and approvers?",
    ssrm: "SaaS Provider",
    note: "Yes. GitHub branch protection blocks self-approval; deployment pipelines require independent engineering approval prior to production release (SOC 2 CC8.1).",
  },
  {
    id: "CEK-03.1",
    domain: "Cryptography",
    question: "Is sensitive customer data encrypted at rest using industry-standard cryptographic algorithms?",
    ssrm: "SaaS Provider (AWS KMS)",
    note: "Yes. All customer databases, S3 buckets, and snapshots are encrypted at rest with AES-256 via AWS KMS with annual key rotation (SOC 2 CC6.7, p. 48).",
  },
  {
    id: "CEK-05.1",
    domain: "Cryptography",
    question: "Are connections transmitting customer credentials and session data protected with modern TLS?",
    ssrm: "SaaS Provider",
    note: "Yes. Public endpoints enforce TLS 1.2+ (TLS 1.3 preferred) with HSTS and automated certificate management; legacy TLS 1.0/1.1 ciphers are disabled.",
  },
  {
    id: "DCS-01.1",
    domain: "Datacenter Security",
    question: "Are physical datacenters protected by multi-factor badge controls, video surveillance, and visitor escorts?",
    ssrm: "Inherited (Cloud Provider)",
    note: "Yes: inherited via AWS/GCP IaaS (carve-out documented in SOC 2 Section III). Cloud datacenters hold SOC 2 Type II and ISO 27001 physical certifications.",
  },
  {
    id: "DCS-09.1",
    domain: "Datacenter Security",
    question: "Are environmental protections (fire suppression, redundant UPS, HVAC) inspected regularly?",
    ssrm: "Inherited (Cloud Provider)",
    note: "Yes: fully delegated to AWS under the Cloud Shared Responsibility Model and verified annually via AWS Artifact SOC 2 Type II inspection.",
  },
  {
    id: "DSP-05.1",
    domain: "Data Security & Privacy",
    question: "Does a formal data retention and cryptographic erasure procedure cover customer offboarding?",
    ssrm: "SaaS Provider",
    note: "Yes. Upon contract termination or written deletion request, customer tenant data is purged within 30 days and backups age out cryptographically within 35 days.",
  },
  {
    id: "DSP-17.1",
    domain: "Data Security & Privacy",
    question: "Are strict logical isolation mechanisms enforced between different customer tenants?",
    ssrm: "SaaS Provider",
    note: "Yes. Every query enforces mandatory tenant_id scoping with row-level isolation and separate KMS encryption contexts where configured (SOC 2 CC6.1).",
  },
  {
    id: "GRC-02.1",
    domain: "Governance & Risk",
    question: "Is a formal enterprise risk assessment performed at least annually and signed off by executive leadership?",
    ssrm: "SaaS Provider",
    note: "Yes. Annual threat and vendor risk assessment completed Q4 with tracked remediation milestones reviewed by CTO and Compliance Lead (SOC 2 CC3.2).",
  },
  {
    id: "HRS-01.1",
    domain: "HR Security",
    question: "Are criminal and employment background checks completed prior to granting production access?",
    ssrm: "SaaS Provider",
    note: "Yes. Mandatory background screening and signed confidentiality agreements precede corporate SSO/VPN provisioning for 100% of full-time hires.",
  },
  {
    id: "IAM-02.1",
    domain: "Identity & Access",
    question: "Is multi-factor authentication (MFA) enforced for administrative, cloud console, and VPN access?",
    ssrm: "SaaS Provider",
    note: "Yes. Phishing-resistant MFA via corporate SSO is mandatory across AWS/GCP consoles, GitHub, and production bastion hosts (SOC 2 CC6.1, p. 34).",
  },
  {
    id: "IAM-09.1",
    domain: "Identity & Access",
    question: "Are privileged and production user access rights audited periodically and revoked promptly upon exit?",
    ssrm: "SaaS Provider",
    note: "Yes. Quarterly user access reviews audit all production roles; automated HRIS de-provisioning revokes SSO/SSH access within 4 hours of termination.",
  },
  {
    id: "IVS-03.1",
    domain: "Infrastructure Security",
    question: "Are production networks segmented logically from development, staging, and public internet traffic?",
    ssrm: "SaaS Provider",
    note: "Yes. Production workloads run in dedicated cloud VPCs with private subnets, strict security groups, and zero shared credentials with staging.",
  },
  {
    id: "LOG-01.1",
    domain: "Logging & Monitoring",
    question: "Are security-relevant authentication, admin, and data-access events logged centrally and protected from tampering?",
    ssrm: "SaaS Provider",
    note: "Yes. Immutable audit logs ship to dedicated write-once SIEM storage with 365-day retention and automated anomaly alerts to on-call SecOps.",
  },
  {
    id: "SEF-03.1",
    domain: "Incident Management",
    question: "Does your incident response plan commit to customer breach notification timelines?",
    ssrm: "SaaS Provider",
    note: "Yes. Verified security incidents impacting customer data trigger notification without undue delay and within 48 hours per DPA §6.3 and IR Policy.",
  },
  {
    id: "STA-04.1",
    domain: "Supply Chain / TPRM",
    question: "Are sub-processors vetted prior to onboarding and monitored annually for SOC 2 compliance?",
    ssrm: "SaaS Provider",
    note: "Yes. Tier-1 sub-processors undergo pre-contract security review, execute DPAs with SCCs, and undergo annual SOC 2 Type II re-verification.",
  },
  {
    id: "TVM-02.1",
    domain: "Vulnerability Mgmt",
    question: "Are automated vulnerability scans run regularly across containers, dependencies, and cloud infrastructure?",
    ssrm: "SaaS Provider",
    note: "Yes. Continuous container and dependency scanning executes on every build plus weekly host scans; critical CVEs carry a 7-day remediation SLA.",
  },
];

export default function CaiqV4ExcelTemplatePage() {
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
            <span className="text-[#074E34] font-medium">CAIQ v4 Excel Template</span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="flex items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                Cloud Security Alliance (CSA)
              </span>
              <span>Updated December 26, 2026</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-4">
              CAIQ v4 Excel Template: 261 Controls, Domains & Sample Answers
            </h1>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed mb-4">
              The <strong>CAIQ v4 Excel template</strong> (Consensus Assessments Initiative Questionnaire v4.0.3) standardizes <strong>261 cloud security questions</strong> mapped across <strong>17 Cloud Controls Matrix (CCM v4.0) domains</strong>. Enterprise procurement and CSA STAR Level 1 submissions require exact workbook tabs containing control IDs, Yes/No/NA dropdowns, Shared Security Responsibility Model (SSRM) ownership, and implementation proof.
            </p>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed">
              Filling all 261 rows by hand routinely takes 15–30 engineering hours, and breaking workbook validation dropdowns or misclassifying AWS/GCP datacenter carve-outs as &quot;N/A&quot; triggers automatic procurement delays. Below is the complete 17-domain control breakdown, a 20-row sample spreadsheet preview with SOC 2-backed model wording, and how to auto-populate the full workbook in under 24 hours.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-mono text-[#566155]">
              <span>By</span>
              <span className="text-[#1A1C19] font-medium">Security Review Ready Team</span>
            </div>
          </header>

          <ArticleVisual
            src="/images/excel-formula-preservation.svg"
            width={1040}
            height={375}
            alt="CAIQ v4 Excel workbook layout showing CCM 4.0 Control ID, Implementation Explanation, and Shared Responsibility columns"
            caption="Figure 1: Preserving CSA CAIQ v4 multi-tab dropdown validations and column structure on export."
          />

          {/* Complete 17-Domain Breakdown */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Complete CAIQ v4 Excel Structure (17 CCM v4.0 Domains = 261 Controls)
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-5">
              Every official Cloud Security Alliance CAIQ v4 workbook splits controls into 17 standardized domains. Procurement analysts inspect whether your Excel tab answers include the exact column mapping shown below before accepting a CSA STAR filing or closing an enterprise SaaS deal.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Code
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      CCM v4.0 Domain
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Questions
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Core Audit Evidence Mapped
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CCM_DOMAINS.map((d) => (
                    <tr key={d.code}>
                      <td className="p-3.5 text-xs font-mono font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top">
                        {d.code}
                      </td>
                      <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {d.name}
                      </td>
                      <td className="p-3.5 text-sm font-mono text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {d.count}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {d.focus}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#EBF3EF]/30 font-semibold">
                    <td className="p-3.5 text-xs font-mono text-[#074E34]">TOTAL</td>
                    <td className="p-3.5 text-sm text-[#1A1C19]">All 17 CCM v4.0 Domains</td>
                    <td className="p-3.5 text-sm font-mono text-[#074E34]">261</td>
                    <td className="p-3.5 text-sm text-[#566155]">Mapped to SOC 2, ISO 27001 &amp; Cloud Shared Responsibility</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 20-Row Sample Preview Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Sample 20-Row CAIQ v4 Excel Preview (With Model Answers)
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-5">
              Enterprise buyers reject one-word &quot;Yes&quot; entries inside a CAIQ spreadsheet. Below are 20 representative rows drawn across the 17 CAIQ v4 domains demonstrating the exact Shared Responsibility tag and SOC 2 page-citation format required to pass review without follow-up calls.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Control ID
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Domain
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      CAIQ v4 Question
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      SSRM Scope
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Model Implementation Note
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_ROWS.map((row) => (
                    <tr key={row.id}>
                      <td className="p-3.5 text-xs font-mono font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="p-3.5 text-xs font-medium text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.domain}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.question}
                      </td>
                      <td className="p-3.5 text-xs font-mono text-[#28664A] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.ssrm}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <ArticleVisual
            src="/images/cloud-shared-responsibility-matrix.svg"
            width={1040}
            height={375}
            alt="Shared Responsibility mapping for CAIQ v4 Excel columns across IaaS and SaaS"
            caption="Figure 2: Completing the CAIQ v4 Shared Responsibility columns without misstating AWS or GCP ownership."
          />

          {/* Three Practitioner Pitfalls */}
          <section className="mb-12 space-y-6">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              Three Costly Mistakes When Filling the CAIQ v4 Workbook
            </h2>

            <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
              <h3 className="text-base font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#074E34]" />
                1. Marking Cloud Datacenter Controls (DCS) as Unqualified &quot;N/A&quot;
              </h3>
              <p className="text-sm text-[#566155] leading-relaxed">
                SaaS teams hosted on AWS, GCP, or Azure routinely answer &quot;N/A&quot; across all 14 Datacenter Security (DCS) rows because they do not operate physical racks. Automated buyer scoring sheets penalize unexplained &quot;N/A&quot; entries as control gaps. Instead, select &quot;Yes&quot; or &quot;Inherited via Cloud Service Provider&quot; and explicitly reference the AWS/GCP SOC 2 Type II carve-out in Section III of your report.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
              <h3 className="text-base font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-[#074E34]" />
                2. Overwriting Locked Dropdown Validations &amp; Summary Macros
              </h3>
              <p className="text-sm text-[#566155] leading-relaxed">
                Enterprise procurement modifications of the CAIQ v4 workbook often include hidden <code className="px-1.5 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5DE] text-xs font-mono">COUNTIF</code> summary tabs and strict Data Validation lists (<code className="px-1.5 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5DE] text-xs font-mono">Yes | No | Partial | Not Applicable</code>). Writing narrative text directly into a dropdown column, or pasting with naive AI browser tools, breaks validation rules and stalls buyer intake. Always separate the status dropdown value from the adjacent implementation explanation column.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
              <h3 className="text-base font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#074E34]" />
                3. Missing the 40% Overlap with SOC 2 &amp; Startup Pre-Audit Docs
              </h3>
              <p className="text-sm text-[#566155] leading-relaxed">
                Roughly 35–40% of CAIQ v4 rows map directly to repeatable AICPA SOC 2 Trust Services Criteria paragraphs across IAM, CEK, LOG, and CCC. Even seed and Series A startups without a completed SOC 2 Type II report can clear enterprise CAIQ reviews accurately by grounding responses in live InfoSec policies, AWS Terraform specs, and external pen test summaries, see our{" "}
                <Link href="/resources/security-questionnaire-automation-startups" className="text-[#074E34] underline underline-offset-2 font-medium">
                  startup security questionnaire guide
                </Link>{" "}
                and{" "}
                <Link href="/resources/cloud-security-questionnaire-saas-guide" className="text-[#074E34] underline underline-offset-2 font-medium">
                  SaaS cloud security walkthrough
                </Link>
                .
              </p>
            </div>
          </section>

          {/* How Security Review Ready Automates CAIQ v4 */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              How to Auto-Fill All 261 CAIQ v4 Controls in Under 24 Hours
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Upload the buyer&apos;s raw <code className="px-1.5 py-0.5 rounded bg-white border border-[#E7E5DE] text-xs font-mono">.xlsx</code> CAIQ v4 spreadsheet alongside your SOC 2 Type II PDF, ISO 27001 certificate, and internal security policies into <strong>Security Review Ready</strong>. Our deterministic retrieval engine parses every sheet without stripping dropdown formulas, drafts answers anchored to exact policy page numbers, flags real missing controls explicitly instead of guessing, and outputs a clean review queue for 1-click engineering sign-off.
            </p>
          </section>

          {/* Related Guides */}
          <section className="mb-12">
            <h2 className="font-sans text-lg font-semibold text-[#1A1C19] mb-4">Related Templates &amp; Cloud Security Guides</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/resources/caiq-v4-guide"
                className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group"
              >
                <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A] transition-colors">CAIQ v4 In-Depth Framework Guide</p>
                <p className="text-xs text-[#566155] mt-1">v3 vs v4 structural changes, CSA STAR prep, and SOC 2 overlap strategy</p>
              </Link>
              <Link
                href="/resources/templates/vendor-security-questionnaire-excel"
                className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group"
              >
                <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A] transition-colors">68-Question Vendor Excel Template</p>
                <p className="text-xs text-[#566155] mt-1">Standardized vendor assessment workbook mapped to SOC 2 &amp; ISO 27001</p>
              </Link>
              <Link
                href="/resources/templates/sig-lite-questionnaire-spreadsheet"
                className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group"
              >
                <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A] transition-colors">SIG Lite Spreadsheet Template</p>
                <p className="text-xs text-[#566155] mt-1">125-question Shared Assessments domain breakdown and macro safety rules</p>
              </Link>
              <Link
                href="/resources/cloud-security-questionnaire-saas-guide"
                className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group"
              >
                <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A] transition-colors">Cloud Security Questionnaire SaaS Guide</p>
                <p className="text-xs text-[#566155] mt-1">15 AWS/GCP multi-tenant Q&amp;As and Terraform citation techniques</p>
              </Link>
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            source="CAIQ v4 Excel Template"
            badge="Free 24-Hour Evaluation"
            heading="Have a CAIQ v4 Spreadsheet to Answer?"
            description="Upload your CAIQ workbook and compliance documentation. We'll populate your answers with exact paragraph citations within 24 hours at zero cost."
            buttonText="Start Free CAIQ Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
