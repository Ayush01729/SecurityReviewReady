import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Table2,
  Lock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Vendor Security Questionnaire Excel Template [68 Qs]",
  description:
    "Use this 68-question vendor security questionnaire Excel template mapped to SOC 2 and ISO 27001 controls, ready for buyer audits or AI auto-fill.",
  alternates: {
    canonical: "/resources/templates/vendor-security-questionnaire-excel",
  },
  openGraph: {
    title: "Vendor Security Questionnaire Excel Template [68 Qs]",
    description:
      "Use this 68-question vendor security questionnaire Excel template mapped to SOC 2 and ISO 27001 controls, ready for buyer audits or AI auto-fill.",
    url: "https://securityreviewready.com/resources/templates/vendor-security-questionnaire-excel",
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
      "name": "Vendor Security Questionnaire Excel",
      "item": "https://securityreviewready.com/resources/templates/vendor-security-questionnaire-excel",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": "Vendor Security Questionnaire Excel Template: 68-Question Standard Framework",
  "description":
    "Complete breakdown and copyable 68-question Vendor Security Assessment Questionnaire spreadsheet mapped to SOC 2 Type II Trust Services Criteria and ISO 27001:2022 Annex A controls.",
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

const DOMAINS = [
  {
    code: "GOV",
    name: "Governance, Compliance & Physical Security",
    count: 10,
    weight: "15%",
    examples:
      "SOC 2 Type II audit window, ISO/IEC 27001:2022 certification, annual policy review, security ownership, background checks, and cloud datacenter controls.",
  },
  {
    code: "IAM",
    name: "Identity & Access Control",
    count: 12,
    weight: "18%",
    examples:
      "SAML 2.0/OIDC SSO, phishing-resistant MFA, SCIM automated deprovisioning SLAs, RBAC least privilege, and quarterly access recertification.",
  },
  {
    code: "CRY",
    name: "Data Protection & Cryptography",
    count: 10,
    weight: "15%",
    examples:
      "AES-256 encryption at rest, TLS 1.2/1.3 in transit, KMS key rotation, tenant logical isolation, BYOK support, and cryptographic erasure SLAs.",
  },
  {
    code: "APP",
    name: "AppSec & Vulnerability Management",
    count: 8,
    weight: "12%",
    examples:
      "Annual third-party penetration testing, CVSS 9.0+ patch SLAs, SAST/DAST/SCA CI gates, container image signing, and SSDLC peer code reviews.",
  },
  {
    code: "INC",
    name: "Incident Response & Breach SLAs",
    count: 8,
    weight: "12%",
    examples:
      "48-to-72-hour breach notification SLA, centralized immutable SIEM logging, annual tabletop exercises, and post-incident root-cause reports.",
  },
  {
    code: "BCDR",
    name: "Business Continuity & Disaster Recovery",
    count: 6,
    weight: "9%",
    examples:
      "Defined RTO (< 4 hrs) and RPO (< 1 hr), multi-AZ/multi-region failover, encrypted immutable backups, and annual restoration testing.",
  },
  {
    code: "SUB",
    name: "Sub-processor & Vendor Risk Management",
    count: 8,
    weight: "12%",
    examples:
      "Public sub-processor register, 30-day advance change notice, DPA flow-down clauses, and annual fourth-party security reviews.",
  },
  {
    code: "AI",
    name: "AI & Machine Learning Governance",
    count: 6,
    weight: "7%",
    examples:
      "Contractual exclusion of tenant data from foundation model training, zero-data-retention LLM APIs, prompt-injection controls, and model auditability.",
  },
];

const FRAMEWORK_ROWS = [
  {
    id: "GOV-01",
    domain: "Governance & Compliance",
    question:
      "Does your organization maintain an active, independent SOC 2 Type II report covering Security (and Availability/Confidentiality if applicable) issued within the last 12 months?",
    mapping: "SOC 2 CC1.1 / ISO 27001 A.5.1",
    evidence: "Current SOC 2 Type II report & bridge letter if period > 90 days old",
  },
  {
    id: "GOV-02",
    domain: "Governance & Compliance",
    question:
      "Are Information Security Policies formally reviewed, approved by executive leadership, and communicated to all personnel at least annually?",
    mapping: "SOC 2 CC1.3 / ISO 27001 A.5.1",
    evidence: "Signed Information Security Policy version history & acknowledgment logs",
  },
  {
    id: "GOV-03",
    domain: "Governance & Compliance",
    question:
      "Do all employees and contractors undergo background verification checks prior to receiving access to production systems or customer data?",
    mapping: "SOC 2 CC1.4 / ISO 27001 A.6.1",
    evidence: "HR onboarding SOP & SOC 2 Type II HR control test results",
  },
  {
    id: "GOV-04",
    domain: "Governance & Compliance",
    question:
      "Is annual security awareness and role-based secure coding training mandatory for all staff, with completion tracked to 100%?",
    mapping: "SOC 2 CC2.2 / ISO 27001 A.6.3",
    evidence: "LMS annual training completion export (>98% compliance)",
  },
  {
    id: "GOV-05",
    domain: "Governance & Compliance",
    question:
      "Are production workloads hosted exclusively in Tier-1 cloud infrastructure providers holding SOC 2 Type II and ISO 27001 physical security attestations?",
    mapping: "SOC 2 CC6.4 / ISO 27001 A.7.1",
    evidence: "Cloud provider attestation (AWS/GCP/Azure) & hosting region list",
  },
  {
    id: "IAM-01",
    domain: "Identity & Access",
    question:
      "Does the product support enterprise Single Sign-On (SAML 2.0 or OIDC) for customer users without requiring a higher-tier security tax on baseline plans?",
    mapping: "SOC 2 CC6.1 / ISO 27001 A.5.17",
    evidence: "SSO configuration documentation & supported IdP matrix",
  },
  {
    id: "IAM-02",
    domain: "Identity & Access",
    question:
      "Is Multi-Factor Authentication (MFA) enforced by default for 100% of workforce access to source control, cloud consoles, CI/CD, and production environments?",
    mapping: "SOC 2 CC6.1 / ISO 27001 A.8.5",
    evidence: "Okta/IdP MFA enforcement policy screenshot & zero-exception audit",
  },
  {
    id: "IAM-03",
    domain: "Identity & Access",
    question:
      "Are user accounts automatically provisioned and deprovisioned via SCIM 2.0, and are terminated employees revoked within 4 hours of offboarding?",
    mapping: "SOC 2 CC6.2 / ISO 27001 A.5.18",
    evidence: "SCIM API guide & HR-to-IdP automated revocation workflow log",
  },
  {
    id: "IAM-04",
    domain: "Identity & Access",
    question:
      "Is production administrative access restricted to ephemeral, just-in-time (JIT) privileged sessions requiring peer approval and MFA?",
    mapping: "SOC 2 CC6.3 / ISO 27001 A.8.2",
    evidence: "PAM/JIT workflow config (e.g. Teleport, AWS SSO) & session audit log",
  },
  {
    id: "IAM-05",
    domain: "Identity & Access",
    question:
      "Are user access reviews across production databases, cloud IAM, and critical SaaS applications performed and signed off at least quarterly?",
    mapping: "SOC 2 CC6.2 / ISO 27001 A.5.18",
    evidence: "Most recent quarterly user access review ticket & sign-off sheet",
  },
  {
    id: "IAM-06",
    domain: "Identity & Access",
    question:
      "Does the application enforce Role-Based Access Control (RBAC) with granular least-privilege roles and audit-logged permission changes?",
    mapping: "SOC 2 CC6.3 / ISO 27001 A.5.15",
    evidence: "RBAC role matrix & immutable permission change audit trail sample",
  },
  {
    id: "CRY-01",
    domain: "Cryptography",
    question:
      "Is all customer data encrypted at rest using AES-256 (or equivalent FIPS 140-2/3 validated cipher) across primary databases, object storage, and backups?",
    mapping: "SOC 2 CC6.7 / ISO 27001 A.8.24",
    evidence: "Cloud KMS encryption configuration & database encryption status output",
  },
  {
    id: "CRY-02",
    domain: "Cryptography",
    question:
      "Is all data in transit encrypted using TLS 1.2 or TLS 1.3 with strong forward-secrecy cipher suites, and are legacy SSL/TLS 1.0/1.1 protocols disabled?",
    mapping: "SOC 2 CC6.7 / ISO 27001 A.8.24",
    evidence: "SSL Labs grade A/A+ report or load balancer TLS policy export",
  },
  {
    id: "CRY-03",
    domain: "Cryptography",
    question:
      "Are cryptographic encryption keys managed in a dedicated HSM or cloud KMS with automated annual key rotation and strict separation from encrypted payloads?",
    mapping: "SOC 2 CC6.1 / ISO 27001 A.8.24",
    evidence: "Key Management Policy & KMS automatic rotation policy config",
  },
  {
    id: "CRY-04",
    domain: "Cryptography",
    question:
      "How is customer tenant data logically or physically isolated in multi-tenant environments to prevent cross-tenant data leakage?",
    mapping: "SOC 2 CC6.6 / ISO 27001 A.8.22",
    evidence: "Multi-tenant architecture diagram & row-level security/tenant-ID isolation test",
  },
  {
    id: "APP-01",
    domain: "AppSec & Vuln Mgmt",
    question:
      "Does an independent CREST- or OSCP-certified third party conduct an annual grey-box penetration test covering web applications, APIs, and cloud perimeter?",
    mapping: "SOC 2 CC7.1 / ISO 27001 A.8.8",
    evidence: "Penetration test executive summary & remediation attestation (< 12 months)",
  },
  {
    id: "APP-02",
    domain: "AppSec & Vuln Mgmt",
    question:
      "What are your binding remediation SLAs for Critical (CVSS 9.0–10.0) and High (CVSS 7.0–8.9) vulnerabilities discovered in production or dependencies?",
    mapping: "SOC 2 CC7.1 / ISO 27001 A.8.8",
    evidence: "Vulnerability Management Policy (e.g. Critical <= 7 days, High <= 30 days)",
  },
  {
    id: "APP-03",
    domain: "AppSec & Vuln Mgmt",
    question:
      "Are automated SAST, DAST, container image scanning, and Software Composition Analysis (SCA) gates enforced in CI/CD prior to production deployment?",
    mapping: "SOC 2 CC8.1 / ISO 27001 A.8.25",
    evidence: "CI/CD pipeline security workflow config & blocking policy rules",
  },
  {
    id: "APP-04",
    domain: "AppSec & Vuln Mgmt",
    question:
      "Does every production code and infrastructure-as-code change require mandatory peer review, automated test passage, and separation of duties?",
    mapping: "SOC 2 CC8.1 / ISO 27001 A.8.32",
    evidence: "Branch protection rules screenshot showing required approvals & no direct push",
  },
  {
    id: "APP-05",
    domain: "AppSec & Vuln Mgmt",
    question:
      "Are production secrets and API credentials stored exclusively in a dedicated secrets manager rather than source code repositories or environment files?",
    mapping: "SOC 2 CC6.1 / ISO 27001 A.8.25",
    evidence: "Secrets scanning pre-commit/CI configuration & vault architecture note",
  },
  {
    id: "INC-01",
    domain: "Incident Response",
    question:
      "Do you contractually commit to notifying affected enterprise customers within 48 to 72 hours of confirming a security incident impacting customer data?",
    mapping: "SOC 2 CC7.3 / ISO 27001 A.5.24",
    evidence: "DPA / MSA breach notification clause & Incident Response Plan excerpt",
  },
  {
    id: "INC-02",
    domain: "Incident Response",
    question:
      "Are security, authentication, and administrative audit logs streamed in real time to a centralized, tamper-evident SIEM retained for at least 12 months?",
    mapping: "SOC 2 CC7.2 / ISO 27001 A.8.15",
    evidence: "Log retention policy & SIEM alerting rule inventory",
  },
  {
    id: "INC-03",
    domain: "Incident Response",
    question:
      "Does the incident response team conduct and document formal security incident tabletop exercises at least annually?",
    mapping: "SOC 2 CC7.4 / ISO 27001 A.5.26",
    evidence: "Most recent tabletop exercise summary & action-item closure tracker",
  },
  {
    id: "INC-04",
    domain: "Incident Response",
    question:
      "Are customer-accessible audit logs (login events, role changes, data exports) available via UI or webhook/SIEM stream for at least 90–365 days?",
    mapping: "SOC 2 CC7.2 / ISO 27001 A.8.15",
    evidence: "Product audit-log schema & retention specification",
  },
  {
    id: "BCDR-01",
    domain: "Business Continuity",
    question:
      "What are your documented Recovery Time Objective (RTO) and Recovery Point Objective (RPO) commitments for Tier-1 production services?",
    mapping: "SOC 2 A1.2 / ISO 27001 A.5.30",
    evidence: "BCDR Policy & SLA addendum (standard targets: RTO <= 4h, RPO <= 1h)",
  },
  {
    id: "BCDR-02",
    domain: "Business Continuity",
    question:
      "Are automated database backups encrypted, stored in geographically separate regions with immutability locks, and restoration-tested at least quarterly?",
    mapping: "SOC 2 A1.2 / ISO 27001 A.8.13",
    evidence: "Backup restoration test report from the prior quarter",
  },
  {
    id: "BCDR-03",
    domain: "Business Continuity",
    question:
      "Is production infrastructure deployed across multiple Availability Zones (Multi-AZ) with automated failover and zero single points of failure?",
    mapping: "SOC 2 A1.2 / ISO 27001 A.8.14",
    evidence: "High-availability cloud architecture diagram & failover test summary",
  },
  {
    id: "SUB-01",
    domain: "Sub-processors",
    question:
      "Do you publish a complete list of sub-processors handling customer data and provide at least 30 days advance notice before onboarding new sub-processors?",
    mapping: "SOC 2 CC9.2 / ISO 27001 A.5.19",
    evidence: "Public Trust Center / Sub-processor URL & RSS/email subscription mechanism",
  },
  {
    id: "SUB-02",
    domain: "Sub-processors",
    question:
      "Are all critical sub-processors subjected to annual security posture assessments (SOC 2 Type II / ISO 27001 review) and bound by equivalent DPA terms?",
    mapping: "SOC 2 CC9.2 / ISO 27001 A.5.21",
    evidence: "Third-Party Risk Management Policy & annual vendor review log",
  },
  {
    id: "SUB-03",
    domain: "Sub-processors",
    question:
      "Upon contract termination, within what timeframe is all customer data returned in a standard format and cryptographically purged from live and backup media?",
    mapping: "SOC 2 C1.2 / ISO 27001 A.8.10",
    evidence: "Data Retention & Disposal Policy & Certificate of Destruction template",
  },
  {
    id: "SUB-04",
    domain: "Sub-processors",
    question:
      "Is non-production (staging/dev/QA) testing strictly prohibited from using unmasked customer production data?",
    mapping: "SOC 2 C1.1 / ISO 27001 A.8.31",
    evidence: "Environment isolation policy & synthetic data seeding documentation",
  },
  {
    id: "AI-01",
    domain: "AI & ML Governance",
    question:
      "Is customer data (prompts, uploaded documents, outputs) strictly excluded from training or fine-tuning shared or public foundation models by default?",
    mapping: "SOC 2 C1.1 / ISO 42001 A.6.2",
    evidence: "AI Data Processing Addendum & zero-training model provider contract",
  },
  {
    id: "AI-02",
    domain: "AI & ML Governance",
    question:
      "Do external LLM inference providers operate under Zero Data Retention (ZDR) enterprise agreements where payloads are never logged or stored after inference?",
    mapping: "SOC 2 CC6.7 / ISO 27001 A.5.20",
    evidence: "LLM provider Enterprise ZDR confirmation & API configuration",
  },
  {
    id: "AI-03",
    domain: "AI & ML Governance",
    question:
      "What technical guardrails protect AI pipelines against cross-tenant retrieval leakage, prompt injection, and ungrounded hallucinated security claims?",
    mapping: "SOC 2 CC6.6 / ISO 42001 A.8.4",
    evidence: "RAG tenant-filtering architecture & citation-grounding verification spec",
  },
];

const EXCEL_COLUMNS = [
  {
    col: "Column A",
    header: "Question ID",
    rule: "Immutable alphanumeric key (e.g. IAM-01). Used by VLOOKUP/XLOOKUP cross-tab scoring formulas.",
  },
  {
    col: "Column B",
    header: "Domain",
    rule: "Controlled domain label matching the Executive Summary pivot table (one of 8 canonical domains).",
  },
  {
    col: "Column C",
    header: "Control Requirement",
    rule: "Locked question text. Vendors never edit this cell.",
  },
  {
    col: "Column D",
    header: "SOC 2 / ISO Mapping",
    rule: "Pre-mapped Trust Services Criteria (CC6–CC9, A1, C1) and ISO/IEC 27001:2022 Annex A control IDs.",
  },
  {
    col: "Column E",
    header: "Vendor Status Dropdown",
    rule: "Strict Excel Data Validation list: Yes | Partial | No | N/A. Never overwrite with prose.",
  },
  {
    col: "Column F",
    header: "Implementation Note",
    rule: "Concise 2–4 sentence factual explanation describing how the control operates in production.",
  },
  {
    col: "Column G",
    header: "Required Evidence Citation",
    rule: "Exact document title, section header, and page number (e.g. SOC 2 Type II, Section IV, p. 34).",
  },
];

export default function VendorSecurityQuestionnaireExcelPage() {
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
        <article className="max-w-[920px] mx-auto px-6">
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
            <span className="text-[#074E34] font-medium">
              Vendor Security Questionnaire Excel
            </span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="flex items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                Excel Template &amp; Control Schema
              </span>
              <span>Updated December 26, 2026</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-5">
              Vendor Security Questionnaire Excel Template: 68-Question Standard Framework
            </h1>
            <p className="text-base sm:text-lg text-[#1A1C19] leading-relaxed mb-4">
              This vendor security questionnaire Excel template gives buyers and B2B SaaS security teams 68 pre-mapped assessment rows across Governance, Identity &amp; Access, Cryptography, AppSec, Incident Response, Business Continuity, and Sub-processors, each paired with SOC 2 Type II and ISO 27001 control mappings.
            </p>
            <p className="text-base text-[#566155] leading-relaxed">
              Every row includes standardized response columns (Question ID, Domain, Control Requirement, Vendor Status Dropdown, Implementation Note, and Required Evidence Citation) so procurement analysts can score suppliers consistently without formatting friction.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-mono text-[#566155]">
              <span>Author</span>
              <span className="text-[#1A1C19] font-medium">Security Review Ready Team</span>
            </div>
          </header>

          {/* Overview Box */}
          <section className="bg-white p-6 sm:p-7 rounded-xl border border-[#E7E5DE] shadow-sm mb-10">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#EBF3EF] text-[#074E34] flex items-center justify-center shrink-0">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div className="space-y-3">
                <h2 className="text-base font-semibold text-[#1A1C19]">
                  Why 68 Questions Is the Production Sweet Spot for .xlsx Risk Reviews
                </h2>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Enterprise procurement teams routinely face a false choice between 15-question intake forms that miss critical control gaps (such as tenant isolation or zero-retention AI agreements) and 800-row{" "}
                  <Link
                    href="/resources/security-questionnaire-template"
                    className="text-[#074E34] underline underline-offset-2 hover:text-[#28664A]"
                  >
                    SIG Full or VSAQ workbooks
                  </Link>{" "}
                  that stall mid-market deals for three weeks. This 68-question Excel architecture isolates the exact controls security engineers inspect during high-velocity SaaS vendor onboarding.
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-[#074E34]">
                  <span className="px-2 py-0.5 rounded bg-[#EBF3EF] border border-[#C2DDD0]">
                    68 Control Rows
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#EBF3EF] border border-[#C2DDD0]">
                    8 Security Domains
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#EBF3EF] border border-[#C2DDD0]">
                    SOC 2 CC1–CC9 &amp; ISO 27001:2022 Mapped
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#EBF3EF] border border-[#C2DDD0]">
                    Formula-Safe Dropdown Schema
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Figure 1 */}
          <ArticleVisual
            src="/images/excel-formula-preservation.svg"
            width={1040}
            height={375}
            alt="Vendor Security Questionnaire Excel columns showing dropdown statuses, SOC 2 mappings, and preserved formulas"
            caption="Figure 1: Standard 68-row Excel schema engineered for buyer scoring macros and evidence auditability."
          />

          {/* Core Domains Allocation */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Full Domain Allocation: 68 Controls Across 8 Risk Domains
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              A balanced Excel workbook allocates row density in proportion to operational blast radius. Rather than spending 30 rows on physical perimeter badges for a cloud-native vendor, this 68-control distribution concentrates weight on Identity &amp; Access, Cryptography, AppSec, and Sub-processor governance. If your cloud architecture also requires Cloud Security Alliance mapping, pair this sheet with our{" "}
              <Link
                href="/resources/templates/caiq-v4-excel-template"
                className="text-[#074E34] underline underline-offset-2 hover:text-[#28664A]"
              >
                CAIQ v4 Excel template breakdown
              </Link>
              .
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DOMAINS.map((domain) => (
                <div
                  key={domain.code}
                  className="p-5 bg-white rounded-xl border border-[#E7E5DE] shadow-sm"
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="font-semibold text-sm text-[#1A1C19]">
                      <span className="font-mono text-[#074E34] mr-1.5">[{domain.code}]</span>
                      {domain.name}
                    </h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5DE] text-[#566155] shrink-0">
                      {domain.count} Qs ({domain.weight})
                    </span>
                  </div>
                  <p className="text-xs text-[#566155] leading-relaxed">{domain.examples}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 rounded-xl bg-[#EBF3EF]/60 border border-[#C2DDD0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#074E34]">
              <span>Total Workbook Allocation: 10 + 12 + 10 + 8 + 8 + 6 + 8 + 6 = 68 Controls</span>
              <span>Scoring Weight Sum: 100%</span>
            </div>
          </section>

          {/* Column Schema Specification */}
          <section className="mb-12">
            <div className="flex items-center gap-2.5 mb-3">
              <Table2 className="w-5 h-5 text-[#074E34]" />
              <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
                Standard 7-Column Excel Workbook Specification
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Structure Sheet 1 (<code className="font-mono text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">Assessment_68Q</code>) with the seven columns below so automated risk-scoring formulas on Sheet 2 (<code className="font-mono text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">Risk_Summary</code>) evaluate cleanly without manual parsing.
            </p>
            <div className="overflow-x-auto my-6 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Column
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Header Name
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Validation &amp; Engineering Rule
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {EXCEL_COLUMNS.map((item) => (
                    <tr key={item.col} className="hover:bg-[#FAF9F6]/60">
                      <td className="p-3.5 text-sm font-mono text-[#074E34] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {item.col}
                      </td>
                      <td className="p-3.5 text-sm font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {item.header}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {item.rule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 34-Row Copyable Excel Framework Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Copyable Vendor Security Questionnaire Excel Framework (34 Core Rows)
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Copy this core 34-row control table directly into Excel or Google Sheets as your baseline assessment tab, or extend each domain to the full 68-row allocation using the domain rules above. Every row pairs a specific control question with its SOC 2 / ISO 27001 mapping and the exact audit artifact required to close the item during procurement review.
            </p>
            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Row ID
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Domain
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Control Question
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Mapped SOC 2 / ISO 27001 Control
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Expected Evidence
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {FRAMEWORK_ROWS.map((row) => (
                    <tr key={row.id} className="hover:bg-[#FAF9F6]/60">
                      <td className="p-3.5 text-sm font-mono font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.domain}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top min-w-[260px]">
                        {row.question}
                      </td>
                      <td className="p-3.5 text-sm font-mono text-[#566155] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.mapping}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top min-w-[180px]">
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
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="Automated filling of vendor Excel spreadsheet rows using SOC 2 Type II citations"
            caption="Figure 2: Auto-populating all 68 Excel rows directly from uploaded SOC 2 reports and security policies."
          />

          {/* Excel Formatting & Data Validation Rules */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-12 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-[#074E34]" />
              <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
                Excel Formatting Rules: Protecting Data Validation &amp; Scoring Macros
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              The single most common reason a vendor questionnaire gets rejected back to the supplier is spreadsheet schema corruption. Enterprise TPRM teams embed <code className="font-mono text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">=COUNTIFS()</code>, <code className="font-mono text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">=SUMPRODUCT()</code>, and VBA macros inside their Excel workbooks to auto-calculate inherent vs. residual risk scores. Follow these strict formatting rules when authoring or completing a <code className="font-mono text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">.xlsx</code> assessment:
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#074E34] shrink-0 mt-0.5" />
                <div className="text-sm text-[#566155] leading-relaxed">
                  <strong className="text-[#1A1C19]">
                    Never overwrite Data Validation dropdowns with free prose:
                  </strong>{" "}
                  If the Status cell (<code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">Column E</code>) restricts values to <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">Yes | Partial | No | N/A</code>, pasting a sentence like &ldquo;Yes, enforced via Okta SAML&rdquo; breaks conditional formatting and causes the summary tab to score the row as zero or throw <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">#VALUE!</code>. Always select the exact enum token and place explanatory context in the adjacent Implementation Note column.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                <div className="text-sm text-[#566155] leading-relaxed">
                  <strong className="text-[#1A1C19]">
                    Do not merge cells, insert rows, or rename worksheet tabs:
                  </strong>{" "}
                  Buyer scoring tabs reference exact cell ranges (for example, <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">Assessment_68Q!E2:E69</code>) and hidden lookup sheets (<code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">_ValidationLists</code>). Converting <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">.xlsx</code> to CSV or Google Sheets and re-exporting often strips hidden data-validation ranges and breaks XML workbook metadata.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                <div className="text-sm text-[#566155] leading-relaxed">
                  <strong className="text-[#1A1C19]">
                    Separate narrative commentary from evidence citations:
                  </strong>{" "}
                  Keep Implementation Notes concise (2–4 sentences describing technical scope, e.g. &ldquo;AES-256-GCM at rest via AWS KMS with 365-day automated key rotation&rdquo;) and isolate audit pointers inside the Required Evidence Citation column so reviewers can verify claims in seconds.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                <div className="text-sm text-[#566155] leading-relaxed">
                  <strong className="text-[#1A1C19]">
                    Sanitize leading formula characters in text cells:
                  </strong>{" "}
                  Never start an Implementation Note with <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">=</code>, <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">+</code>, <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">-</code>, or <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">@</code> (such as bullet lists starting with <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">- MFA enabled</code>). Excel interprets unescaped leading hyphens or equals signs as live formulas, triggering <code className="font-mono text-xs bg-[#FAF9F6] px-1 rounded border border-[#E7E5DE]">#NAME?</code> errors or security scanner warnings.
                </div>
              </div>
            </div>
          </section>

          {/* Buyer & Vendor Operational Workflow */}
          <section className="mb-12 space-y-6">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              How Buyers Score and Vendors Auto-Fill All 68 Rows
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              For procurement and GRC analysts, this 68-row workbook acts as a deterministic triage gate before granting production API or PII access. Rows marked <code className="font-mono text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">No</code> or <code className="font-mono text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">Partial</code> on Tier-1 controls, such as MFA enforcement (<code className="font-mono text-xs">IAM-02</code>), annual pen testing (<code className="font-mono text-xs">APP-01</code>), or zero-retention AI (<code className="font-mono text-xs">AI-02</code>), trigger either a compensating-control addendum or a pre-contract remediation SLA. For full scoring rubrics and risk-tier weighting formulas, see our{" "}
              <Link
                href="/resources/vendor-security-questionnaire-guide"
                className="text-[#074E34] underline underline-offset-2 hover:text-[#28664A]"
              >
                Vendor Security Questionnaire Guide
              </Link>
              .
            </p>
            <div className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#074E34]" />
                <h3 className="font-sans text-xl font-semibold text-[#1A1C19]">
                  3-Step Automated Excel Completion Workflow
                </h3>
              </div>
              <p className="text-sm text-[#566155] leading-relaxed">
                If an enterprise buyer sends you a custom 68-question Excel workbook, your security or solutions engineering team does not need to spend 8 hours cross-referencing PDFs. Security Review Ready preserves the buyer&apos;s exact <code className="font-mono text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">.xlsx</code> structure while populating every cell with verifiable evidence:
              </p>
              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                    <strong className="text-[#1A1C19]">1. Index Your Verified Compliance Vault:</strong> Upload your SOC 2 Type II report, ISO 27001 Statement of Applicability, penetration test executive summary, and DPA/sub-processor register inside an{" "}
                    <Link
                      href="/security"
                      className="text-[#074E34] underline underline-offset-2 hover:text-[#28664A]"
                    >
                      isolated tenant vault
                    </Link>
                    .
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                    <strong className="text-[#1A1C19]">2. Cited Drafts &amp; Dropdown Matching:</strong> Our parser maps each question to exact document citations (title, section, and page number) and selects the exact valid token from the buyer&apos;s Data Validation dropdown rather than overwriting it with free text.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                    <strong className="text-[#1A1C19]">3. Formula-Safe Native .xlsx Export:</strong> Review every answer side-by-side against its source PDF page in our verification workbench, then export directly back into the buyer&apos;s original Excel file with all macros, conditional formatting, and formulas intact.{" "}
                    <Link
                      href="/how-it-works"
                      className="text-[#074E34] underline underline-offset-2 hover:text-[#28664A]"
                    >
                      See how the Excel preservation engine works
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Related Frameworks */}
          <section className="mb-12">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4">
              Related Security Questionnaire Templates &amp; Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/resources/security-questionnaire-template"
                className="group p-5 bg-white rounded-xl border border-[#E7E5DE] hover:border-[#074E34] transition-colors shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono text-[#074E34] uppercase tracking-wider">
                    Core Template
                  </span>
                  <h3 className="font-semibold text-sm text-[#1A1C19] mt-1 mb-2 group-hover:text-[#074E34]">
                    Security Questionnaire Template Hub
                  </h3>
                  <p className="text-xs text-[#566155] leading-relaxed">
                    Compare SIG Lite, VSAQ, and modular SaaS security assessment templates.
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#074E34]">
                  View Template <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                href="/resources/templates/caiq-v4-excel-template"
                className="group p-5 bg-white rounded-xl border border-[#E7E5DE] hover:border-[#074E34] transition-colors shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono text-[#074E34] uppercase tracking-wider">
                    CSA Framework
                  </span>
                  <h3 className="font-semibold text-sm text-[#1A1C19] mt-1 mb-2 group-hover:text-[#074E34]">
                    CAIQ v4.0.3 Excel Template
                  </h3>
                  <p className="text-xs text-[#566155] leading-relaxed">
                    Full Cloud Security Alliance Consensus Assessments Initiative Questionnaire breakdown.
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#074E34]">
                  Explore CAIQ v4 <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                href="/resources/vendor-security-questionnaire-guide"
                className="group p-5 bg-white rounded-xl border border-[#E7E5DE] hover:border-[#074E34] transition-colors shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono text-[#074E34] uppercase tracking-wider">
                    Playbook
                  </span>
                  <h3 className="font-semibold text-sm text-[#1A1C19] mt-1 mb-2 group-hover:text-[#074E34]">
                    Vendor Security Questionnaire Guide
                  </h3>
                  <p className="text-xs text-[#566155] leading-relaxed">
                    End-to-end TPRM scoring methodology, SLAs, and response automation workflow.
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#074E34]">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            source="Vendor Security Questionnaire Excel Template"
            badge="Free 24-Hour Evaluation"
            heading="Get This 68-Question Excel Workbook Answered Free"
            description="Have a customer vendor assessment spreadsheet waiting on your desk? Submit your .xlsx questionnaire and compliance documentation to receive 100% cited draft responses in under 24 hours with zero formula corruption."
            buttonText="Auto-Fill My Questionnaire Free"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
