import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Lock,
  Layers,
  HelpCircle,
  BookOpen,
  Scale,
  FileSpreadsheet,
  Search,
  Activity,
  GitBranch,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "NIST Vendor Risk Assessment Questionnaire [2027]",
  description:
    "Copy 25 NIST CSF 2.0 and SP 800-161 vendor risk assessment questions with control IDs (GV.SC, PR.AA, PR.DS), evidence mappings, and answers.",
  alternates: {
    canonical: "/resources/nist-vendor-risk-assessment-questionnaire",
  },
  openGraph: {
    title: "NIST Vendor Risk Assessment Questionnaire [2027]",
    description:
      "Copy 25 NIST CSF 2.0 and SP 800-161 vendor risk assessment questions with control IDs (GV.SC, PR.AA, PR.DS), evidence mappings, and answers.",
    url: "https://securityreviewready.com/resources/nist-vendor-risk-assessment-questionnaire",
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
      name: "NIST Vendor Risk Assessment Questionnaire",
      item: "https://securityreviewready.com/resources/nist-vendor-risk-assessment-questionnaire",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": "https://securityreviewready.com/resources/nist-vendor-risk-assessment-questionnaire#article",
  headline: "NIST Vendor Risk Assessment Questionnaire [2027]",
  description:
    "Copy 25 NIST CSF 2.0 and SP 800-161 vendor risk assessment questions with control IDs (GV.SC, PR.AA, PR.DS), evidence mappings, and answers.",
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
    "https://securityreviewready.com/resources/nist-vendor-risk-assessment-questionnaire",
};

const FAQS = [
  {
    q: "What changed for vendor questionnaires in NIST CSF 2.0?",
    a: "CSF 2.0 moved supply chain risk out of Identify (ID.SC) into the new Govern function (GV.SC-01 to GV.SC-10). Buyers now ask directly for executive ownership, criticality tiering, contractual flow-downs (GV.SC-05), joint incident planning (GV.SC-08), and post-contract offboarding (GV.SC-10).",
  },
  {
    q: "Should we use CSF 2.0, SP 800-161, or SP 800-53 Rev 5?",
    a: "Use CSF 2.0 as the scoring spine so SaaS vendors can map straight from SOC 2 or ISO 27001. Layer SP 800-161 Rev 1 controls (SBOM provenance SR-4, flow-downs SA-9) onto Tier 1 software and federal suppliers; save full 800-53 baselines for FedRAMP workloads.",
  },
  {
    q: "Can a SOC 2 Type II report answer a NIST vendor questionnaire?",
    a: "Usually 65% to 75% of technical controls (IAM, encryption, logging, incident response) reuse directly. SOC 2 rarely covers CycloneDX/SPDX SBOMs, fourth-party DPA flow-downs, or written deletion SLAs, so attach a small supplemental packet for those gaps.",
  },
  {
    q: "How many questions should a NIST vendor assessment include?",
    a: "Skip 300-row spreadsheets for low-risk tools. Send 5 to 8 scoping checks to Tier 3 vendors, the 25 questions here to Tier 2 SaaS tools, and 60+ rows plus SBOM and pentest artifacts to Tier 1 production suppliers.",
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

interface QuestionRow {
  num: string;
  controlId: string;
  question: string;
  evidence: string;
  passesReview: string;
}

interface QuestionGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: "govern" | "identify" | "protect" | "detect";
  rows: QuestionRow[];
}

const QUESTION_GROUPS: QuestionGroup[] = [
  {
    id: "govern",
    title: "1. Govern: Supply Chain Risk Management (GV.SC, GV.PO, GV.RR)",
    subtitle: "Tests program ownership, fourth-party tracking, contracts, and ongoing oversight.",
    icon: "govern",
    rows: [
      {
        num: "Q1",
        controlId: "GV.SC-01",
        question: "Do you maintain a C-SCRM or vendor risk policy approved within the last 12 months?",
        evidence: "C-SCRM / Vendor Risk Policy PDF with version history.",
        passesReview: "Covers onboarding, monitoring, and offboarding; dated within 12 months with named approver.",
      },
      {
        num: "Q2",
        controlId: "GV.SC-02",
        question: "How are security duties split between your team, our org, and your cloud providers?",
        evidence: "Shared Responsibility Matrix or SOC 2 CUEC list.",
        passesReview: "Clear owner per layer: IAM, patching, backups, logging, and incident escalation.",
      },
      {
        num: "Q3",
        controlId: "GV.SC-04",
        question: "Do you track all sub-processors ranked by criticality and customer data access?",
        evidence: "Live sub-processor list with service, region, and tier.",
        passesReview: "Includes cloud, CDN, auth, and AI/LLM APIs plus a 30-day change notice SLA.",
      },
      {
        num: "Q4",
        controlId: "GV.SC-06",
        question: "What due diligence runs before onboarding a critical supplier or third-party SDK?",
        evidence: "Redacted vendor intake record and tiering rubric.",
        passesReview: "Pre-production gates covering inherent risk score, SOC 2 review, DPA, and sign-off.",
      },
      {
        num: "Q5",
        controlId: "GV.SC-06 (SP 800-161 SA-9)",
        question: "Do fourth-party contracts flow down security, breach notice, and deletion terms (GV.SC-05/10)?",
        evidence: "Redacted sub-processor DPA clause excerpt.",
        passesReview: "Binding equal-or-stricter clauses, breach SLAs, and post-exit data deletion timelines.",
      },
      {
        num: "Q6",
        controlId: "GV.SC-07",
        question: "How often do you reassess critical suppliers and track open risk exceptions?",
        evidence: "Annual review log and exception tracker (redacted).",
        passesReview: "Annual Tier 1 reviews plus event triggers; every exception has an expiry date.",
      },
      {
        num: "Q7",
        controlId: "GV.SC-08",
        question: "Are key suppliers included in incident planning, breach SLAs, and recovery tests?",
        evidence: "Incident Response Plan vendor section and SLA table.",
        passesReview: "Named emergency contacts, 24 to 72 hour notice SLA, and annual joint drill notes.",
      },
      {
        num: "Q8",
        controlId: "GV.SC-09",
        question: "Which supply chain metrics do you track across the product lifecycle?",
        evidence: "Quarterly KPI slide or compliance dashboard export.",
        passesReview: "Tracks overdue vendor reviews, dependency patch age, or unsigned build counts.",
      },
      {
        num: "Q9",
        controlId: "GV.PO-02",
        question: "How often are security policies reviewed, updated, and acknowledged by staff?",
        evidence: "Policy change log and LMS completion report.",
        passesReview: "Annual plus change-triggered updates; 95%+ employee sign-off within 30 days.",
      },
      {
        num: "Q10",
        controlId: "GV.RR-01",
        question: "Which executive owns supply chain security and reports material risks to leadership?",
        evidence: "Org chart excerpt and governance review cadence.",
        passesReview: "Named CISO or VP Security independent of shipping deadlines; quarterly briefings.",
      },
    ],
  },
  {
    id: "identify",
    title: "2. Identify: Asset & Risk Management (ID.AM, ID.RA)",
    subtitle: "Confirms accurate production inventory and timely flaw detection.",
    icon: "identify",
    rows: [
      {
        num: "Q11",
        controlId: "ID.AM-01",
        question: "How do you inventory laptops, servers, and cloud compute resources?",
        evidence: "MDM (Jamf/Kandji/Intune) and CSPM asset export.",
        passesReview: "Daily automated sync tracking owner, OS patch level, disk encryption, and env tag.",
      },
      {
        num: "Q12",
        controlId: "ID.AM-02",
        question: "Do you inventory all production software, containers, SaaS tools, and external APIs?",
        evidence: "Data-flow diagram and production service catalog.",
        passesReview: "Maps every service touching customer data with clear production boundaries.",
      },
      {
        num: "Q13",
        controlId: "ID.RA-01",
        question: "What automated vulnerability scans run, and what are remediation SLAs?",
        evidence: "Vulnerability Policy SLA table and 30-day scan summary.",
        passesReview: "Continuous or weekly scans; SLAs like Critical 7d, High 30d, Medium 90d.",
      },
      {
        num: "Q14",
        controlId: "ID.RA-01 (SP 800-161 RA-5)",
        question: "How often do external pentests run, and how do you triage dependency zero-days?",
        evidence: "Annual pentest summary letter and CVE runbook.",
        passesReview: "Yearly third-party pentest with retest proof plus KEV emergency patch workflow.",
      },
    ],
  },
  {
    id: "protect",
    title: "3. Protect: IAM, Encryption & Software Integrity (PR.AA, PR.DS, SBOM)",
    subtitle: "Checks access enforcement, cryptography, build integrity, and SBOM delivery.",
    icon: "protect",
    rows: [
      {
        num: "Q15",
        controlId: "PR.AA-01",
        question: "How are workforce and service identities provisioned and revoked on exit?",
        evidence: "Offboarding Policy and SOC 2 CC6.2/CC6.3 sample.",
        passesReview: "HRIS/IdP-driven revocation within 24h standard and immediate for involuntary exits.",
      },
      {
        num: "Q16",
        controlId: "PR.AA-03",
        question: "Is MFA enforced internally, and does the product support SAML 2.0 or OIDC SSO?",
        evidence: "IdP MFA screenshot (Okta/Entra) and SSO docs.",
        passesReview: "FIDO2/phishing-resistant MFA enforced, no shared admins, quarterly access reviews.",
      },
      {
        num: "Q17",
        controlId: "PR.DS-01",
        question: "How is customer data encrypted at rest, and how are KMS keys rotated?",
        evidence: "Encryption Standard and KMS rotation config.",
        passesReview: "AES-256 (or FIPS 140-3 if required); KMS-isolated keys rotated annually or faster.",
      },
      {
        num: "Q18",
        controlId: "PR.DS-02",
        question: "What TLS protocols protect external APIs, webhooks, and internal traffic?",
        evidence: "SSL Labs output and ingress/architecture diagram.",
        passesReview: "TLS 1.3 preferred (1.2 min), HSTS enabled, mTLS or encrypted VPC internally.",
      },
      {
        num: "Q19",
        controlId: "PR.DS-06",
        question: "How do you protect source code, CI/CD pipelines, and build artifacts from tampering?",
        evidence: "Branch protection screenshot and signing config (cosign).",
        passesReview: "Mandatory PR review, isolated runners, and cryptographic artifact signing on deploy.",
      },
      {
        num: "Q20",
        controlId: "SBOM (SP 800-161 SR-4)",
        question: "Can you deliver a CycloneDX or SPDX SBOM for each major release?",
        evidence: "Sample SBOM JSON/XML generated by Syft or Trivy.",
        passesReview: "CI-generated per release with direct and transitive packages, versions, and hashes.",
      },
      {
        num: "Q21",
        controlId: "SBOM (SP 800-161 SA-4 / SR-3)",
        question: "How do you verify provenance and block vulnerable open-source packages pre-build?",
        evidence: "SCA gate rules (Snyk/Dependabot/Grype) and lockfiles.",
        passesReview: "Pinned checksums, vetted registries, and build breaks on Critical CVEs.",
      },
    ],
  },
  {
    id: "detect",
    title: "4. Detect & Respond: Monitoring & Incident Coordination (DE.CM, RS.CO, RS.MA)",
    subtitle: "Verifies runtime visibility, immutable logs, and real breach escalation.",
    icon: "detect",
    rows: [
      {
        num: "Q22",
        controlId: "DE.CM-01",
        question: "How do you monitor networks, cloud control planes, and endpoints for threats?",
        evidence: "GuardDuty/EDR/SIEM alert catalog and on-call flow.",
        passesReview: "24x7 centralized SIEM alerts for IAM escalation, odd egress, and auth spikes.",
      },
      {
        num: "Q23",
        controlId: "DE.CM-01 (SP 800-161 SI-4)",
        question: "Are auth and data-access audit logs immutable and retained for forensics?",
        evidence: "S3 Object Lock / SIEM retention config and CC7.2.",
        passesReview: "Separate tamper-resistant log account, NTP sync, and 365-day minimum retention.",
      },
      {
        num: "Q24",
        controlId: "RS.CO-02",
        question: "What triggers customer breach notice, and what is your binding SLA?",
        evidence: "DPA/MSA breach clause and redacted notice template.",
        passesReview: "24 to 72 hour SLA from confirmation with scope, affected data, and remediation.",
      },
      {
        num: "Q25",
        controlId: "RS.MA-01",
        question: "When was your Incident Response Plan last tested via tabletop or drill?",
        evidence: "IRP summary, latest tabletop notes, and PIR template.",
        passesReview: "Assigned Incident Commander, supply-chain scenario, and drill inside 12 months.",
      },
    ],
  },
];

const OVERLAP_ROWS = [
  {
    domain: "Access & MFA",
    csf: "PR.AA-01, PR.AA-03",
    sp80053: "AC-2, AC-6, IA-2",
    soc2: "CC6.1 to CC6.3",
    reuseNote: "Direct reuse; attach IdP policy for FIDO2/SSO.",
  },
  {
    domain: "Encryption & Keys",
    csf: "PR.DS-01, PR.DS-02",
    sp80053: "SC-8, SC-12, SC-28",
    soc2: "CC6.7",
    reuseNote: "High overlap; note FIPS 140-3 only if required.",
  },
  {
    domain: "Vuln & Pentest",
    csf: "ID.RA-01",
    sp80053: "RA-5, CA-8",
    soc2: "CC7.1",
    reuseNote: "Reuse scan cadence; add external pentest letter.",
  },
  {
    domain: "Monitoring & Logs",
    csf: "DE.CM-01",
    sp80053: "SI-4, AU-2, AU-9",
    soc2: "CC7.2, CC7.3",
    reuseNote: "Direct reuse; state exact retention window.",
  },
  {
    domain: "Incident Response",
    csf: "GV.SC-08, RS.CO-02, RS.MA-01",
    sp80053: "IR-4, IR-6, IR-8",
    soc2: "CC7.4, CC7.5",
    reuseNote: "Attach DPA clause for binding notice SLA.",
  },
  {
    domain: "Supply Chain",
    csf: "GV.SC-01 to GV.SC-10",
    sp80053: "SR-1 to SR-6, SA-9",
    soc2: "CC9.2",
    reuseNote: "Gap: CC9.2 skips flow-downs and exit clauses.",
  },
  {
    domain: "SBOM & Provenance",
    csf: "PR.DS-06 (+ 800-161)",
    sp80053: "SR-4, SA-4(12), CM-14",
    soc2: "CC8.1 (partial)",
    reuseNote: "Gap: provide CycloneDX/SPDX and signing config.",
  },
];

const RELATED_GUIDES = [
  {
    href: "/resources/third-party-risk-assessment-questionnaire",
    label: "Third-Party Risk Assessment Questionnaire",
    desc: "8 TPRM domains, Tier 1 to 3 scoping, and DORA/SEC context.",
  },
  {
    href: "/resources/vendor-risk-questionnaire",
    label: "Vendor Risk Questionnaire (VRQ)",
    desc: "Six scoring pillars buyers use on incoming spreadsheets.",
  },
  {
    href: "/resources/iso-27001-supplier-security-questionnaire",
    label: "ISO 27001 Supplier Questionnaire",
    desc: "Annex A 5.19 to 5.23 supplier checks mapped to evidence.",
  },
  {
    href: "/resources/soc-2-security-questionnaire",
    label: "SOC 2 Security Questionnaire",
    desc: "Map CC1 to CC9 controls and cite Sections I to IV.",
  },
  {
    href: "/resources/security-questionnaire-template",
    label: "Security Questionnaire Template",
    desc: "Copyable spreadsheet layout for intake and responses.",
  },
  {
    href: "/demo",
    label: "See Security Review Ready Live",
    desc: "Inspect citation-grounded drafting on real spreadsheets.",
  },
];

function GroupIcon({ type }: { type: QuestionGroup["icon"] }) {
  if (type === "govern") return <Scale className="w-5 h-5 text-[#28664A]" />;
  if (type === "identify") return <Search className="w-5 h-5 text-[#28664A]" />;
  if (type === "protect") return <Lock className="w-5 h-5 text-[#28664A]" />;
  return <Activity className="w-5 h-5 text-[#28664A]" />;
}

export default function NistVendorRiskAssessmentQuestionnairePage() {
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
        <article className="max-w-[1040px] mx-auto px-6">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-mono text-[#566155]"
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
              NIST Vendor Risk Assessment Questionnaire
            </span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium">
                <FileText className="w-3.5 h-3.5" />
                NIST CSF 2.0 + SP 800-161 · Dec 26, 2026
              </span>
              <span className="flex items-center gap-1 text-xs font-mono text-[#566155]">
                <Clock className="w-3.5 h-3.5" />
                9 min read
              </span>
            </div>

            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#1A1C19] mb-5 leading-tight tracking-tight">
              NIST Vendor Risk Assessment Questionnaire (CSF 2.0 &amp; SP 800-161)
            </h1>

            {/* Direct Answer: P1 & P2 */}
            <p className="text-[#1A1C19] text-base sm:text-lg max-w-3xl leading-relaxed mb-4">
              A <strong>NIST vendor risk assessment questionnaire</strong> measures supplier risk
              using <strong>NIST CSF 2.0</strong> outcomes and{" "}
              <strong>SP 800-161 Rev 1</strong> (C-SCRM) practices. CSF 2.0 moved vendor oversight
              into the new <strong>Govern function (GV.SC)</strong>, making supplier tiering,
              executive ownership, and lifecycle monitoring explicit review requirements.
            </p>
            <p className="text-[#566155] text-sm sm:text-base max-w-3xl leading-relaxed">
              Paired with SP 800-161, buyers go beyond IAM and encryption to test fourth-party
              subcontractors, contractual flow-downs (GV.SC-05 / SA-9), SBOMs (SR-4), and vendor
              offboarding (GV.SC-10), alongside Identify, Protect, Detect, and Respond controls.
              Copy the 25 questions below straight into Excel or your review portal.
            </p>
          </header>

          {/* Figure 1 early */}
          <ArticleVisual
            src="/images/vendor-risk-tiering-tree.svg"
            width={1040}
            height={395}
            alt="Risk-tiered NIST CSF 2.0 and SP 800-161 vendor assessment scoping decision tree"
            caption="Figure 1: Applying NIST CSF 2.0 Govern (GV.SC) and SP 800-161 depth proportionally by supplier risk tier."
          />

          {/* Quick Jump Nav */}
          <section className="mb-12 p-4 sm:p-5 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
            <p className="font-mono text-xs uppercase tracking-wider font-semibold text-[#074E34] mb-3">
              Sections
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { href: "#govern", label: "GV.SC Govern (Q1 to Q10)" },
                { href: "#identify", label: "ID Identify (Q11 to Q14)" },
                { href: "#protect", label: "PR Protect & SBOM (Q15 to Q21)" },
                { href: "#detect", label: "DE/RS Detect & Respond (Q22 to Q25)" },
                { href: "#overlap", label: "800-53 vs CSF 2.0 vs SOC 2" },
                { href: "#buyer-tips", label: "Buyer Tips" },
                { href: "#faq", label: "FAQ" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 rounded-lg bg-[#EBF3EF] hover:bg-[#C2DDD0]/60 text-[#074E34] text-xs font-mono font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </section>

          {/* 25-Question Copyable Table */}
          <section className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-[#28664A]" />
                  25-Question NIST Vendor Risk Table
                </h2>
                <p className="text-sm text-[#566155] mt-1">
                  Select any table to paste into Excel or Sheets. Every row pairs a control ID with
                  the artifact that clears review on the first pass.
                </p>
              </div>
              <Link
                href="/resources/security-questionnaire-template"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#074E34] hover:text-[#28664A] whitespace-nowrap shrink-0"
              >
                Blank Template <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-10">
              {QUESTION_GROUPS.map((group) => (
                <div key={group.id} id={group.id} className="scroll-mt-24">
                  <div className="mb-3">
                    <h3 className="font-sans text-lg sm:text-xl font-semibold text-[#1A1C19] flex items-center gap-2">
                      <GroupIcon type={group.icon} />
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#566155] mt-1">{group.subtitle}</p>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-[#E7E5DE] bg-white shadow-sm">
                    <table className="w-full min-w-[760px] border-collapse text-left">
                      <thead>
                        <tr>
                          <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE] w-[145px]">
                            Control ID
                          </th>
                          <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE] w-[34%]">
                            Assessment Question
                          </th>
                          <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE] w-[24%]">
                            Expected Evidence Artifact
                          </th>
                          <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE]">
                            What Passes Review
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.rows.map((row) => (
                          <tr
                            key={row.num}
                            className="hover:bg-[#FAF9F6]/70 transition-colors align-top"
                          >
                            <td className="p-3.5 text-xs font-mono border-b border-[#E7E5DE]/60 text-[#074E34]">
                              <span className="inline-block font-bold text-[#1A1C19] mr-1.5">
                                {row.num}
                              </span>
                              <span className="block mt-1 px-2 py-0.5 rounded bg-[#EBF3EF] border border-[#C2DDD0] w-fit leading-snug">
                                {row.controlId}
                              </span>
                            </td>
                            <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 leading-relaxed">
                              {row.question}
                            </td>
                            <td className="p-3.5 text-xs sm:text-sm text-[#566155] border-b border-[#E7E5DE]/60 leading-relaxed">
                              {row.evidence}
                            </td>
                            <td className="p-3.5 text-xs sm:text-sm text-[#566155] border-b border-[#E7E5DE]/60 leading-relaxed">
                              {row.passesReview}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Mid-article Figure 2 */}
          <ArticleVisual
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="Mapping NIST vendor questionnaire items to verified SOC 2 and policy citations"
            caption="Figure 2: Linking NIST supply-chain questions directly to exact policy sections and audit report pages."
          />

          {/* Overlap Section */}
          <section id="overlap" className="mb-14 scroll-mt-24">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#28664A]" />
              SP 800-53 Rev 5 vs. CSF 2.0 vs. SOC 2 Overlap
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              You do not need to write 300 answers from scratch when an 800-53 Rev 5 workbook
              arrives. A current SOC 2 Type II PDF covers roughly two-thirds of the technical
              controls; see our{" "}
              <Link
                href="/resources/soc-2-security-questionnaire"
                className="text-[#28664A] underline underline-offset-2 hover:text-[#074E34]"
              >
                SOC 2 security questionnaire guide
              </Link>{" "}
              for section mappings.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              The real gaps sit in supply chain controls: SBOM generation, build signing,
              fourth-party DPA flow-downs, and deletion timelines. Keep a small packet ready for
              those items (and compare ISO forms via our{" "}
              <Link
                href="/resources/iso-27001-supplier-security-questionnaire"
                className="text-[#28664A] underline underline-offset-2 hover:text-[#074E34]"
              >
                ISO 27001 supplier security questionnaire
              </Link>
              ).
            </p>

            <div className="overflow-x-auto rounded-xl border border-[#E7E5DE] bg-white shadow-sm mb-5">
              <table className="w-full min-w-[660px] border-collapse text-left">
                <thead>
                  <tr>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE]">
                      Area
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE]">
                      CSF 2.0
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE]">
                      SP 800-53 Rev 5
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE]">
                      SOC 2 TSC
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/70 border-b border-[#E7E5DE]">
                      Reuse Strategy
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {OVERLAP_ROWS.map((row) => (
                    <tr key={row.domain} className="hover:bg-[#FAF9F6]/70 transition-colors">
                      <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60">
                        {row.domain}
                      </td>
                      <td className="p-3.5 text-xs font-mono text-[#074E34] border-b border-[#E7E5DE]/60">
                        {row.csf}
                      </td>
                      <td className="p-3.5 text-xs font-mono text-[#1A1C19] border-b border-[#E7E5DE]/60">
                        {row.sp80053}
                      </td>
                      <td className="p-3.5 text-xs font-mono text-[#566155] border-b border-[#E7E5DE]/60">
                        {row.soc2}
                      </td>
                      <td className="p-3.5 text-xs sm:text-sm text-[#566155] border-b border-[#E7E5DE]/60">
                        {row.reuseNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-[#F0F7F4] border border-[#C2DDD0] text-sm text-[#566155] flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#074E34] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-[#1A1C19]">Cite exact pages:</strong> Reference{" "}
                <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#C2DDD0]">
                  SOC2-TypeII.pdf, Section IV, CC6.1, p. 42
                </code>{" "}
                instead of vague paragraphs. Reviewers clear cited rows far faster.
              </p>
            </div>
          </section>

          {/* Buyer Administration Tips */}
          <section id="buyer-tips" className="mb-14 scroll-mt-24">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#28664A]" />
              Buyer Administration Tips
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Sending a 250-row workbook to every small SaaS tool creates boilerplate, not signal.
              Four rules keep reviews fast and defensible.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: "1. Risk-Tier Before Sending",
                  body: "Use GV.SC-04 criticality tiers. Tier 3 gets 5 checks; Tier 2 gets these 25 rows; only Tier 1 code or PII suppliers get full SP 800-161 SBOMs.",
                  linkHref: "/resources/third-party-risk-assessment-questionnaire",
                  linkLabel: "TPRM tiering guide",
                  icon: <Layers className="w-4 h-4 text-[#28664A]" />,
                },
                {
                  title: "2. Evidence Over Yes/No Boxes",
                  body: "A bare 'Yes' proves nothing. Ask for an IdP screenshot, SOC 2 page reference, or CycloneDX file, and log missing proof as an open finding.",
                  linkHref: "/resources/vendor-risk-questionnaire",
                  linkLabel: "VRQ scoring pillars",
                  icon: <CheckCircle2 className="w-4 h-4 text-[#28664A]" />,
                },
                {
                  title: "3. Pair with Outside-In Checks",
                  body: "Cross-check TLS versions, HSTS, exposed admin ports, SPF/DMARC, and breach feeds. Mismatches against claimed answers surface right away.",
                  linkHref: "/resources/security-questionnaire-template",
                  linkLabel: "Template checklist",
                  icon: <Search className="w-4 h-4 text-[#28664A]" />,
                },
                {
                  title: "4. Lock Offboarding Upfront",
                  body: "Define GV.SC-10 exit terms before signature: export format, token revocation window, and 30-day data destruction confirmation.",
                  linkHref: "/demo",
                  linkLabel: "See review workflow",
                  icon: <GitBranch className="w-4 h-4 text-[#28664A]" />,
                },
              ].map((tip) => (
                <div
                  key={tip.title}
                  className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm flex flex-col"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {tip.icon}
                    <h3 className="font-sans text-sm sm:text-base font-semibold text-[#1A1C19]">
                      {tip.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed mb-3 flex-1">
                    {tip.body}
                  </p>
                  <Link
                    href={tip.linkHref}
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#074E34] hover:text-[#28664A]"
                  >
                    {tip.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Automation & Accurate Pricing */}
          <section className="mb-14 p-6 rounded-xl bg-white border border-[#C2DDD0] shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-2">
              Drafting Inbound NIST Workbooks Faster
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-3">
              Security Review Ready reads your SOC 2 PDF, policies, and past answers, drafts each
              row with exact page citations, flags missing items like SBOMs explicitly instead of
              fabricating compliance, and exports back into the buyer&apos;s spreadsheet.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed mb-4">
              Run a <strong className="text-[#1A1C19]">$0 free 24-hour pilot</strong> on 1 real
              customer questionnaire (up to 300 rows). Paid plans are{" "}
              <strong className="text-[#1A1C19]">
                starting at $100/month for small teams and customizable based on team size
              </strong>
, with zero annual lock-in.
            </p>
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 text-sm font-mono font-semibold text-[#074E34] hover:text-[#28664A]"
            >
              Inspect the demo <ArrowRight className="w-4 h-4" />
            </Link>
          </section>

          {/* FAQ Section */}
          <section
            id="faq"
            className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-14 shadow-sm scroll-mt-24"
          >
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-5 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              NIST Vendor Risk Assessment FAQ
            </h2>
            <div className="space-y-5 text-sm">
              {FAQS.map((item, idx) => (
                <div
                  key={item.q}
                  className={idx < FAQS.length - 1 ? "border-b border-[#E7E5DE]/60 pb-4" : ""}
                >
                  <h3 className="font-semibold text-[#1A1C19] mb-1.5">{item.q}</h3>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Guides */}
          <section className="mb-14">
            <h2 className="font-sans text-lg font-semibold text-[#1A1C19] mb-4">Related Guides</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {RELATED_GUIDES.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="flex items-start gap-3 p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group"
                >
                  <BookOpen className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A] transition-colors">
                      {guide.label}
                    </p>
                    <p className="text-xs text-[#566155] mt-0.5">{guide.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            source="NIST Vendor Risk Assessment Questionnaire Guide"
            heading="Clear your next NIST questionnaire in under 24 hours"
            description="Send 1 real customer questionnaire (up to 300 rows) with your SOC 2 PDF and policies for a $0 free 24-hour pilot with page citations."
            buttonText="Start $0 Free Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
