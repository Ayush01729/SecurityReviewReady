import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  FileText,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Layers,
  Users,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Vendor Risk Questionnaire (VRQ): Complete Guide",
  description:
    "Master any vendor risk questionnaire (VRQ). Covers the 6 core assessment pillars, SIG/CAIQ alignment, risk scoring, and 24-hour AI automation.",
  alternates: {
    canonical: "/resources/vendor-risk-questionnaire",
  },
  openGraph: {
    title: "Vendor Risk Questionnaire (VRQ): Complete Guide",
    description:
      "Master any vendor risk questionnaire (VRQ). Covers the 6 core assessment pillars, SIG/CAIQ alignment, risk scoring, and 24-hour AI automation.",
    url: "https://securityreviewready.com/resources/vendor-risk-questionnaire",
    siteName: "Security Review Ready",
    type: "article",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://securityreviewready.com" },
    { "@type": "ListItem", position: 2, name: "Resources & Guides", item: "https://securityreviewready.com/resources" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Vendor Risk Questionnaire Guide",
      item: "https://securityreviewready.com/resources/vendor-risk-questionnaire",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://securityreviewready.com/resources/vendor-risk-questionnaire#article",
  headline: "Vendor Risk Questionnaire (VRQ): Complete Guide",
  description:
    "Master any vendor risk questionnaire (VRQ). Covers the 6 core assessment pillars, SIG/CAIQ alignment, risk scoring, and 24-hour AI automation.",
  datePublished: "2026-11-01T00:00:00Z",
  dateModified: "2026-12-06T00:00:00Z",
  author: { "@type": "Person", name: "Security Review Ready Team" },
  publisher: {
    "@type": "Organization",
    name: "Security Review Ready",
    url: "https://securityreviewready.com",
  },
  wordCount: 1850,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is customer data encrypted at rest and in transit, and how are encryption keys managed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All customer data is encrypted at rest using AES-256 via cloud KMS with automatic 90-day key rotation, and in transit via TLS 1.3 (minimum TLS 1.2) with HSTS enforced. Cryptographic keys are logically isolated from application compute workloads and restricted to automated IAM service roles.",
      },
    },
    {
      "@type": "Question",
      name: "Does your platform enforce SSO, MFA, and least-privilege access for internal production systems?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Administrative access to production infrastructure requires hardware-backed or TOTP MFA through centralized SAML 2.0 SSO, coupled with role-based access control (RBAC) and quarterly access reviews. Terminated personnel have access revoked automatically via identity provider webhooks within 1 hour.",
      },
    },
    {
      "@type": "Question",
      name: "What is your guaranteed Recovery Time Objective (RTO) and Recovery Point Objective (RPO), and how often are backups tested?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Production workloads maintain a 4-hour RTO and 1-hour RPO using continuous write-ahead log shipping and encrypted cross-region snapshots. Automated database restore verification runs weekly, and full disaster recovery failover tabletop exercises are executed and documented annually.",
      },
    },
    {
      "@type": "Question",
      name: "What is your notification timeline if a security incident affects customer data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Under our Incident Response Plan, confirmed security incidents impacting customer data are escalated to affected enterprise customers without undue delay and no later than 24–48 hours after confirmation, in alignment with contractual DPA and GDPR Article 33 obligations.",
      },
    },
  ],
};

const SIX_PILLARS = [
  {
    title: "1. Cryptography & Data Protection",
    desc: "Encryption standards (AES-256 KMS at rest, TLS 1.3 in transit), key rotation policies, tokenization, and logical database multi-tenancy isolation.",
  },
  {
    title: "2. Identity & Access Governance",
    desc: "Mandatory SSO/SAML, role-based access control (RBAC), phishing-resistant MFA, bastion/PAM enforcement, and automated offboarding de-provisioning.",
  },
  {
    title: "3. Incident Management & SLAs",
    desc: "Mean time to detect and respond (MTTD/MTTR), documented forensic runbooks, 24h–72h breach notification clauses, and annual external pen tests.",
  },
  {
    title: "4. Third-Party Sub-processor Governance",
    desc: "Annual due diligence for infrastructure and AI sub-processors (AWS, GCP, Datadog), signed DPAs, and 30-day advance change notification registers.",
  },
  {
    title: "5. Disaster Recovery & RTO/RPO",
    desc: "Multi-availability-zone resilience, immutable cross-region backups, Recovery Time Objectives (RTO < 4h), and Recovery Point Objectives (RPO < 1h).",
  },
  {
    title: "6. Formal Compliance Certifications",
    desc: "Independent auditor-attested SOC 2 Type II reports with zero material exceptions, ISO/IEC 27001:2022 certificates, and CSA CAIQ v4 self-attestations.",
  },
];

const PILLAR_TABLE_ROWS = [
  {
    pillar: "1. Data Encryption & Key Management",
    question: "Are production databases and backups encrypted with AES-256, and are KMS keys rotated automatically?",
    artifact: "SOC 2 Type II CC6.1 / CC6.7 section, Encryption Policy, AWS/GCP KMS rotation screenshot",
    sla: "100% encrypted at rest & in transit; annual or 90-day key rotation",
  },
  {
    pillar: "2. Identity & Access Control",
    question: "How do you enforce MFA, least privilege, and immediate revocation upon employee termination?",
    artifact: "Access Control Policy, Quarterly User Access Review log, Okta/Entra SSO policy export",
    sla: "MFA 100% enforced; de-provisioning <= 1 hour on termination",
  },
  {
    pillar: "3. Incident Response & Testing",
    question: "What is your customer breach notification SLA and when was your last third-party penetration test?",
    artifact: "Incident Response Plan (IRP), redacted Executive Pen-Test Summary (< 12 months old)",
    sla: "24h–48h customer notification; Critical CVEs patched <= 7–15 days",
  },
  {
    pillar: "4. Sub-processor Governance",
    question: "Which fourth-party sub-processors process customer data, and how do you audit their controls?",
    artifact: "Published Sub-processor List, signed DPA templates, annual vendor SOC 2 review log",
    sla: "Annual review of all Critical/High sub-processors; 30-day advance notice",
  },
  {
    pillar: "5. Disaster Recovery (RTO/RPO)",
    question: "What are your contractual RTO and RPO targets, and when did you last test a full restore?",
    artifact: "Business Continuity / DR Plan, latest annual DR restore & tabletop test report",
    sla: "RTO <= 4 hours; RPO <= 1 hour; annual documented restore test",
  },
  {
    pillar: "6. Compliance Certifications",
    question: "Do you hold an active SOC 2 Type II report or ISO 27001:2022 certificate covering this product?",
    artifact: "Unmodified SOC 2 Type II report (bridged if > 90 days), ISO 27001 certificate, CAIQ v4",
    sla: "Continuous audit window with zero open high-risk exceptions",
  },
];

const ESCALATION_QUESTIONS = [
  {
    title: "1. AI Training Exclusion & Cross-Border Data Residency",
    trigger:
      "Does your product transmit customer payloads to third-party LLM providers, and are inputs ever retained for foundation model training?",
    whyItEscalates:
      "If a vendor uses consumer API tiers or ambiguous sub-processor clauses, enterprise legal teams treat it as intellectual property leakage and pause procurement.",
    howToAnswer:
      "State the exact inference architecture, confirm zero-data-retention (ZDR) enterprise API agreements, cite your Data Processing Addendum (DPA) AI annex, and specify hosting regions (e.g., AWS us-east-1 or eu-central-1).",
  },
  {
    title: "2. Customer-Managed Encryption Keys (CMEK / BYOK) & Tenant Isolation",
    trigger:
      "Are customer records logically segregated via row-level tenant IDs on shared clusters, or encrypted under tenant-specific KMS keys?",
    whyItEscalates:
      "Financial and healthcare buyers (Tier-1 regulated) reject generic 'AES-256 encrypted' answers when multi-tenant isolation boundaries and key revocation mechanics are unclear.",
    howToAnswer:
      "Document both database-level tenant isolation controls (PostgreSQL RLS or isolated schemas) and whether KMS envelope encryption or optional BYOK is available on Enterprise tiers.",
  },
  {
    title: "3. Critical Vulnerability Remediation SLAs & Open Pen-Test Findings",
    trigger:
      "What is your remediation SLA for CVSS 9.0–10.0 vulnerabilities, and are any High or Critical findings from your latest pen test still open?",
    whyItEscalates:
      "Any unpatched critical finding older than 15 days—or refusing to share an executive attestation letter—triggers immediate CISO risk sign-off requirements.",
    howToAnswer:
      "Provide your documented Vulnerability Management Policy SLAs (e.g., Critical <= 7 days, High <= 30 days) alongside a dated penetration test attestation confirming all Critical/High issues are remediated and retested.",
  },
  {
    title: "4. 24-Hour 'Suspected' vs. 'Confirmed' Breach Notification",
    trigger:
      "Will you notify our security team within 24 hours of a suspected security incident, or only after forensic confirmation?",
    whyItEscalates:
      "Sales teams routinely check 'Yes' to 24-hour notification without reading the nuance between unverified SOC alerts and confirmed unauthorized data access, creating contractual breach exposure.",
    howToAnswer:
      "Align strictly with your signed DPA and Incident Response Plan: specify the exact clock trigger ('upon confirmation of a Security Incident affecting Customer Data') and standard 24–48 hour notification window.",
  },
  {
    title: "5. SOC 2 Type II Carve-Outs, Exceptions & Bridge Letters",
    trigger:
      "Did your latest SOC 2 Type II report contain any qualified opinions, control deviations, or carved-out infrastructure sub-processors?",
    whyItEscalates:
      "Buyers inspect Section 3 and Section 4 of your SOC 2 report. Undisclosed exceptions in change management or user access reviews undermine trust across the entire VRQ.",
    howToAnswer:
      "Disclose any noted deviations proactively with the accompanying management response and remediation proof, and attach a signed bridge letter if the audit period ended more than 90 days ago.",
  },
];

const SAMPLE_QA = [
  {
    q: "How is customer data encrypted at rest and in transit, and how are encryption keys managed?",
    a: "All customer data is encrypted at rest using AES-256 via cloud KMS with automatic 90-day key rotation, and in transit via TLS 1.3 (minimum TLS 1.2) with HSTS enforced. Cryptographic keys are logically isolated from application compute workloads and restricted to automated IAM service roles.",
    citation: "SOC 2 Type II Report §CC6.1 & CC6.7 (p. 24); Cryptographic Key Management Policy v2.4 (§3.1)",
  },
  {
    q: "Does your platform enforce SSO, MFA, and least-privilege access for internal production systems?",
    a: "Yes. Administrative access to production infrastructure requires hardware-backed or TOTP MFA through centralized SAML 2.0 SSO, coupled with role-based access control (RBAC) and quarterly access reviews. Terminated personnel have access revoked automatically via identity provider webhooks within 1 hour.",
    citation: "Information Security Policy v3.2 (§4.2 Access Control); SOC 2 Type II §CC6.2 (p. 19)",
  },
  {
    q: "What is your guaranteed Recovery Time Objective (RTO) and Recovery Point Objective (RPO), and how often are backups tested?",
    a: "Production workloads maintain a 4-hour RTO and 1-hour RPO using continuous write-ahead log shipping and encrypted cross-region snapshots. Automated database restore verification runs weekly, and full disaster recovery failover tabletop exercises are executed and documented annually.",
    citation: "Business Continuity & Disaster Recovery Plan v2.1 (§5.1); 2026 DR Test Summary Report (p. 3)",
  },
  {
    q: "What is your notification timeline if a security incident affects customer data?",
    a: "Under our Incident Response Plan, confirmed security incidents impacting customer data are escalated to affected enterprise customers without undue delay and no later than 24–48 hours after confirmation, in alignment with contractual DPA and GDPR Article 33 obligations.",
    citation: "Incident Response Plan v3.0 (§6.3 External Notification); Standard Customer DPA (§8.2)",
  },
];

export default function VendorRiskQuestionnairePage() {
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
        <div className="max-w-[1040px] mx-auto px-6">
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
            <span className="text-[#074E34] font-medium">Vendor Risk Questionnaire</span>
          </nav>

          <header className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <FileText className="w-3.5 h-3.5" />
              Complete Guide · By Security Review Ready Team · Updated December 2026
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-4 leading-tight">
              Vendor Risk Questionnaires (VRQ): Complete Guide to Inbound Vendor Assessments
            </h1>
            <p className="text-[#566155] text-base sm:text-lg max-w-3xl leading-relaxed mb-4">
              A vendor risk questionnaire (VRQ) evaluates a supplier across 6 core control pillars—Data Encryption, Access Control, Incident Response, Sub-processor Governance, Disaster Recovery (RTO/RPO), and Compliance Certifications (SOC 2 / ISO 27001)—before enterprise procurement grants production data access.
            </p>
            <p className="text-[#566155] text-base sm:text-lg max-w-3xl leading-relaxed">
              Answering a 200-question VRQ manually takes 15–40 engineering hours across scattered policy docs. Using grounded Retrieval-Augmented Generation (RAG) to link answers directly to verified audit paragraphs cuts completion to under 24 hours with zero hallucination risk.
            </p>
          </header>

          <ArticleVisual
            src="/images/vendor-risk-tiering-tree.svg"
            width={1040}
            height={395}
            alt="Vendor risk questionnaire tiering flow across Critical, High, and Low supplier categories"
            caption="Figure 1: How buyers match VRQ complexity to vendor production data exposure."
          />

          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              The 6 Core Pillars of an Enterprise Vendor Risk Assessment
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Whether an enterprise buyer sends a bespoke 180-row Excel workbook, a Shared Assessments SIG Lite template, or a portal-based{" "}
              <Link href="/resources/third-party-risk-assessment-questionnaire" className="text-[#28664A] font-medium hover:underline">
                third-party risk assessment questionnaire
              </Link>
              , virtually every control check maps back to six foundational domains. Procurement and Third-Party Risk Management (TPRM) analysts score each domain independently—meaning a strong SOC 2 report does not compensate for vague incident notification commitments or untested disaster recovery SLAs.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {SIX_PILLARS.map((pillar, idx) => (
                <div key={idx} className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-[#1A1C19] text-base mb-2">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Pillar
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Sample Buyer Question
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Mandatory Proof Artifact
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Target SLA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PILLAR_TABLE_ROWS.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.pillar}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.question}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.artifact}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.sla}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <Layers className="w-4 h-4" />
              RFP Terminology &amp; Scope
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              VRQ vs. DDQ vs. VSA: Distinguishing Terminology in Enterprise Procurement RFPs
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Enterprise buyers rarely use consistent naming across procurement portals, legal redlines, and InfoSec intake forms. Knowing whether an inbound request is a VRQ, a DDQ, or a VSA prevents your engineering team from answering financial governance prompts with infrastructure diagrams—or missing technical control evidence on a deep security audit.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#1A1C19] text-base mb-2">
                  VRQ (Vendor Risk Questionnaire)
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed mb-3">
                  The umbrella third-party risk intake used by TPRM and procurement teams. Combines InfoSec controls, business continuity, privacy compliance, fourth-party sub-processors, and operational resilience into a single risk-tiered workbook (often 80–350 questions).
                </p>
                <p className="text-xs font-mono text-[#074E34]">
                  Common formats: SIG Lite / SIG Core, OneTrust, Whistic, Custom Excel
                </p>
              </div>

              <div className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#1A1C19] text-base mb-2">
                  DDQ (Due Diligence Questionnaire)
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed mb-3">
                  Broader commercial, legal, corporate structure, financial viability, ESG, and privacy diligence issued during enterprise RFPs or M&amp;A reviews. Security typically represents 30–50% of a DDQ alongside insurance, litigation history, and corporate governance.
                </p>
                <p className="text-xs font-mono text-[#074E34]">
                  Explore:{" "}
                  <Link href="/resources/ddq-automation" className="underline hover:text-[#28664A]">
                    DDQ Automation
                  </Link>
                </p>
              </div>

              <div className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#1A1C19] text-base mb-2">
                  VSA (Vendor Security Assessment)
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed mb-3">
                  A strictly technical InfoSec control evaluation owned by the buyer&apos;s security engineering or AppSec team. Focuses heavily on cryptography, IAM, Kubernetes/cloud hardening, SDLC, vulnerability SLAs, and penetration test evidence.
                </p>
                <p className="text-xs font-mono text-[#074E34]">
                  Common formats: CSA CAIQ v4, VSAQ, HECVAT
                </p>
              </div>
            </div>

            <p className="text-sm text-[#566155] leading-relaxed">
              Standardized industry templates reduce duplicate work when buyers accept them: the Cloud Security Alliance{" "}
              <Link href="/resources/caiq-v4-guide" className="text-[#28664A] font-medium hover:underline">
                CAIQ v4 framework
              </Link>{" "}
              covers 261 cloud-specific control assertions across 17 domains, while our{" "}
              <Link href="/resources/vendor-security-questionnaire-guide" className="text-[#28664A] font-medium hover:underline">
                vendor security questionnaire guide
              </Link>{" "}
              and{" "}
              <Link href="/resources/due-diligence-questionnaire-checklist" className="text-[#28664A] font-medium hover:underline">
                50-point due diligence checklist
              </Link>{" "}
              detail how to map one canonical policy repository across all three assessment types.
            </p>
          </section>

          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              How Enterprise TPRM Teams Score Risk Tiers (Critical, High, and Low)
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Before issuing a VRQ, buyers run an inherent risk triage based on data sensitivity, system integration depth, and operational criticality. Vendors storing regulated PII, PHI, payment data, or connecting directly to production identity providers are automatically classified as <strong>Critical (Tier 1)</strong> or <strong>High (Tier 2)</strong>, triggering full 200+ question SIG/custom assessments plus mandatory evidence uploads.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              Once your completed VRQ is returned, the buyer calculates <strong>residual risk</strong> by weighting unanswered controls, missing artifacts, and contractual exceptions—often pairing questionnaire findings with outside-in cyber telemetry as detailed in our{" "}
              <Link href="/compare/panorays-vs-riskiq" className="text-[#074E34] underline underline-offset-2 font-medium hover:text-[#28664A]">Panorays vs RiskIQ external attack surface vs TPRM</Link>{" "}
              comparison. Even a single missing penetration test summary or ambiguous encryption response lowers the residual score below the procurement threshold—halting contract signature until a follow-up remediation call is scheduled.
            </p>
          </section>

          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <AlertTriangle className="w-4 h-4" />
              Deal-Stalling Edge Cases
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              The 5 Edge-Case Questions That Trigger Automatic Tier-1 CISO Escalation
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Ninety percent of a VRQ can be satisfied with standard SOC 2 and policy citations. The remaining ten percent contains nuanced edge-case questions that automated procurement portals flag for immediate manual review by the buyer&apos;s CISO or Risk Committee. Answering these accurately on the first submission eliminates weeks of back-and-forth security calls.
            </p>

            <div className="space-y-4">
              {ESCALATION_QUESTIONS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E7E5DE] rounded-xl p-5 sm:p-6 shadow-sm"
                >
                  <h3 className="font-semibold text-[#1A1C19] text-base mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm font-mono bg-[#FAF9F6] border border-[#E7E5DE] rounded-lg px-3.5 py-2.5 text-[#1A1C19] mb-3">
                    &ldquo;{item.trigger}&rdquo;
                  </p>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed mb-2">
                    <strong className="text-[#1A1C19]">Why it escalates:</strong> {item.whyItEscalates}
                  </p>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                    <strong className="text-[#074E34]">Practitioner response pattern:</strong> {item.howToAnswer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <ArticleVisual
            src="/images/excel-formula-preservation.svg"
            width={1040}
            height={375}
            alt="VRQ Excel export keeping buyer formulas, validation dropdowns, and citation references intact"
            caption="Figure 2: Exporting completed VRQ spreadsheets with page-level proof and preserved formulas."
          />

          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <ShieldCheck className="w-4 h-4" />
              Model Responses
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Sample VRQ Q&amp;A: Audit-Ready Answers With Evidence Citations
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Enterprise reviewers reject one-word &ldquo;Yes&rdquo; replies because they cannot verify control implementation without hunting through PDFs. High-converting VRQ responses combine a direct control assertion, specific technical parameters (algorithms, SLAs, cadence), and an exact artifact citation.
            </p>

            <div className="space-y-4">
              {SAMPLE_QA.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E7E5DE] rounded-xl p-5 sm:p-6 shadow-sm"
                >
                  <h3 className="font-semibold text-[#1A1C19] text-base mb-2 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#074E34] shrink-0 mt-1" />
                    <span>{item.q}</span>
                  </h3>
                  <p className="text-sm text-[#566155] leading-relaxed mb-3 pl-6">{item.a}</p>
                  <p className="text-xs font-mono text-[#074E34] bg-[#EBF3EF] border border-[#C2DDD0] rounded px-3 py-1.5 inline-block ml-6">
                    Cited Proof: {item.citation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <Users className="w-4 h-4" />
              Fractional Security Operations
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Multi-Client VRQ Scaling for vCISOs and Security Consultancies
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              For a single B2B SaaS startup, an inbound VRQ is a quarterly distraction. For a vCISO managing 15–30 portfolio clients, simultaneous customer questionnaires become a margin bottleneck. Every client operates a slightly different stack—Client A runs AWS with Okta and a SOC 2 Type II report; Client B runs GCP with Entra ID and an ISO 27001:2022 certificate—so copy-pasting answers across shared spreadsheets introduces severe cross-client accuracy risk.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Scaling a{" "}
              <Link href="/resources/vciso-security-questionnaire-automation" className="text-[#28664A] font-medium hover:underline">
                vCISO security questionnaire automation workflow
              </Link>{" "}
              requires strict tenant-isolated knowledge vaults. Each client&apos;s SOC 2 report, penetration test attestation, DPA, and internal policies must be indexed inside its own boundary so retrieval never leaks another client&apos;s architecture, RTO/RPO numbers, or sub-processor list.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              When inbound Excel workbooks arrive with locked macros, conditional scoring formulas, and multi-tab data validation dropdowns (such as SIG Core or custom bank spreadsheets), preserving the buyer&apos;s exact spreadsheet structure is equally critical. Security analysts can generate 85–95% evidence-cited draft completions in minutes, verify page-level citations in a unified review queue, and deliver final buyer-native Excel exports without breaking a single VLOOKUP or compliance dropdown.
            </p>
          </section>

          <section className="mb-14 bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4">
              How Security Review Ready Automates Vendor Risk Assessments
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-4">
              Rather than having fractional CISOs or sales engineers spend 15–40 hours copy-pasting from outdated documentation, Security Review Ready links directly to your SOC 2 Type II audit reports, internal policies, and trust center URLs. Our grounded RAG engine parses the buyer&apos;s custom spreadsheet or portal questions, maps each item to verified evidence, drafts accurate responses, and displays the exact document section and page number for rapid human sign-off.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed mb-5">
              Learn more about our{" "}
              <Link href="/how-it-works" className="text-[#28664A] font-medium hover:underline">
                citation-grounded workflow
              </Link>{" "}
              and{" "}
              <Link href="/security" className="text-[#28664A] font-medium hover:underline">
                zero-data-retention security architecture
              </Link>
              , or explore related guides below.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/resources/third-party-risk-assessment-questionnaire"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1"
              >
                Third-Party Risk Assessment Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/vendor-security-questionnaire-guide"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1"
              >
                Vendor Security Questionnaire Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/vciso-security-questionnaire-automation"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1"
              >
                vCISO Questionnaire Automation <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/ddq-automation"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1"
              >
                Explore DDQ Automation <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/due-diligence-questionnaire-checklist"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1"
              >
                50-Point Due Diligence Checklist <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/caiq-v4-guide"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1"
              >
                Read CAIQ v4 Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          <InlineCta
            source="Vendor Risk Questionnaire Guide"
            heading="Complete your pending vendor risk assessment in 24 hours"
            description="Have a 200+ question vendor assessment on your desk? Upload your SOC 2 and security policies, and receive verified, source-cited draft answers for free."
            buttonText="Start Free Questionnaire Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
