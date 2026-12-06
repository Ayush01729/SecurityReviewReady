import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  Scale,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Panorays vs RiskIQ: EASM vs TPRM [2026 Guide]",
  description:
    "Compare Panorays vs RiskIQ (Microsoft Defender EASM) across external attack surface monitoring, third-party vendor scoring, and questionnaire automation.",
  alternates: {
    canonical: "/compare/panorays-vs-riskiq",
  },
  openGraph: {
    title: "Panorays vs RiskIQ: EASM vs TPRM [2026 Guide]",
    description:
      "Compare Panorays vs RiskIQ (Microsoft Defender EASM) across external attack surface monitoring, third-party vendor scoring, and questionnaire automation.",
    url: "https://securityreviewready.com/compare/panorays-vs-riskiq",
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
      name: "Compare",
      item: "https://securityreviewready.com/compare",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Panorays vs RiskIQ",
      item: "https://securityreviewready.com/compare/panorays-vs-riskiq",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Panorays vs RiskIQ: EASM vs TPRM [2026 Guide]",
  description:
    "Compare Panorays vs RiskIQ (Microsoft Defender EASM) across external attack surface monitoring, third-party vendor scoring, and questionnaire automation.",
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
  dateModified: "2026-12-06",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the main difference between Panorays and RiskIQ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "RiskIQ (now Microsoft Defender External Attack Surface Management, or Defender EASM) discovers and monitors your own organization's unknown internet-facing assets, domains, and exposed services. Panorays is a Third-Party Cyber Risk Management (TPRM) platform that evaluates external suppliers by combining outside-in cyber posture scans with automated vendor security questionnaires.",
      },
    },
    {
      "@type": "Question",
      name: "Is RiskIQ still a standalone product or is it Microsoft Defender EASM?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Microsoft acquired RiskIQ in 2021 and integrated its attack surface discovery engine into Microsoft Defender External Attack Surface Management (Defender EASM) within Azure and the Defender portal. Enterprise teams evaluating RiskIQ today are typically evaluating Microsoft Defender EASM alongside threat intelligence feeds.",
      },
    },
    {
      "@type": "Question",
      name: "Can Panorays replace RiskIQ for internal security operations?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually no. While Panorays performs external reconnaissance on vendor domains, it is architected for supplier risk tiering, questionnaire workflows, and procurement governance. SecOps and vulnerability management teams looking to inventory shadow IT cloud assets and feed them into Microsoft Sentinel or Defender for Cloud will find Defender EASM purpose-built for first-party discovery.",
      },
    },
    {
      "@type": "Question",
      name: "Do Panorays or RiskIQ help B2B SaaS vendors answer security questionnaires?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Both tools sit on the buyer or internal enterprise side of the security boundary. Panorays issues questionnaires to suppliers, and RiskIQ maps exposed infrastructure. When B2B SaaS vendors receive Panorays assessments or custom spreadsheets triggered by external ratings, Security Review Ready automates response drafting with exact SOC 2, ISO 27001, and policy citations in under 24 hours.",
      },
    },
    {
      "@type": "Question",
      name: "Why do external attack surface scores often trigger follow-up questionnaires?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Outside-in scanners observe public DNS records, TLS certificates, open ports, and shared CDN or WAF IP addresses without internal architecture context. A marketing subdomain or legacy CNAME can lower an external rating and prompt a buyer to send an urgent questionnaire asking the vendor to prove production isolation, encryption, and access controls.",
      },
    },
  ],
};

const CAPABILITY_ROWS = [
  {
    capability: "Primary User",
    riskiq: "SecOps, SOC analysts, vulnerability management, and threat intelligence teams protecting their own perimeter.",
    panorays: "TPRM managers, procurement security analysts, and CISOs assessing third-party suppliers.",
    srr: "B2B SaaS sales engineers, GRC leads, and vCISOs answering incoming buyer security reviews.",
  },
  {
    capability: "Discovery Scope",
    riskiq: "First-party external attack surface: shadow IT domains, cloud IPs, SSL certificates, and exposed services.",
    panorays: "Third-party supplier attack surface across vendor domains, subsidiary footprints, and fourth-party dependencies.",
    srr: "Inside-out compliance corpus: SOC 2 Type II reports, ISO 27001 controls, penetration tests, and internal policies.",
  },
  {
    capability: "Vendor Questionnaires",
    riskiq: "None. Purely passive and active internet telemetry indexing with no supplier intake workflow.",
    panorays: "Issues customized questionnaires to vendors based on inherent risk tier and external scan findings.",
    srr: "Automates cell-by-cell questionnaire completion for Panorays, Excel, and portal assessments.",
  },
  {
    capability: "False-Positive Context",
    riskiq: "Requires internal asset tagging and SecOps triage to separate active production hosts from deprecated DNS records.",
    panorays: "Relies on vendor dispute workflows when outside-in scans flag shared CDNs, WAFs, or non-production marketing sites.",
    srr: "Eliminates ambiguity upfront by citing authoritative architecture diagrams, scope boundaries, and audit evidence.",
  },
  {
    capability: "Evidence & Audit Grounding",
    riskiq: "Public DNS, WHOIS, banner grabs, and Microsoft threat intelligence enrichment.",
    panorays: "External posture scorecards combined with self-reported vendor attestations and uploaded artifacts.",
    srr: "Every generated answer maps to exact page, section, and control citations from verified security documentation.",
  },
  {
    capability: "Remediation & Dispute Workflow",
    riskiq: "Generates asset inventories and CVE alerts routed to internal ticketing or Microsoft Defender for Cloud.",
    panorays: "Tracks vendor remediation plans and allows suppliers to contest inaccurate external findings inside the portal.",
    srr: "Drafts clear, auditor-ready explanations and remediation context so sellers clear buyer reviews without engineering bottlenecks.",
  },
  {
    capability: "Deployment Time",
    riskiq: "Fast seed-domain discovery in Azure; full enterprise asset classification and triage take ongoing SecOps effort.",
    panorays: "SaaS onboarding for vendor lists is quick, while enterprise TPRM policy tuning spans weeks.",
    srr: "Zero-setup pilot: upload your compliance docs and questionnaire to receive cited answers in under 24 hours.",
  },
  {
    capability: "Pricing Model",
    riskiq: "Microsoft Azure consumption pricing per billable external asset per day.",
    panorays: "Annual enterprise SaaS subscription scaled by number of monitored third-party vendors and tier.",
    srr: "Transparent vendor-side turnaround and subscription tiers built for fast-moving SaaS revenue teams.",
  },
];

export default function PanoraysVsRiskiqPage() {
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
            <Link href="/compare" className="hover:text-[#1A1C19] transition-colors">
              Compare
            </Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">Panorays vs RiskIQ</span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="flex items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                EASM vs TPRM Guide
              </span>
              <span>Updated December 2026</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-5">
              Panorays vs RiskIQ: EASM vs TPRM [2026 Guide]
            </h1>
            <p className="text-base sm:text-lg text-[#1A1C19] leading-relaxed mb-4">
              Panorays vs RiskIQ (now Microsoft Defender EASM) compares two distinct security categories: RiskIQ discovers and monitors your own organization&apos;s unknown external internet-facing assets and attack surface (EASM), while Panorays evaluates third-party suppliers using external cyber ratings paired with vendor risk questionnaires (TPRM).
            </p>
            <p className="text-base text-[#566155] leading-relaxed">
              If you are a CISO buying tooling to map shadow IT domains, RiskIQ/Defender EASM fits; if you run third-party vendor risk intake, Panorays fits; and if you are a B2B SaaS vendor struggling to answer incoming Panorays or enterprise buyer questionnaires fast, inside-out citation automation clears them in under 24 hours.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-mono text-[#566155]">
              <span>By</span>
              <span className="text-[#1A1C19] font-medium">Security Review Ready Team</span>
            </div>
          </header>

          {/* Direct Verdict Highlight */}
          <section className="bg-[#EBF3EF]/60 rounded-xl border border-[#C2DDD0] p-6 sm:p-7 mb-8 shadow-sm">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#1A1C19] mb-3">
              Which is better, Panorays or RiskIQ (Microsoft Defender EASM)?
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19] leading-relaxed">
              RiskIQ (Microsoft Defender EASM) wins when security operations teams need deep external attack surface discovery and shadow-IT asset mapping for their own organization. Panorays wins when procurement and TPRM teams need to score external third-party vendors and distribute automated risk questionnaires. Neither tool completes inbound customer spreadsheets for software sellers; when your SaaS team receives a Panorays or enterprise buyer workbook, Security Review Ready generates page-cited responses in 24 hours.
            </p>
          </section>

          {/* Quick Verdict Box */}
          <section className="bg-[#EBF3EF]/60 p-6 sm:p-7 rounded-xl border border-[#C2DDD0] shadow-sm mb-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] font-semibold mb-3">
              <Scale className="w-4 h-4" />
              <span>Quick Verdict: Three Different Jobs in the Security Stack</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white p-4 rounded-lg border border-[#E7E5DE]">
                <h2 className="font-semibold text-[#1A1C19] mb-1.5">
                  RiskIQ (Defender EASM)
                </h2>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Best for SecOps teams discovering forgotten cloud endpoints, expired certificates, and shadow IT across their own corporate domains.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#E7E5DE]">
                <h2 className="font-semibold text-[#1A1C19] mb-1.5">
                  Panorays
                </h2>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Best for procurement and TPRM teams scoring external suppliers by combining automated cyber posture scans with tailored vendor questionnaires.
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-[#C2DDD0]">
                <h2 className="font-semibold text-[#074E34] mb-1.5">
                  Security Review Ready
                </h2>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Best for B2B SaaS vendors on the receiving end of Panorays assessments or custom spreadsheets who need 100% SOC 2 cited answers fast.
                </p>
              </div>
            </div>
          </section>

          {/* Visual 1 */}
          <ArticleVisual
            src="/images/inside-out-vs-outside-in.svg"
            width={1040}
            height={395}
            alt="Two-scope architecture diagram comparing own attack surface discovery (RiskIQ) vs vendor TPRM + inside-out questionnaire proof"
            caption="Figure 1: EASM own-domain asset discovery vs third-party risk scoring vs vendor-side questionnaire automation."
          />

          {/* 8-Row Capability Comparison Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              8-Row Capability Comparison: Defender EASM (RiskIQ) vs Panorays vs Security Review Ready
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-4">
              Because buyers frequently conflate external attack surface scanning with vendor risk assessment—and SaaS sellers often wonder why neither tool helps them clear security reviews—the matrix below compares all three workflows side by side across eight operational dimensions.
            </p>
            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Capability
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Microsoft Defender EASM (RiskIQ)
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Panorays
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Security Review Ready
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CAPABILITY_ROWS.map((row) => (
                    <tr key={row.capability} className="hover:bg-[#FAF9F6]/60">
                      <td className="p-3.5 text-sm font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.capability}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.riskiq}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.panorays}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top bg-[#EBF3EF]/25">
                        {row.srr}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Deep Dive: RiskIQ / Microsoft Defender EASM */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-10 shadow-sm space-y-4">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              How RiskIQ (Microsoft Defender EASM) Works
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed">
              RiskIQ pioneered internet-scale passive DNS and attack surface mapping before Microsoft acquired the company in 2021 and rebranded its core asset discovery engine as <strong>Microsoft Defender External Attack Surface Management (Defender EASM)</strong>. Instead of relying on internal agents or cloud API connectors alone, Defender EASM crawls the public internet starting from known seed domains, IP blocks, autonomous system numbers (ASNs), and SSL certificate chains to uncover assets your security team may not realize exist.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed">
              In practice, SecOps engineers deploy Defender EASM to catch shadow IT deployments, forgotten campaign microsites, orphaned cloud storage buckets, dangling DNS records vulnerable to subdomain takeover, and internet-facing services running outdated software. Because it lives natively in the Azure ecosystem, findings feed directly into Microsoft Defender for Cloud and Microsoft Sentinel playbooks.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed">
              What RiskIQ does <em>not</em> do is manage third-party procurement risk. It does not calculate vendor inherent risk tiers, route compliance questionnaires to SaaS suppliers, track SOC 2 report expiration dates, or collect signed security attestations. It tells you what your own organization exposes to attackers on the open internet.
            </p>
          </section>

          {/* Deep Dive: Panorays */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-10 shadow-sm space-y-4">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              How Panorays Works for Third-Party Cyber Risk Management
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed">
              Panorays sits on the opposite side of the organizational boundary. Rather than inventorying your own engineering team&apos;s cloud infrastructure, Panorays is built for TPRM and vendor risk officers evaluating hundreds or thousands of external suppliers. When your procurement team onboards a new SaaS vendor, Panorays runs non-intrusive external reconnaissance against that supplier&apos;s public domains across network, application, and human-factor vectors (such as leaked credentials or email authentication records).
            </p>
            <p className="text-sm text-[#566155] leading-relaxed">
              Crucially, Panorays pairs those external cyber posture ratings with dynamic security questionnaires. Depending on how much sensitive data a supplier processes—and what the external scan uncovers—Panorays adjusts the questionnaire scope and calculates a combined cyber risk rating. If you are comparing Panorays against other buyer-side TPRM networks or exchanges, see our detailed breakdowns of{" "}
              <Link
                href="/compare/panorays-vs-cybergrx"
                className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
              >
                Panorays vs CyberGRX
              </Link>{" "}
              and{" "}
              <Link
                href="/compare/panorays-vs-whistic"
                className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
              >
                Panorays vs Whistic
              </Link>
              .
            </p>
          </section>

          {/* Why Outside-In Scans Create Questionnaire Bottlenecks */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-10 shadow-sm space-y-4">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              Why Outside-In Scans Still Trigger Manual Security Questionnaires
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed">
              Both RiskIQ&apos;s asset engine and Panorays&apos; external scoring module share an inherent architectural limitation: they inspect organizations strictly from the outside in. Public DNS and HTTP header scans cannot verify internal controls that actually determine whether customer data is safe.
            </p>
            <ul className="space-y-3 text-sm text-[#566155] pl-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Shared infrastructure false positives:</strong> Multi-tenant SaaS products frequently sit behind Cloudflare, Fastly, or AWS CloudFront edge IPs. Outside-in scanners can misattribute neighboring tenant ports or legacy marketing CNAMEs to your core production environment.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Invisible internal controls:</strong> No public domain scan can prove AES-256 encryption at rest, KMS key rotation, SSO/SAML enforcement, production RBAC boundaries, employee background checks, or incident response SLAs.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1A1C19]">Unavoidable buyer follow-ups:</strong> Whenever a supplier&apos;s external rating drops—whether on Panorays or another rating engine covered in our{" "}
                  <Link
                    href="/compare/securityscorecard-questionnaire-alternative"
                    className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
                  >
                    SecurityScorecard questionnaire alternative guide
                  </Link>
                  —enterprise buyers immediately send a follow-up spreadsheet or portal questionnaire demanding written remediation proof before signing the MSA.
                </span>
              </li>
            </ul>
          </section>

          {/* Visual 2 */}
          <ArticleVisual
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="Answering incoming vendor questionnaires quickly with exact SOC 2 citations"
            caption="Figure 2: How SaaS suppliers respond to TPRM questionnaires triggered by external risk ratings."
          />

          {/* The Vendor-Side Solution */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-10 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Inside-Out Citation Automation</span>
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              The Vendor Dilemma: Clearing Panorays &amp; Enterprise Reviews Without Burnout
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed">
              If you are a B2B SaaS company selling into mid-market or enterprise accounts, neither RiskIQ nor Panorays solves your bottleneck. Those platforms are bought by your customer&apos;s security team to scrutinize you. When an enterprise buyer assigns a 250-question Panorays assessment or exports a custom SIG Lite workbook, your sales engineers and security leads are left manually hunting through SOC 2 Type II PDFs, ISO 27001 Statements of Applicability, and Notion policy pages.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed">
              <Link
                href="/how-it-works"
                className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
              >
                Security Review Ready
              </Link>{" "}
              flips the workflow to the vendor side using grounded, inside-out proof. You provide the incoming questionnaire alongside your audited compliance reports and policies—handled under strict data isolation documented on our{" "}
              <Link
                href="/security"
                className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
              >
                security and privacy architecture page
              </Link>
              —and our workflow produces complete, cell-ready answers backed by exact document, page, and control citations in under 24 hours.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed">
              Instead of guessing from stale answer libraries or copying generic AI prose that fails buyer audits, every response points straight to verifiable evidence—and explicitly flags any genuine control gaps so your team can address them accurately. If you are evaluating tools specifically to streamline vendor responses around Panorays assessments, explore our{" "}
              <Link
                href="/compare/panorays-alternative"
                className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
              >
                Panorays alternative for vendor response teams
              </Link>
              .
            </p>
          </section>

          {/* Decision Framework */}
          <section className="bg-[#FAF9F6] rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-12 space-y-5">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              Which Platform Should Your Team Choose?
            </h2>
            <div className="space-y-4 text-sm text-[#566155] leading-relaxed">
              <div className="bg-white p-5 rounded-lg border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-[#074E34]" />
                  Choose RiskIQ (Microsoft Defender EASM) if:
                </h3>
                <p>
                  You are a security operations or infrastructure leader trying to map your own organization&apos;s external digital footprint, uncover unknown cloud assets, and route exposed CVE alerts into Microsoft Sentinel or Defender for Cloud.
                </p>
              </div>
              <div className="bg-white p-5 rounded-lg border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-[#074E34]" />
                  Choose Panorays if:
                </h3>
                <p>
                  You are a TPRM, procurement, or GRC leader building a formal vendor risk program to evaluate third-party suppliers using automated external posture scores paired with structured questionnaires.
                </p>
              </div>
              <div className="bg-white p-5 rounded-lg border border-[#C2DDD0]">
                <h3 className="font-semibold text-[#074E34] mb-1.5 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#074E34]" />
                  Choose Security Review Ready if:
                </h3>
                <p>
                  You are a B2B SaaS vendor receiving Panorays assessments, custom Excel workbooks, or enterprise buyer questionnaires—and want verified, SOC 2 and ISO 27001 cited answers delivered in under 24 hours without stalling revenue deals. You can test the workflow directly via a{" "}
                  <Link
                    href="/demo"
                    className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
                  >
                    free 24-hour questionnaire pilot
                  </Link>
                  .
                </p>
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
                  What is the main difference between Panorays and RiskIQ?
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  RiskIQ (now Microsoft Defender External Attack Surface Management, or Defender EASM) discovers and monitors your own organization&apos;s unknown internet-facing assets, domains, and exposed services. Panorays is a Third-Party Cyber Risk Management (TPRM) platform that evaluates external suppliers by combining outside-in cyber posture scans with automated vendor security questionnaires.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Is RiskIQ still a standalone product or is it Microsoft Defender EASM?
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Microsoft acquired RiskIQ in 2021 and integrated its attack surface discovery engine into Microsoft Defender External Attack Surface Management (Defender EASM) within Azure and the Defender portal. Enterprise teams evaluating RiskIQ today are typically evaluating Microsoft Defender EASM alongside threat intelligence feeds.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Can Panorays replace RiskIQ for internal security operations?
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Usually no. While Panorays performs external reconnaissance on vendor domains, it is architected for supplier risk tiering, questionnaire workflows, and procurement governance. SecOps and vulnerability management teams looking to inventory shadow IT cloud assets and feed them into Microsoft Sentinel or Defender for Cloud will find Defender EASM purpose-built for first-party discovery.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Do Panorays or RiskIQ help B2B SaaS vendors answer security questionnaires?
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  No. Both tools sit on the buyer or internal enterprise side of the security boundary. Panorays issues questionnaires to suppliers, and RiskIQ maps exposed infrastructure. When B2B SaaS vendors receive Panorays assessments or custom spreadsheets triggered by external ratings, Security Review Ready automates response drafting with exact SOC 2, ISO 27001, and policy citations in under 24 hours.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Why do external attack surface scores often trigger follow-up questionnaires?
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Outside-in scanners observe public DNS records, TLS certificates, open ports, and shared CDN or WAF IP addresses without internal architecture context. A marketing subdomain or legacy CNAME can lower an external rating and prompt a buyer to send an urgent questionnaire asking the vendor to prove production isolation, encryption, and access controls.
                </p>
              </div>
            </div>
          </section>

          {/* Inline CTA Form */}
          <InlineCta
            source="Panorays vs RiskIQ Comparison"
            badge="Free 24-Hour Evaluation"
            heading="Received a Third-Party Risk Assessment?"
            description="Whether your buyer uses Panorays, Whistic, or an Excel workbook, upload your questionnaire and policies. We deliver complete, source-cited answers within 24 hours at zero cost."
            buttonText="Start Free Questionnaire Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
