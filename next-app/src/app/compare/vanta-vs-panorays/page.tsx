import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  Scale,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  FileSpreadsheet,
  HelpCircle,
  Clock,
  Layers,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Vanta vs Panorays [2027]: GRC vs Buyer TPRM Guide",
  description:
    "Compare Vanta vs Panorays across SOC 2 compliance prep, external vendor risk scoring, pricing, and answering inbound buyer security sheets.",
  alternates: {
    canonical: "/compare/vanta-vs-panorays",
  },
  openGraph: {
    title: "Vanta vs Panorays [2027]: GRC vs Buyer TPRM Guide",
    description:
      "Compare Vanta vs Panorays across SOC 2 compliance prep, external vendor risk scoring, pricing, and answering inbound buyer security sheets.",
    url: "https://securityreviewready.com/compare/vanta-vs-panorays",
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
      name: "Vanta vs Panorays",
      item: "https://securityreviewready.com/compare/vanta-vs-panorays",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": "https://securityreviewready.com/compare/vanta-vs-panorays#article",
  headline: "Vanta vs Panorays [2027]: GRC vs Buyer TPRM Guide",
  description:
    "Compare Vanta vs Panorays across SOC 2 compliance prep, external vendor risk scoring, pricing, and answering inbound buyer security sheets.",
  author: {
    "@type": "Person",
    name: "Security Review Ready Team",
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
  mainEntityOfPage: "https://securityreviewready.com/compare/vanta-vs-panorays",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can Vanta replace Panorays for vendor risk management?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not for a full external TPRM program. Vanta tracks SaaS vendors for your SOC 2 audit (PDFs and review dates), but it does not run continuous outside-in attack surface scans or score hundreds of supplier domains like Panorays.",
      },
    },
    {
      "@type": "Question",
      name: "Can Panorays help my company get SOC 2 Type II or ISO 27001?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Panorays scores third-party suppliers from outside their perimeter. It does not connect to AWS IAM, GitHub, MDM, or HR tools to collect CPA audit evidence. You need a GRC platform like Vanta for SOC 2 or ISO 27001.",
      },
    },
    {
      "@type": "Question",
      name: "Do Vanta or Panorays handle complex customer-sent Excel questionnaires with macros?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Neither preserves strict multi-tab Excel macros, dropdown validations, and cross-sheet scoring formulas. Panorays collects answers in its web portal, and Vanta focuses on flat Q&A drafts. Many teams export their Vanta SOC 2 PDF into Security Review Ready to fill the buyer's exact workbook with page citations in under 24 hours.",
      },
    },
    {
      "@type": "Question",
      name: "Why did an enterprise prospect send me a Panorays review when I already have Vanta?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Large procurement teams standardize on their own TPRM portal even after you share a Vanta Trust Center. Panorays scans your public DNS, TLS, and exposed services, then sends a tiered questionnaire. You still answer inside the portal and dispute any scan false positives.",
      },
    },
    {
      "@type": "Question",
      name: "How much do Vanta, Panorays, and Security Review Ready cost in 2027?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Based on 2027 market estimates, Vanta commonly runs $7,500 to $20,000+ per year and Panorays $15,000 to $30,000+ per year on custom annual contracts. Security Review Ready offers a $0 free 24-hour pilot on one questionnaire (up to 300 rows) and plans starting at $100/month for small teams, customizable by team size, with zero annual lock-in.",
      },
    },
  ],
};

const COMPARISON_ROWS = [
  {
    dimension: "Primary Job",
    vanta: "Internal GRC automation and audit prep for SOC 2 Type II, ISO 27001, and HIPAA.",
    panorays: "Outbound buyer TPRM: scan third-party suppliers and track vendor security reviews.",
    srr: "Inbound questionnaire responder: fill buyer-sent Excel, SIG, CAIQ, and portal sheets with citations.",
  },
  {
    dimension: "Direction of Travel",
    vanta: "Inside-out: inspects your own cloud infrastructure, laptops, repos, and HR system.",
    panorays: "Outside-in: inspects your suppliers' public domains plus portal questionnaire answers.",
    srr: "Inbound defense: converts your existing SOC 2 PDF and policies into buyer-ready answers.",
  },
  {
    dimension: "Typical Owner",
    vanta: "CTO, Head of Security, or GRC lead preparing for an annual audit.",
    panorays: "Enterprise InfoSec, TPRM manager, or procurement risk team vetting vendors.",
    srr: "Sales engineers, security leads, founders, and vCISOs clearing deal blockers.",
  },
  {
    dimension: "External Attack Surface Scanning",
    vanta: "Not its core function; relies on uploaded evidence and basic vendor tracking.",
    panorays: "Core strength: continuous passive checks across DNS, TLS, ports, and breach data.",
    srr: "Does not scan domains; resolves scan follow-up questions with exact architecture citations.",
  },
  {
    dimension: "Internal Control Monitoring",
    vanta: "Core strength: automated AWS/GCP checks, MDM compliance, and offboarding alerts.",
    panorays: "None; buyers cannot inspect a vendor's live AWS IAM or laptop encryption settings.",
    srr: "None; consumes finalized exports from Vanta, Drata, or manual audit folders.",
  },
  {
    dimension: "Multi-Tab Excel & Macro Fidelity",
    vanta: "Limited; add-on works best on flat Q&A sheets and Trust Center FAQ matching.",
    panorays: "Portal-first workflow; buyers rarely get bespoke vendor macro sheets back inside it.",
    srr: "Preserves original tabs, dropdown validations, locked formulas, and conditional formatting.",
  },
  {
    dimension: "Citation Precision",
    vanta: "References Vanta control tests and stored Trust Center Q&A snippets.",
    panorays: "Tracks vendor self-attestations alongside uploaded PDFs and external scan scores.",
    srr: "Links every drafted answer to exact document name, section, and page number.",
  },
  {
    dimension: "Contract & Pricing Model",
    vanta: "Annual contract; 2027 market estimates typically $7,500 to $20,000+/yr with add-ons.",
    panorays: "Annual contract; 2027 market estimates typically $15,000 to $30,000+/yr by vendor count.",
    srr: "$0 free 24-hour pilot (1 sheet, up to 300 rows); paid plans from $100/month, no lock-in.",
  },
];

const WORKFLOW_SCENARIOS = [
  {
    title: "Scenario 1: Startup selling upmarket",
    role: "Seed to Series B B2B SaaS, 15 to 80 employees",
    icon: Building2,
    paragraphs: [
      "Your first Fortune 1000 prospect just asked for a SOC 2 Type II report and dropped a 240-row Excel security packet in your Slack channel. Buying Panorays here makes zero sense because you are the seller being reviewed, not a bank vetting 500 suppliers.",
      "You buy Vanta to hook up AWS, Okta, GitHub, and your MDM agent so you pass SOC 2 in a few months. Once the CPA signs the PDF, Vanta handles next year's audit, but that Excel sheet still sits on your sales engineer's desk with 14 tabs and locked dropdown menus. Exporting your Vanta PDF, pen test summary, and policies into Security Review Ready gets the sheet answered with exact page citations in under 24 hours without forcing an expensive GRC questionnaire add-on.",
    ],
  },
  {
    title: "Scenario 2: Mid-market InfoSec team buying 100 vendors",
    role: "Enterprise or regulated mid-market buyer, dedicated risk lead",
    icon: Layers,
    paragraphs: [
      "Procurement hands you a spreadsheet of 100 SaaS tools handling customer PII, payment data, or production source code. Checking each vendor's Trust Center manually takes weeks, and spreadsheets go stale the day after someone signs off.",
      "This is Panorays territory. You load supplier domains, let outside-in scanning flag expired TLS certificates or exposed admin panels, and trigger tiered questionnaires automatically based on inherent risk. Vanta's lightweight vendor tracker works when you only need to prove to your SOC 2 auditor that you reviewed key vendors once a year, whereas Panorays actually runs the continuous outbound risk program.",
    ],
  },
  {
    title: "Scenario 3: SaaS vendor receiving a Panorays review",
    role: "Security lead or founder responding to a buyer's portal invite",
    icon: FileSpreadsheet,
    paragraphs: [
      "An email arrives saying a buyer added your company to Panorays and your external grade dropped because a forgotten marketing subdomain uses a looser CSP header or a shared CDN IP. Worse, the dynamic questionnaire now includes 120 follow-up questions about WAF coverage, key rotation, and incident response SLAs.",
      "You do not need to purchase a Panorays license to reply; buyers invite you as a guest. You dispute the non-production subdomain directly inside Panorays, then run the exported question list through Security Review Ready alongside your Vanta SOC 2 PDF. Every answer comes back grounded in your actual control language with page citations so you clear the dispute and close the deal fast.",
    ],
  },
];

const FAQS = [
  {
    q: "Can Vanta replace Panorays for vendor risk management?",
    a: "Not for a full external TPRM program. Vanta tracks SaaS vendors for your SOC 2 audit (PDFs and review dates), but it does not run continuous outside-in attack surface scans or score hundreds of supplier domains like Panorays.",
  },
  {
    q: "Can Panorays help my company get SOC 2 Type II or ISO 27001?",
    a: "No. Panorays scores third-party suppliers from outside their perimeter. It does not connect to AWS IAM, GitHub, MDM, or HR tools to collect CPA audit evidence. You need a GRC platform like Vanta for SOC 2 or ISO 27001.",
  },
  {
    q: "Do Vanta or Panorays handle complex customer-sent Excel questionnaires with macros?",
    a: "Neither preserves strict multi-tab Excel macros, dropdown validations, and cross-sheet scoring formulas. Panorays collects answers in its web portal, and Vanta focuses on flat Q&A drafts. Many teams export their Vanta SOC 2 PDF into Security Review Ready to fill the buyer's exact workbook with page citations in under 24 hours.",
  },
  {
    q: "Why did an enterprise prospect send me a Panorays review when I already have Vanta?",
    a: "Large procurement teams standardize on their own TPRM portal even after you share a Vanta Trust Center. Panorays scans your public DNS, TLS, and exposed services, then sends a tiered questionnaire. You still answer inside the portal and dispute any scan false positives.",
  },
  {
    q: "How much do Vanta, Panorays, and Security Review Ready cost in 2027?",
    a: "Based on 2027 market estimates, Vanta commonly runs $7,500 to $20,000+ per year and Panorays $15,000 to $30,000+ per year on custom annual contracts. Security Review Ready offers a $0 free 24-hour pilot on one questionnaire (up to 300 rows) and plans starting at $100/month for small teams, customizable by team size, with zero annual lock-in.",
  },
];

export default function VantaVsPanoraysPage() {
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
            <span className="text-[#074E34] font-medium">Vanta vs Panorays</span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <Scale className="w-3.5 h-3.5" />
              GRC vs Buyer TPRM · Updated December 26, 2026
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-4 leading-tight">
              Vanta vs Panorays [2027]: GRC Automation vs Buyer TPRM
            </h1>
            <p className="text-[#566155] text-base sm:text-lg max-w-3xl leading-relaxed">
              Vanta and Panorays show up on the same shortlist because both touch security questionnaires and SOC 2 reports, yet they sit on opposite sides of the deal. Vanta watches your own cloud stack for an auditor; Panorays watches your suppliers&apos; public perimeter for procurement.
            </p>
          </header>

          {/* First h2 inside main: Direct Verdict */}
          <section className="mb-10 p-6 sm:p-7 rounded-xl bg-[#EBF3EF] border border-[#C2DDD0] shadow-sm">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Which is better, Vanta or Panorays?
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19] leading-relaxed mb-3">
              Choose <strong>Vanta</strong> when you need continuous internal compliance monitoring (AWS checks, MDM, employee onboarding) to earn and maintain SOC 2 Type II or ISO 27001. Choose <strong>Panorays</strong> when you are an enterprise buyer running an outbound Third-Party Risk Management (TPRM) program to scan supplier attack surfaces and track vendor questionnaires.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              Neither tool focuses on preserving complex multi-tab Excel macros when responding to strict customer-sent security packets. In practice, SaaS teams routinely pair Vanta (for their SOC 2 PDF) with{" "}
              <Link href="/" className="text-[#074E34] font-semibold underline hover:text-[#28664A]">
                Security Review Ready
              </Link>{" "}
              ($0 first-sheet pilot, from $100/mo for small teams) to clear inbound Panorays and enterprise Excel questionnaires in under 24 hours.
            </p>
          </section>

          <ArticleVisual
            src="/images/inside-out-vs-outside-in.svg"
            width={1040}
            height={395}
            alt="Comparison of internal GRC automation (Vanta), external buyer TPRM scanning (Panorays), and inbound questionnaire completion"
            caption="Figure 1: Three separate jobs: internal audit readiness (Vanta), external supplier scoring (Panorays), and custom workbook replies."
          />

          {/* Section: Why teams confuse the two */}
          <section className="mb-12 max-w-3xl">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Why Vanta and Panorays get compared (and where they diverge)
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Both products use words like &quot;trust,&quot; &quot;risk,&quot; and &quot;automated questionnaires&quot; in their marketing. A founder searching for help with vendor security reviews hits both pages on Google and wonders if one subscription covers everything.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Once you open the apps, the difference is obvious. Vanta connects read-only API keys to your AWS accounts, Okta directory, GitHub org, and device manager. It flags things like an S3 bucket without encryption or an ex-engineer who still has Slack access, then packages proof for your CPA auditor.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              Panorays connects to zero internal infrastructure. You enter a supplier domain like{" "}
              <code className="text-[0.9em] font-mono bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">
                acmevendor.com
              </code>
, and it inspects public DNS, TLS ciphers, open ports, DMARC/SPF records, and breach data, combining that outside-in grade with questionnaire answers.
            </p>
          </section>

          {/* 1. 8-Row Feature & Fit Comparison Table */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-2">
              Vanta vs Panorays vs Security Review Ready: Feature Matrix
            </h2>
            <p className="text-sm text-[#566155] mb-5 max-w-3xl">
              Side-by-side comparison across the eight dimensions that actually decide which tool belongs in your budget.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#E7E5DE] rounded-xl overflow-hidden bg-white shadow-sm">
                <thead>
                  <tr className="bg-[#EBF3EF] border-b border-[#E7E5DE]">
                    <th className="text-left px-4 py-3 font-semibold text-[#074E34] text-xs w-[19%]">
                      Dimension
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-[#1A1C19] text-xs w-[27%]">
                      Vanta (GRC)
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-[#1A1C19] text-xs w-[27%]">
                      Panorays (Buyer TPRM)
                    </th>
                    <th className="text-left px-4 py-3 font-semibold text-[#074E34] text-xs w-[27%] bg-[#EBF3EF]">
                      Security Review Ready
                    </th>
                  </tr>
                </thead>
                <tbody className="text-xs text-[#566155] divide-y divide-[#E7E5DE]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension} className="align-top">
                      <td className="px-4 py-3.5 font-semibold text-[#1A1C19]">
                        {row.dimension}
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed">{row.vanta}</td>
                      <td className="px-4 py-3.5 leading-relaxed">{row.panorays}</td>
                      <td className="px-4 py-3.5 leading-relaxed bg-[#FAF9F6] text-[#1A1C19]">
                        {row.srr}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Figure 2 mid-article */}
          <ArticleVisual
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="Security Review Ready evidence inspector linking buyer questions to exact SOC 2 PDF pages"
            caption="Figure 2: Exporting your Vanta SOC 2 report into a citation engine to answer incoming Panorays or buyer spreadsheets."
          />

          {/* 2. Real Workflow Scenarios */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-2">
              Three real workflow scenarios
            </h2>
            <p className="text-sm text-[#566155] mb-6 max-w-3xl">
              Skip the feature checklists and match your situation to the stack that actually clears the bottleneck.
            </p>
            <div className="grid gap-5 md:grid-cols-3">
              {WORKFLOW_SCENARIOS.map((scenario) => {
                const Icon = scenario.icon;
                return (
                  <div
                    key={scenario.title}
                    className="p-6 rounded-xl bg-white border border-[#E7E5DE] shadow-sm flex flex-col"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EBF3EF] border border-[#C2DDD0] flex items-center justify-center mb-4">
                      <Icon className="w-4 h-4 text-[#074E34]" />
                    </div>
                    <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-1">
                      {scenario.title}
                    </h3>
                    <p className="text-xs font-mono text-[#28664A] mb-4">{scenario.role}</p>
                    <div className="space-y-3 text-sm text-[#566155] leading-relaxed">
                      {scenario.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Deep dive on the gap */}
          <section className="mb-14 max-w-3xl">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              The questionnaire gap neither platform solves cleanly
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Procurement teams at banks, insurers, and healthcare systems rarely accept a Trust Center link as the final word. They email a custom{" "}
              <code className="text-[0.9em] font-mono bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">
                .xlsm
              </code>{" "}
              or{" "}
              <code className="text-[0.9em] font-mono bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">
                .xlsx
              </code>{" "}
              workbook with 250 dropdown-locked questions and a hidden scoring sheet.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              If you run Vanta&apos;s questionnaire add-on, you will notice it leans heavily on flat Q&amp;A drafts pulled from high-level Trust Center blurbs. That works for a simple 40-question startup sheet, but when a strict reviewer asks for proof of key rotation cadence or subprocessor notification windows, they expect exact SOC 2 PDF page numbers and intact workbook macros. Read our breakdown of{" "}
              <Link
                href="/compare/vanta-questionnaire-alternative"
                className="text-[#074E34] font-medium underline hover:text-[#28664A]"
              >
                how a dedicated citation engine compares to Vanta Questionnaires
              </Link>{" "}
              and our walkthrough of{" "}
              <Link
                href="/resources/soc-2-security-questionnaire"
                className="text-[#074E34] font-medium underline hover:text-[#28664A]"
              >
                answering SOC 2 security questionnaires
              </Link>
              .
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              On the Panorays side, the platform optimizes for the buyer sending the assessment, not the seller scrambling to complete it. When you are on the receiving end of an assessment, our{" "}
              <Link
                href="/compare/panorays-alternative"
                className="text-[#074E34] font-medium underline hover:text-[#28664A]"
              >
                Panorays alternative guide
              </Link>{" "}
              explains how to respond with audit-grounded answers without paying for buyer-side TPRM software.
            </p>
          </section>

          {/* 3. Pricing & Contract Structure Comparison */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-2">
              Pricing &amp; contract structure (2027 market estimates)
            </h2>
            <p className="text-sm text-[#566155] mb-5 max-w-3xl">
              Neither Vanta nor Panorays publishes full self-serve rate cards online. The ranges below are directional 2027 market estimates based on publicly reported buyer benchmarks, so verify exact numbers against your headcount, framework count, or vendor tier during procurement.
            </p>
            <div className="grid gap-5 md:grid-cols-3">
              <div className="p-6 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-sans text-lg font-semibold text-[#1A1C19]">Vanta</h3>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5DE] text-[#566155]">
                    Annual
                  </span>
                </div>
                <p className="font-mono text-xl font-semibold text-[#1A1C19] mb-2">
                  ~$7,500 to $20,000+/yr
                </p>
                <p className="text-xs text-[#566155] leading-relaxed mb-4">
                  Estimated market range. Scales with employee count, number of compliance frameworks (SOC 2, ISO 27001, HIPAA), and add-ons like Questionnaire Automation or VRM modules. Separate CPA auditor fees apply.
                </p>
                <ul className="space-y-2 text-xs text-[#566155]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#28664A] mt-0.5 shrink-0" />
                    <span>Custom quote, typically 12-month commit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#28664A] mt-0.5 shrink-0" />
                    <span>Bundled Trust Center in higher tiers</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-sans text-lg font-semibold text-[#1A1C19]">Panorays</h3>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5DE] text-[#566155]">
                    Annual
                  </span>
                </div>
                <p className="font-mono text-xl font-semibold text-[#1A1C19] mb-2">
                  ~$15,000 to $30,000+/yr
                </p>
                <p className="text-xs text-[#566155] leading-relaxed mb-4">
                  Estimated market range. Scales primarily with how many third-party suppliers you actively monitor, external domain depth, and enterprise integrations (GRC, ticketing, SSO).
                </p>
                <ul className="space-y-2 text-xs text-[#566155]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#28664A] mt-0.5 shrink-0" />
                    <span>Enterprise annual contract</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#28664A] mt-0.5 shrink-0" />
                    <span>Free guest access for invited vendors</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-[#EBF3EF] border border-[#C2DDD0] shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-sans text-lg font-semibold text-[#074E34]">
                    Security Review Ready
                  </h3>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-white border border-[#C2DDD0] text-[#074E34]">
                    Flexible
                  </span>
                </div>
                <p className="font-mono text-xl font-semibold text-[#074E34] mb-2">
                  $0 pilot · from $100/mo
                </p>
                <p className="text-xs text-[#1A1C19] leading-relaxed mb-4">
                  Exact published pricing. Free 24-hour pilot on 1 real customer questionnaire (up to 300 rows). Paid plans start at $100/month for small teams and are customizable based on team size.
                </p>
                <ul className="space-y-2 text-xs text-[#1A1C19]">
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#074E34] mt-0.5 shrink-0" />
                    <span>Zero annual lock-in required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#074E34] mt-0.5 shrink-0" />
                    <span>Pairs with your existing Vanta SOC 2 PDF</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            badge="Free $0 First-Sheet Pilot"
            heading="Stuck on a Panorays review or customer Excel sheet?"
            description="Send one real buyer questionnaire (up to 300 rows) alongside your Vanta SOC 2 PDF or policies. We return completed answers with exact page citations in under 24 hours, free."
            buttonText="Start My $0 Pilot"
            source="Vanta vs Panorays Page"
            className="mb-14"
          />

          {/* 4. FAQs */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-5 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#074E34]" />
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  className="p-5 sm:p-6 rounded-xl bg-white border border-[#E7E5DE] shadow-sm"
                >
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-2">
                    {item.q}
                  </h3>
                  <p className="text-sm text-[#566155] leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Related comparisons & resources */}
          <section className="pt-8 border-t border-[#E7E5DE]">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4">
              Related comparisons and guides
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href="/compare/vanta-questionnaire-alternative"
                className="group p-4 rounded-lg bg-white border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-medium text-[#1A1C19] group-hover:text-[#074E34]">
                  Vanta Questionnaire Alternative
                </span>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>
              <Link
                href="/compare/panorays-alternative"
                className="group p-4 rounded-lg bg-white border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-medium text-[#1A1C19] group-hover:text-[#074E34]">
                  Panorays Alternative
                </span>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>
              <Link
                href="/compare/panorays-vs-whistic"
                className="group p-4 rounded-lg bg-white border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-medium text-[#1A1C19] group-hover:text-[#074E34]">
                  Panorays vs Whistic
                </span>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>
              <Link
                href="/compare/panorays-vs-riskiq"
                className="group p-4 rounded-lg bg-white border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-medium text-[#1A1C19] group-hover:text-[#074E34]">
                  Panorays vs RiskIQ
                </span>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>
              <Link
                href="/resources/soc-2-security-questionnaire"
                className="group p-4 rounded-lg bg-white border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-medium text-[#1A1C19] group-hover:text-[#074E34]">
                  SOC 2 Security Questionnaire Guide
                </span>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>
              <Link
                href="/demo"
                className="group p-4 rounded-lg bg-[#EBF3EF] border border-[#C2DDD0] hover:border-[#074E34] transition-colors flex items-center justify-between gap-2"
              >
                <span className="text-sm font-semibold text-[#074E34]">
                  See the Live Demo
                </span>
                <ArrowRight className="w-4 h-4 text-[#074E34] shrink-0" />
              </Link>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
