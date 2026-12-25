import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  Calculator,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Security Questionnaire Software Pricing [2027]",
  description:
    "Real 2027 security questionnaire software pricing for Conveyor, Whistic, SafeBase, Loopio, and HyperComply. See hidden fees and contract limits.",
  alternates: {
    canonical: "/compare/security-questionnaire-software-pricing",
  },
  openGraph: {
    title: "Security Questionnaire Software Pricing [2027]",
    description:
      "Real 2027 security questionnaire software pricing for Conveyor, Whistic, SafeBase, Loopio, and HyperComply. See hidden fees and contract limits.",
    url: "https://securityreviewready.com/compare/security-questionnaire-software-pricing",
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
      "name": "Compare",
      "item": "https://securityreviewready.com/compare",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Software Pricing",
      "item": "https://securityreviewready.com/compare/security-questionnaire-software-pricing",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Security Questionnaire Software Pricing [2027]: Year-1 TCO & Hidden Cost Breakdown",
  "description":
    "Real 2027 security questionnaire software pricing for Conveyor, Whistic, SafeBase, Loopio, and HyperComply. See hidden fees and contract limits.",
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much does security questionnaire automation software cost in 2027?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Enterprise platforms such as Conveyor, Whistic, SafeBase, Loopio, and SecurityPal typically run $10,000 to $45,000+ per year on mandatory annual contracts once onboarding and add-ons are included. Startup-focused tools start under $500/month, and Security Review Ready provides a 100% free first-sheet pilot with transparent, no-lock-in pricing thereafter.",
      },
    },
    {
      "@type": "Question",
      "name": "Why don't Conveyor, Whistic, and SafeBase publish full pricing publicly?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Enterprise vendors price dynamically around employee headcount, annual questionnaire volume, trust center traffic, and CRM integrations. Keeping rate cards private lets account teams bundle AI questionnaire modules with trust portals and multi-year minimums during discovery calls.",
      },
    },
    {
      "@type": "Question",
      "name": "What hidden fees inflate Year-1 security questionnaire software TCO?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Four line items drive most Year-1 budget overruns: $2,500–$7,500 implementation and Q&A library setup fees, per-seat reviewer licenses ($100–$250/user/month), per-questionnaire volume overages above annual caps, and mandatory GRC platform subscriptions required to speed up AI questionnaire add-ons.",
      },
    },
    {
      "@type": "Question",
      "name": "Is Vanta's AI questionnaire add-on cheaper than standalone software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Only if you already pay for a core Vanta compliance plan. While the questionnaire module itself starts around $500/month as an add-on, bundling it with SOC 2 or ISO 27001 monitoring typically brings total annual spend to $7,500–$20,000+, and the workflow remains tied to Vanta's renewal cycle.",
      },
    },
    {
      "@type": "Question",
      "name": "Are there free pilots for testing security questionnaire accuracy on real Excel files?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Security Review Ready lets SaaS teams and vCISOs upload a live customer Excel workbook and compliance evidence for a 100% free 24-hour pilot, returning formula-safe answers with paragraph-level citations before any commitment.",
      },
    },
  ],
};

interface PricingMatrixRow {
  vendor: string;
  href?: string;
  entryPrice: string;
  onboardingFees: string;
  lockInTerm: string;
  citationDepth: string;
  freePilot: string;
  yearOneTco: string;
  highlight?: boolean;
}

const YEAR_ONE_TCO_MATRIX: PricingMatrixRow[] = [
  {
    vendor: "Security Review Ready",
    href: "/how-it-works",
    entryPrice: "$0 pilot; from $100/mo",
    onboardingFees: "$0 (self-serve evidence upload)",
    lockInTerm: "None (monthly, scales with team size)",
    citationDepth: "Paragraph-level page & section ID",
    freePilot: "Yes: 24h full live Excel workbook",
    yearOneTco: "$0 – $1,200+ (by team size)",
    highlight: true,
  },
  {
    vendor: "Conveyor",
    href: "/compare/conveyor-alternative",
    entryPrice: "~$1,500/mo",
    onboardingFees: "$2,500 – $5,000 setup",
    lockInTerm: "12-month annual upfront",
    citationDepth: "Document & Q&A library snippet",
    freePilot: "No (guided demo only)",
    yearOneTco: "$20,500 – $53,000+",
  },
  {
    vendor: "SafeBase",
    href: "/compare/safebase-alternative",
    entryPrice: "~$800/mo base + AI add-on",
    onboardingFees: "$1,500 – $4,000 implementation",
    lockInTerm: "12-month annual mandatory",
    citationDepth: "Trust center & KB reference",
    freePilot: "Limited sandbox (no full sheet)",
    yearOneTco: "$12,000 – $29,000+",
  },
  {
    vendor: "Whistic",
    href: "/compare/whistic-alternative",
    entryPrice: "~$1,200/mo",
    onboardingFees: "$2,500 – $6,000 network setup",
    lockInTerm: "12-month annual mandatory",
    citationDepth: "Profile & Q&A pair match",
    freePilot: "No (sales-gated)",
    yearOneTco: "$17,500 – $46,000+",
  },
  {
    vendor: "Vanta AI Add-on",
    href: "/compare/vanta-questionnaire-alternative",
    entryPrice: "~$500/mo + core GRC plan",
    onboardingFees: "Bundled in core GRC onboarding",
    lockInTerm: "12-month GRC contract lock-in",
    citationDepth: "Vanta policy & test status link",
    freePilot: "No (requires active Vanta org)",
    yearOneTco: "$7,500 – $22,000+ (bundle)",
  },
  {
    vendor: "Loopio",
    href: "/compare/loopio-alternative",
    entryPrice: "~$1,250/mo (seat packs)",
    onboardingFees: "$3,000 – $7,500 library migration",
    lockInTerm: "12-month annual mandatory",
    citationDepth: "Approved Q&A library entry",
    freePilot: "No (sales demo only)",
    yearOneTco: "$18,000 – $42,500+",
  },
  {
    vendor: "HyperComply",
    href: "/compare/hypercomply-alternative",
    entryPrice: "~$800/mo (volume capped)",
    onboardingFees: "$1,500 – $3,500 onboarding",
    lockInTerm: "12-month annual + overage tiers",
    citationDepth: "Managed Q&A review + doc link",
    freePilot: "Sample review only",
    yearOneTco: "$11,500 – $26,000+",
  },
  {
    vendor: "SecurityPal",
    href: "/compare/securitypal-alternative",
    entryPrice: "~$1,800+/mo (concierge tier)",
    onboardingFees: "$3,000 – $7,500 knowledge setup",
    lockInTerm: "12-month SLA & quota contract",
    citationDepth: "Human-verified KB & doc citations",
    freePilot: "No (enterprise scoping required)",
    yearOneTco: "$24,600 – $50,000+",
  },
];

export default function SecurityQuestionnairePricingPage() {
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
        <article className="max-w-[960px] mx-auto px-6">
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
            <span className="text-[#074E34] font-medium">Software Pricing</span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-8">
            <div className="flex items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                2027 Industry Cost Report
              </span>
              <span>Updated December 26, 2026</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-5">
              Security Questionnaire Software Pricing: The 2027 Cost Breakdown
            </h1>
            <p className="text-base sm:text-lg text-[#1A1C19]/90 leading-relaxed mb-4">
              Security questionnaire software pricing in 2027 spans from free first-sheet pilots and plans starting at $100/month for small teams (customizable based on team size, well under $500/month) up to $15,000–$45,000+ annual enterprise contracts for SafeBase, Whistic, Conveyor, Loopio, and SecurityPal, often gated behind mandatory three-call discovery funnels.
            </p>
            <p className="text-base text-[#566155] leading-relaxed">
              Most teams overpay in Year 1 because sticker quotes exclude onboarding fees ($2,500–$7,500), per-seat add-ons, or mandatory GRC bundle requirements. Below are transparent market pricing tiers, hidden TCO costs, and how to test citation accuracy on your live Excel workbook before paying a dollar.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-mono text-[#566155]">
              <span>By</span>
              <span className="text-[#1A1C19] font-medium">Security Review Ready Team</span>
            </div>
          </header>

          {/* Direct Cost Answer & Tradeoff Summary */}
          <section className="rounded-xl border border-[#C2DDD0] bg-[#EBF3EF]/50 p-6 sm:p-7 mb-8">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              How much does security questionnaire automation software cost in 2027?
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19]/90 leading-relaxed">
              Enterprise RFP and Trust Center suites (SafeBase, Conveyor, Loopio, Whistic, and SecurityPal) typically cost $15,000–$45,000+ per year with mandatory onboarding fees and annual contracts, worth it when mature enterprises need organization-wide GRC or Trust Center workflows. Citation engines like Security Review Ready start at $100/month for small teams (customizable based on team size) with zero annual lock-in and a free first-questionnaire 24-hour pilot so engineering teams verify citation accuracy before paying.
            </p>
          </section>

          {/* Verdict Callout Strip */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="rounded-xl border border-[#C2DDD0] bg-[#EBF3EF]/60 p-4">
              <div className="text-xs font-mono font-semibold text-[#074E34] uppercase tracking-wider mb-1">
                Small Teams &amp; vCISOs
              </div>
              <div className="text-lg font-semibold text-[#1A1C19] mb-1">
                $0 Pilot → From $100/mo
              </div>
              <p className="text-xs text-[#566155] leading-relaxed">
                Starts at $100/mo for small teams and scales customizably by team size, ideal when you close 2–15 enterprise deals a quarter without a $20k contract.
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E5DE] bg-white p-4">
              <div className="text-xs font-mono font-semibold text-[#566155] uppercase tracking-wider mb-1">
                Trust Portal + AI Tier
              </div>
              <div className="text-lg font-semibold text-[#1A1C19] mb-1">
                $12,000 – $29,000/yr
              </div>
              <p className="text-xs text-[#566155] leading-relaxed">
                SafeBase and Vanta add-ons make sense when you prioritize public NDA-gated trust portals and already run a unified GRC suite.
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E5DE] bg-white p-4">
              <div className="text-xs font-mono font-semibold text-[#566155] uppercase tracking-wider mb-1">
                Enterprise RFP / Concierge
              </div>
              <div className="text-lg font-semibold text-[#1A1C19] mb-1">
                $20,000 – $53,000+/yr
              </div>
              <p className="text-xs text-[#566155] leading-relaxed">
                Conveyor, Whistic, Loopio, and SecurityPal target mature Infosec orgs with dedicated proposal managers and 100+ annual reviews.
              </p>
            </div>
          </section>

          {/* Figure 1 */}
          <ArticleVisual
            src="/images/srr-roi-calculator.png"
            width={2720}
            height={1712}
            alt="Year-1 total cost of ownership calculator comparing enterprise annual questionnaire contracts against under-$500/mo pricing"
            caption="Figure 1: Modeling Year-1 software spend plus engineering hours saved across startup and growth tiers."
          />

          {/* Year-1 TCO Pricing Matrix Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              2027 Year-1 TCO Pricing Matrix
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-4">
              Sticker monthly rates rarely reflect what hits your corporate card in Year 1. The matrix below combines baseline license quotes, typical implementation surcharges, contract lock-in terms, citation granularity, and whether you can validate output on a real buyer spreadsheet before committing budget.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Vendor
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Entry Price
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Onboarding Fees
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Lock-In Term
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Citation Depth
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Free Pilot
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Est. Year-1 TCO
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {YEAR_ONE_TCO_MATRIX.map((row) => (
                    <tr
                      key={row.vendor}
                      className={row.highlight ? "bg-[#EBF3EF]/25" : "hover:bg-[#FAF9F6]/60"}
                    >
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold whitespace-nowrap">
                        {row.href ? (
                          <Link
                            href={row.href}
                            className="text-[#074E34] hover:underline"
                          >
                            {row.vendor}
                          </Link>
                        ) : (
                          row.vendor
                        )}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.entryPrice}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.onboardingFees}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.lockInTerm}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.citationDepth}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.freePilot}
                      </td>
                      <td className="p-3.5 text-sm font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top whitespace-nowrap">
                        {row.yearOneTco}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs font-mono text-[#566155]">
              Note: Ranges reflect 2027 market quotes, procurement disclosures, and customer renewal benchmarks for 25–250 person B2B SaaS organizations. Enterprise tiers with custom SSO, Salesforce bidirectional sync, or dedicated SLAs sit at or above the upper bound.
            </p>
          </section>

          {/* How Pricing Models Break Down by Vendor Category */}
          <section className="mb-12 space-y-6">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              How Security Questionnaire Pricing Models Differ by Category
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed">
              Comparing monthly quotes across vendors without separating their underlying product architecture leads to apples-to-oranges budgeting. In practice, every buyer evaluates one of four distinct commercial models:
            </p>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#E7E5DE] bg-white p-5 sm:p-6">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2">
                  1. Trust Portal + Questionnaire Bundles (Conveyor, SafeBase, Whistic)
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  Platforms that grew out of customer-facing trust centers charge primarily for inbound document deflection and NDA clickwrap workflows, then layer AI questionnaire completion on top. If you already operate a lightweight security page and only need accurate Excel and portal responses, paying $15,000–$45,000/year for a bundled trust center often duplicates existing tooling.
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-medium">
                  <Link href="/compare/conveyor-alternative" className="text-[#074E34] hover:underline inline-flex items-center gap-1">
                    Conveyor pricing &amp; alternative <ArrowRight className="w-3 h-3" />
                  </Link>
                  <Link href="/compare/safebase-alternative" className="text-[#074E34] hover:underline inline-flex items-center gap-1">
                    SafeBase pricing &amp; alternative <ArrowRight className="w-3 h-3" />
                  </Link>
                  <Link href="/compare/whistic-alternative" className="text-[#074E34] hover:underline inline-flex items-center gap-1">
                    Whistic pricing &amp; alternative <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-[#E7E5DE] bg-white p-5 sm:p-6">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2">
                  2. Legacy RFP Suites &amp; Seat-Tax Platforms (Loopio)
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  Traditional RFP software bills by seat pack and storage tier while assuming a dedicated proposal coordinator maintains an approved Q&amp;A library. When sales engineers, legal reviewers, and compliance leads all need edit access, incremental reviewer licenses ($100–$250/user/month) quietly push a $15,000 base quote past $30,000. Read our full{" "}
                  <Link href="/compare/loopio-alternative" className="text-[#074E34] font-medium hover:underline">
                    Loopio alternative breakdown
                  </Link>{" "}
                  to compare seat-based RFP pricing against evidence-grounded automation.
                </p>
              </div>

              <div className="rounded-xl border border-[#E7E5DE] bg-white p-5 sm:p-6">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2">
                  3. Human-in-the-Loop Concierge Services (HyperComply, SecurityPal)
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  Managed service vendors combine software with offshore or analyst QA teams. Because human labor scales linearly with question volume, contracts impose strict annual sheet caps (often 20–50 questionnaires/year) and turnaround SLAs (24–72 hours). When enterprise renewals cluster in Q4, overage charges and rush-turnaround fees spike fast. See the detailed unit-economics math in our{" "}
                  <Link href="/compare/hypercomply-alternative" className="text-[#074E34] font-medium hover:underline">
                    HyperComply alternative
                  </Link>{" "}
                  and{" "}
                  <Link href="/compare/securitypal-alternative" className="text-[#074E34] font-medium hover:underline">
                    SecurityPal alternative
                  </Link>{" "}
                  guides.
                </p>
              </div>

              <div className="rounded-xl border border-[#E7E5DE] bg-white p-5 sm:p-6">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2">
                  4. GRC Compliance Add-Ons vs. Evidence-First Engines (Vanta vs. Security Review Ready)
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Compliance automation suites such as Vanta sell questionnaire automation as an add-on to their core SOC 2 or ISO 27001 subscription, locking your response workflow to your audit platform. By contrast,{" "}
                  <Link href="/resources/security-questionnaire-automation-startups" className="text-[#074E34] font-medium hover:underline">
                    startup-ready questionnaire automation
                  </Link>{" "}
                  reads directly from your existing SOC 2 report, architecture diagrams, and security policies, preserving Excel formatting and giving you paragraph-level citations without an annual GRC bundle or multi-seat tax.
                </p>
              </div>
            </div>
          </section>

          {/* Figure 2 */}
          <ArticleVisual
            src="/images/srr-parallel-pipeline.png"
            width={2384}
            height={1458}
            alt="No-lock-in 24-hour free pilot pipeline accepting a real customer Excel questionnaire"
            caption="Figure 2: Validating paragraph citation accuracy on a real customer workbook before signing an annual contract."
          />

          {/* Hidden Costs Section */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-12 shadow-sm space-y-6">
            <div>
              <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-2">
                Hidden Costs That Double Year-1 Software Spend
              </h2>
              <p className="text-sm text-[#566155] leading-relaxed">
                Before signing an order form, audit your vendor quote for the four structural cost multipliers that routinely add $5,000–$18,000 to Year-1 TCO:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  1. The Q&amp;A Library Setup Tax
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Legacy tools require importing, deduplicating, and tagging hundreds of historical Q&amp;A rows before automation works accurately. Vendors charge $2,500–$7,500 in mandatory onboarding services, and your security lead still spends 20–40 hours grooming stale answers every time your subprocessor list or SOC 2 period changes.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  2. Per-Questionnaire Overages &amp; Rush Fees
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Concierge and volume-metered plans cap baseline contracts at 20–50 completed questionnaires per year. Crossing your threshold during an enterprise sales surge triggers $250–$600 per-sheet overage invoices or forces an immediate mid-year tier upgrade.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  3. Seat Minimums &amp; Collaborator Licenses
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  A questionnaire rarely stays with one person. Solutions architects answer infrastructure questions, legal redlines privacy clauses, and a vCISO signs off. Seat-gated pricing forces you either to pay $100–$250/month per reviewer or export spreadsheets out of the platform anyway.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  4. Mandatory Bundles &amp; Auto-Renewal Uplifts
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Several platforms refuse to sell questionnaire automation standalone, bundling it with compliance monitoring or trust portals on 12- to 24-month agreements with 60–90 day cancellation notice windows and 7%–12% automatic renewal uplifts.
                </p>
              </div>
            </div>
          </section>

          {/* Engineering ROI & Free Pilot Verification */}
          <section className="mb-12 space-y-6">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#074E34]" />
              How to Benchmark ROI Before Signing Any Contract
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed">
              The fastest way to avoid buying shelfware is to measure software cost against actual engineering hours reclaimed and test parser fidelity on your ugliest buyer spreadsheet before a contract is drafted. A clean evaluation requires three checks:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-[#E7E5DE] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1C19] mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A]" />
                  Excel Formula Integrity
                </div>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Verify that multi-tab CAIQ, SIG Lite, and custom customer workbooks retain data-validation dropdowns, merged headers, and conditional scoring formulas after export. Broken sheets cost hours of manual re-copying.
                </p>
              </div>

              <div className="rounded-xl border border-[#E7E5DE] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1C19] mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#28664A]" />
                  Paragraph-Level Citations
                </div>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Generic AI drafts that lack exact source pointers force senior engineers to re-verify every claim. Insist on page- and section-level citations mapped directly to your SOC 2 Type II, policies, and architecture docs.
                </p>
              </div>

              <div className="rounded-xl border border-[#E7E5DE] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1C19] mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A]" />
                  Zero-Retention Security
                </div>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Before uploading sensitive pen-test summaries or customer NDAs, confirm your vendor isolates tenant data and never trains shared foundation models on your evidence. Review our{" "}
                  <Link href="/security" className="text-[#074E34] font-medium hover:underline">
                    security architecture
                  </Link>{" "}
                  for the baseline checklist.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#C2DDD0] bg-[#EBF3EF]/50 p-5 sm:p-6">
              <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-2">
                Simple Break-Even Math for Startup &amp; Growth Teams
              </h3>
              <p className="text-sm text-[#566155] leading-relaxed">
                If your team completes 24 custom questionnaires per year and each sheet consumes 8 hours of combined sales-engineering and security review time (192 engineering hours total at ~$150/hour fully loaded = $28,800 in internal labor), paying $35,000/year for an enterprise RFP suite produces negative Year-1 ROI. By contrast, an evidence-first workflow starting at $100/month for small teams and customizable based on team size, validated upfront via a free live workbook pilot, reclaims ~85% of drafting time while keeping small-team Year-1 software spend starting around $1,200.
              </p>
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
                  How much does security questionnaire automation software cost in 2027?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Enterprise platforms such as Conveyor, Whistic, SafeBase, Loopio, and SecurityPal typically run $10,000 to $45,000+ per year on mandatory annual contracts once onboarding and add-ons are included. Security Review Ready starts at $100/month for small teams (customizable based on team size) with a 100% free first-sheet pilot and transparent, no-lock-in pricing thereafter.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Why don&apos;t Conveyor, Whistic, and SafeBase publish full pricing publicly?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Enterprise vendors price dynamically around employee headcount, annual questionnaire volume, trust center traffic, and CRM integrations. Keeping rate cards private lets account teams bundle AI questionnaire modules with trust portals and multi-year minimums during discovery calls.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  What hidden fees inflate Year-1 security questionnaire software TCO?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Four line items drive most Year-1 budget overruns: $2,500–$7,500 implementation and Q&amp;A library setup fees, per-seat reviewer licenses ($100–$250/user/month), per-questionnaire volume overages above annual caps, and mandatory GRC platform subscriptions required to speed up AI questionnaire add-ons.
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/60 pb-5">
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Is Vanta&apos;s AI questionnaire add-on cheaper than standalone software?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Only if you already pay for a core Vanta compliance plan. While the questionnaire module itself starts around $500/month as an add-on, bundling it with SOC 2 or ISO 27001 monitoring typically brings total annual spend to $7,500–$20,000+, and the workflow remains tied to Vanta&apos;s renewal cycle.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-2">
                  Are there free pilots for testing security questionnaire accuracy on real Excel files?
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Yes. Security Review Ready lets SaaS teams and vCISOs upload a live customer Excel workbook and compliance evidence for a 100% free 24-hour pilot, returning formula-safe answers with paragraph-level citations before any commitment.
                </p>
              </div>
            </div>
          </section>

          {/* Inline CTA Form */}
          <InlineCta
            source="Pricing Guide"
            badge="100% Free First Run"
            heading="Test Before You Spend $25,000 on Software"
            description="Upload your live customer questionnaire and security evidence. We will parse it and return complete responses with paragraph-level citations in under 24 hours at zero cost."
            buttonText="Start Free Questionnaire Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
