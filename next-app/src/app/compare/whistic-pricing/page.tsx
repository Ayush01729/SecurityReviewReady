import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  FileSpreadsheet,
  HelpCircle,
  Receipt,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Whistic Pricing [2027]: Real Annual Costs & Limits",
  description:
    "Real 2027 Whistic pricing breakdown from public procurement quotes: annual tiers, onboarding fees, assessment caps, and lower-cost alternatives.",
  alternates: {
    canonical: "/compare/whistic-pricing",
  },
  openGraph: {
    title: "Whistic Pricing [2027]: Real Annual Costs & Limits",
    description:
      "Real 2027 Whistic pricing breakdown from public procurement quotes: annual tiers, onboarding fees, assessment caps, and lower-cost alternatives.",
    url: "https://securityreviewready.com/compare/whistic-pricing",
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
      name: "Whistic Pricing",
      item: "https://securityreviewready.com/compare/whistic-pricing",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Whistic Pricing [2027]: Real Annual Costs & Limits",
  description:
    "Real 2027 Whistic pricing breakdown from public procurement quotes: annual tiers, onboarding fees, assessment caps, and lower-cost alternatives.",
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
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Whistic publish fixed public pricing in 2027?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Whistic does not publish a fixed rate card for paid plans. While teams can create a basic shareable profile without paying, full platform tiers (Standard, Professional, and Enterprise) are quoted individually as annual contracts billed upfront.",
      },
    },
    {
      "@type": "Question",
      name: "What is the estimated Year-1 cost of Whistic for an SMB or mid-size team?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Based on public UK G-Cloud disclosures and historical SaaS procurement benchmarks, lower-tier plans covering up to 25 assessments per year typically start around £8,500 to $10,000+ annually before setup fees. Mid-tier plans covering up to 50 assessments per year sit roughly around £14,000 to $18,000+ per year, while Enterprise tiers for 100 to 250+ assessments scale higher on custom annual quotes.",
      },
    },
    {
      "@type": "Question",
      name: "What hidden fees show up on a Whistic order form?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Buyers commonly see one-off onboarding or profile validation fees of $2,000 to $3,500+, assisted setup day-rates for heavier rollouts, and extra charges for add-on integrations or additional user seats. Always check whether mid-year assessment overages automatically push your account into the next volume tier.",
      },
    },
    {
      "@type": "Question",
      name: "How much discount can buyers typically negotiate with Whistic?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Historical Vendr procurement data notes roughly 10% to 15% average discounts during multi-year contract negotiations. Before committing to a longer term, weigh that discount against the risk of paying for unused assessment credits if your vendor volume stays flat.",
      },
    },
    {
      "@type": "Question",
      name: "How does Security Review Ready pricing compare to Whistic?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Security Review Ready offers a $0 free 24-hour pilot on 1 real customer questionnaire (up to 300 rows), so you can verify output quality on an actual spreadsheet before spending anything. Paid plans start at $100/month for small teams and are customizable based on team size, with zero annual lock-in and no onboarding fees.",
      },
    },
  ],
};

const YEAR_ONE_TIERS = [
  {
    tier: "Whistic SMB / Lower Tier",
    volume: "Up to 25 assessments/yr",
    annualLicense: "~£8,500 to $10,000+/yr",
    onboarding: "$2,000 to $3,500+ (typical one-off)",
    billing: "Annual upfront quote",
    estimatedYear1: "~$12,000 to $14,500+*",
    highlight: false,
  },
  {
    tier: "Whistic Mid-Tier",
    volume: "Up to 50 assessments/yr",
    annualLicense: "~£14,000 to $18,000+/yr",
    onboarding: "$2,000 to $3,500+ (plus setup days if needed)",
    billing: "Annual upfront quote",
    estimatedYear1: "~$16,000 to $21,500+*",
    highlight: false,
  },
  {
    tier: "Whistic Enterprise",
    volume: "100 to 250+ assessments/yr",
    annualLicense: "Custom annual quote (scales higher)",
    onboarding: "Custom validation, migration & day-rates",
    billing: "Annual or multi-year upfront",
    estimatedYear1: "Custom enterprise quote",
    highlight: false,
  },
  {
    tier: "Security Review Ready",
    volume: "1 real pilot file (up to 300 rows) free; scales by team size",
    annualLicense: "$0 pilot; from $100/month for small teams",
    onboarding: "$0 (self-serve evidence upload)",
    billing: "Monthly, zero annual lock-in",
    estimatedYear1: "$0 pilot to $1,200+/yr",
    highlight: true,
  },
];

const NEGOTIATION_CHECKLIST = [
  {
    title: "Confirm the exact assessment cap and overage rate",
    detail:
      "Verify whether 25, 50, or 100 assessments counts unique vendors or total questionnaires sent, and what happens at assessment #26: a unit overage or a forced tier jump.",
  },
  {
    title: "Separate one-off onboarding fees from recurring spend",
    detail:
      "Watch for $2,000 to $3,500+ in onboarding, validation, or assisted setup day-rates. Push to waive them on multi-year deals and confirm clean data export on exit.",
  },
  {
    title: "Benchmark multi-year discounts (10% to 15% typical)",
    detail:
      "Vendr data notes roughly 10% to 15% average discounts during multi-year negotiation. Only lock in two years if your volume reliably fills the cap.",
  },
  {
    title: "List included seats and integrations explicitly",
    detail:
      "Salesforce, HubSpot, Slack, SSO, and extra reviewer seats can push a quote into a higher tier. Itemize every expected connector on the order form.",
  },
  {
    title: "Cap Year-2 renewal uplifts and notice windows",
    detail:
      "TPRM contracts often enforce 60-to-90-day non-renewal windows. Add a written uplift cap before your team depends on the workflow.",
  },
  {
    title: "Test a real buyer Excel workbook before signing",
    detail:
      "If prospects send multi-tab spreadsheets with formulas and dropdowns, verify handling on that exact file. Profile links do not replace completed cells.",
  },
];

const COMPETITOR_ROWS = [
  {
    tool: "Whistic",
    href: "/compare/whistic-alternative",
    linkLabel: "Whistic alternative breakdown",
    pricingModel: "Custom annual quote (assessment caps + tier)",
    bestFor: "Buyer teams running outbound TPRM inside the Whistic Trust Catalog",
    excelFit: "Profile-first; custom buyer workbooks often need manual finishing",
  },
  {
    tool: "Conveyor",
    href: "/compare/conveyor-alternative",
    linkLabel: "Compare Conveyor",
    pricingModel: "Custom annual contract (trust portal + AI tiers)",
    bestFor: "Mid-market sales teams combining a gated trust center with AI answers",
    excelFit: "Stronger portal flow; still requires annual contract commitment",
  },
  {
    tool: "SafeBase",
    href: "/compare/safebase-alternative",
    linkLabel: "Compare SafeBase",
    pricingModel: "Annual base trust center + paid AI add-on",
    bestFor: "High-inbound SaaS teams deflecting NDA and SOC 2 document requests",
    excelFit: "Built for portal deflection before bespoke spreadsheet work",
  },
  {
    tool: "Panorays",
    href: "/compare/panorays-vs-whistic",
    linkLabel: "Panorays vs Whistic",
    pricingModel: "Annual quote scaled by monitored third-party vendors",
    bestFor: "Security teams pairing external attack surface scans with vendor DDQs",
    excelFit: "Outbound buyer TPRM focus rather than inbound Excel response",
  },
  {
    tool: "Market-Wide Pricing Guide",
    href: "/compare/security-questionnaire-software-pricing",
    linkLabel: "2027 software pricing guide",
    pricingModel: "Side-by-side Year-1 TCO across 8 questionnaire tools",
    bestFor: "Budgeting teams comparing annual contracts vs monthly responders",
    excelFit: "Covers lock-in, setup fees, and citation depth across vendors",
  },
  {
    tool: "Security Review Ready",
    href: "/demo",
    linkLabel: "See live demo",
    pricingModel: "$0 pilot (1 file, 300 rows); from $100/mo small teams",
    bestFor: "Teams answering custom buyer Excel workbooks with SOC 2 page citations",
    excelFit: "Preserves formulas, lookups, and dropdowns inside the buyer file",
    highlight: true,
  },
];

export default function WhisticPricingPage() {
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
            <span className="text-[#074E34] font-medium">Whistic Pricing</span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                Pricing Breakdown
              </span>
              <span>Updated December 26, 2026</span>
              <span>By Security Review Ready Team</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-4">
              Whistic Pricing [2027]: Real Annual Costs, Caps &amp; Alternatives
            </h1>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed mb-4">
              Whistic does not publish fixed list prices for its paid platform. Every Standard, Professional, and Enterprise plan runs on a custom annual quote billed upfront, with public UK G-Cloud disclosures and SaaS procurement benchmarks placing SMB tiers near £8,500 to $10,000+ per year and mid-tier plans around £14,000 to $18,000+ per year before onboarding fees.
            </p>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed">
              This breakdown separates what you actually pay in Year 1 from what sales decks leave out, so you can decide whether a closed vendor assessment network fits your budget or whether a monthly Excel response engine gets the job done for far less.
            </p>
          </header>

          {/* Direct Answer Block (First H2 inside main) */}
          <section className="bg-white p-6 sm:p-7 rounded-xl border border-[#E7E5DE] shadow-sm mb-8">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#1A1C19] mb-3">
              How much does Whistic cost in 2027?
            </h2>
            <p className="font-sans text-[15px] text-[#1A1C19] leading-relaxed">
              Expect to budget roughly £8,500 to $10,000+ per year on an entry tier (up to 25 assessments), £14,000 to $18,000+ per year at mid-tier (up to 50 assessments), and higher custom annual quotes at Enterprise volume (100 to 250+ assessments), plus $2,000 to $3,500+ in typical one-off onboarding fees. Whistic is worth that budget if you run a high-volume buyer-side vendor risk program and actively manage outbound assessments inside the Whistic Trust Catalog. If you mainly answer inbound customer Excel spreadsheets and just need verified, formula-safe answers fast, a focused response engine wins on both cost and speed.
            </p>
          </section>

          {/* Figure 1 */}
          <ArticleVisual
            src="/images/srr-roi-calculator.png"
            width={2720}
            height={1712}
            alt="Annual cost comparison between Whistic quote-based contracts and Security Review Ready monthly pricing"
            caption="Figure 1: Comparing estimated Year-1 Whistic contract costs against small-team pricing starting at $100/month."
          />

          {/* Pricing Variables */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              What Drives a Whistic Quote
            </h2>
            <p className="text-[15px] text-[#566155] leading-relaxed mb-4">
              While you can publish a basic shareable profile without paying, automated routing, outbound assessments, CRM syncs, and higher volume caps require a quote-based annual contract. Four variables drive the final order form.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE]">
                <div className="flex items-center gap-2 mb-2">
                  <Receipt className="w-4 h-4 text-[#074E34]" />
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19]">
                    1. Platform Tier
                  </h3>
                </div>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Paid tiers span Standard, Professional, and Enterprise. Upgrading unlocks workflow automation, governance controls, and deeper integrations.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE]">
                <div className="flex items-center gap-2 mb-2">
                  <Calculator className="w-4 h-4 text-[#074E34]" />
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19]">
                    2. Annual Assessment Volume
                  </h3>
                </div>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Volume caps are the largest price lever, typically bracketed at 25, 50, 100, or 250+ annual assessments. Exceeding a cap triggers an upgrade before renewal.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE]">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#074E34]" />
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19]">
                    3. User Seats
                  </h3>
                </div>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Operator seats for security and GRC reviewers cost more than light stakeholders. Confirm whether sales reps requesting profile shares count against licensed seats.
                </p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE]">
                <div className="flex items-center gap-2 mb-2">
                  <FileSpreadsheet className="w-4 h-4 text-[#074E34]" />
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19]">
                    4. Multi-Year Commitment
                  </h3>
                </div>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Contracts bill upfront annually. Multi-year terms lower unit cost only if your buyer network stays active inside Whistic.
                </p>
              </div>
            </div>
          </section>

          {/* Table 1: Estimated Year-1 Cost Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Estimated Year-1 Cost Table: Whistic vs Security Review Ready
            </h2>
            <p className="text-[15px] text-[#566155] leading-relaxed mb-4">
              The table below maps public procurement baselines (including UK G-Cloud disclosures and historical SaaS spend benchmarks) against our published monthly pricing. Whistic figures are directional ranges, because every final contract is custom-quoted after discovery.
            </p>
            <div className="overflow-x-auto bg-white border border-[#E7E5DE] rounded-xl shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b border-[#E7E5DE] text-xs font-mono uppercase tracking-wide text-[#566155]">
                    <th className="px-4 py-3.5 font-semibold">Plan / Tier</th>
                    <th className="px-4 py-3.5 font-semibold">Included Volume</th>
                    <th className="px-4 py-3.5 font-semibold">License Baseline</th>
                    <th className="px-4 py-3.5 font-semibold">Onboarding / Setup</th>
                    <th className="px-4 py-3.5 font-semibold">Est. Year-1 Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E5DE]">
                  {YEAR_ONE_TIERS.map((row) => (
                    <tr
                      key={row.tier}
                      className={row.highlight ? "bg-[#EBF3EF]/60" : "bg-white"}
                    >
                      <td className="px-4 py-3.5 font-semibold text-[#1A1C19] align-top">
                        {row.tier}
                        <span className="block text-xs font-normal font-mono text-[#566155] mt-0.5">
                          {row.billing}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[#566155] align-top">{row.volume}</td>
                      <td className="px-4 py-3.5 text-[#1A1C19] font-medium align-top">
                        {row.annualLicense}
                      </td>
                      <td className="px-4 py-3.5 text-[#566155] align-top">{row.onboarding}</td>
                      <td
                        className={`px-4 py-3.5 font-semibold align-top ${
                          row.highlight ? "text-[#074E34]" : "text-[#1A1C19]"
                        }`}
                      >
                        {row.estimatedYear1}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs font-mono text-[#566155] mt-3 leading-relaxed">
              *Source note: Whistic baseline figures reflect publicly listed UK G-Cloud procurement disclosures and historical Vendr buyer benchmarks. USD equivalents fluctuate with exchange rates, seat counts, and negotiated volume caps. Always request a written order form with full Year-1 fees itemized.
            </p>
            <div className="mt-5 bg-white p-5 rounded-xl border border-[#E7E5DE]">
              <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-1.5">
                Cost-per-Assessment Sanity Check
              </h3>
              <p className="text-sm text-[#566155] leading-relaxed">
                Divide the full Year-1 invoice (license plus onboarding and setup fees) by the assessments you will genuinely run inside Whistic. On a 50-assessment mid-tier plan totaling $21,000 ($18,000 license + $3,000 onboarding), full utilization costs $420 per review. Run only 20 inside the tool and the effective cost hits $1,050 per review before counting hours spent finishing custom Excel sheets manually.
              </p>
            </div>
          </section>

          {/* Figure 2 */}
          <ArticleVisual
            src="/images/trust-center-deflection-funnel.svg"
            width={1040}
            height={355}
            alt="Trust Catalog profile deflection versus custom Excel buyer questionnaires"
            caption="Figure 2: Where closed vendor networks deflect requests and where custom Excel completion still lands on your team."
          />

          {/* Hidden Fees */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Hidden Costs That Inflate Your First Invoice
            </h2>
            <p className="text-[15px] text-[#566155] leading-relaxed mb-4">
              The headline license quote rarely matches what finance signs off on Day 1. Three common line items push Year-1 spend past the initial range discussed on a discovery call.
            </p>
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] flex items-start gap-3.5">
                <AlertTriangle className="w-5 h-5 text-[#074E34] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-1">
                    Onboarding and Profile Validation Fees ($2,000 to $3,500+)
                  </h3>
                  <p className="text-sm text-[#566155] leading-relaxed">
                    Many teams see a mandatory one-off fee to import existing Q&amp;A banks, structure a shareable profile, and validate baseline responses against audit reports. If your rollout spans multiple business units, professional services can add assisted setup day-rates on top.
                  </p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] flex items-start gap-3.5">
                <AlertTriangle className="w-5 h-5 text-[#074E34] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-1">
                    Add-On Integrations and Workflow Connectors
                  </h3>
                  <p className="text-sm text-[#566155] leading-relaxed">
                    Connecting Whistic directly into Salesforce, Slack, or procurement intake tools can sit outside the base tier. Verify whether every integration your sales ops team expects is included in your quoted edition before assuming it comes standard.
                  </p>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-[#E7E5DE] flex items-start gap-3.5">
                <AlertTriangle className="w-5 h-5 text-[#074E34] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-1">
                    Assessment Overages and Manual Excel Fallout
                  </h3>
                  <p className="text-sm text-[#566155] leading-relaxed">
                    The less obvious cost is engineering time. When a bank or healthcare buyer declines a Whistic profile link and emails back a locked 300-row Excel sheet, someone on your security team still fills out those cells manually, even while you pay an annual network subscription.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Negotiation Checklist */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Practical Whistic Negotiation Checklist
            </h2>
            <p className="text-[15px] text-[#566155] leading-relaxed mb-4">
              If Whistic is the right fit for your buyer-side TPRM workflow, bring these six checks into procurement before signing an annual contract.
            </p>
            <div className="bg-white rounded-xl border border-[#E7E5DE] divide-y divide-[#E7E5DE]">
              {NEGOTIATION_CHECKLIST.map((item) => (
                <div key={item.title} className="p-5 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-sans text-sm sm:text-base font-semibold text-[#1A1C19] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#566155] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Fair Contrast with SRR */}
          <section className="bg-[#EBF3EF]/70 border border-[#C2DDD0] rounded-xl p-6 sm:p-7 mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              When Security Review Ready Makes More Sense
            </h2>
            <p className="text-[15px] text-[#1A1C19] leading-relaxed mb-4">
              We do not compete with Whistic on running an outbound vendor risk catalog. If your procurement team evaluates 100 suppliers a year and wants those vendors publishing standardized profiles inside a shared directory, Whistic does that job well.
            </p>
            <p className="text-[15px] text-[#566155] leading-relaxed mb-5">
              Security Review Ready is built for the opposite direction: responding to incoming customer questionnaires without asking buyers to adopt a new portal. Every answer maps directly to uploaded evidence with exact SOC 2 page citations, and answers write back into the buyer&apos;s Excel workbook without breaking formulas, lookups, or dropdown lists.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div className="bg-white rounded-lg border border-[#C2DDD0] p-4">
                <span className="block font-mono text-xs text-[#074E34] mb-1">Trial Cost</span>
                <span className="font-semibold text-[#1A1C19]">$0 free 24-hour pilot</span>
                <p className="text-xs text-[#566155] mt-1">
                  1 real customer questionnaire, up to 300 rows, before any commitment.
                </p>
              </div>
              <div className="bg-white rounded-lg border border-[#C2DDD0] p-4">
                <span className="block font-mono text-xs text-[#074E34] mb-1">Paid Pricing</span>
                <span className="font-semibold text-[#1A1C19]">From $100/month</span>
                <p className="text-xs text-[#566155] mt-1">
                  Small-team starting point, customizable based on team size.
                </p>
              </div>
              <div className="bg-white rounded-lg border border-[#C2DDD0] p-4">
                <span className="block font-mono text-xs text-[#074E34] mb-1">Contract Term</span>
                <span className="font-semibold text-[#1A1C19]">Zero annual lock-in</span>
                <p className="text-xs text-[#566155] mt-1">
                  No onboarding fees, no assessment credit cliff, no forced renewal.
                </p>
              </div>
            </div>
          </section>

          {/* Table 2: Whistic vs Top Competitors */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Whistic vs Top Competitors (2027)
            </h2>
            <p className="text-[15px] text-[#566155] leading-relaxed mb-4">
              Most teams comparing Whistic pricing also shortlist one or two trust centers, an outbound TPRM platform, or a direct Excel response tool. Compare how each model charges and where it fits best, then inspect the full{" "}
              <Link
                href="/compare/security-questionnaire-software-pricing"
                className="text-[#074E34] font-medium underline decoration-[#C2DDD0] underline-offset-4 hover:decoration-[#074E34]"
              >
                security questionnaire software pricing
              </Link>{" "}
              benchmark before picking a stack.
            </p>
            <div className="overflow-x-auto bg-white border border-[#E7E5DE] rounded-xl shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b border-[#E7E5DE] text-xs font-mono uppercase tracking-wide text-[#566155]">
                    <th className="px-4 py-3.5 font-semibold">Platform</th>
                    <th className="px-4 py-3.5 font-semibold">Pricing Structure</th>
                    <th className="px-4 py-3.5 font-semibold">Best Fit</th>
                    <th className="px-4 py-3.5 font-semibold">Custom Excel Handling</th>
                    <th className="px-4 py-3.5 font-semibold">Deep Dive</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E5DE]">
                  {COMPETITOR_ROWS.map((row) => (
                    <tr
                      key={row.tool}
                      className={row.highlight ? "bg-[#EBF3EF]/60" : "bg-white"}
                    >
                      <td className="px-4 py-3.5 font-semibold text-[#1A1C19] align-top whitespace-nowrap">
                        {row.tool}
                      </td>
                      <td className="px-4 py-3.5 text-[#566155] align-top">{row.pricingModel}</td>
                      <td className="px-4 py-3.5 text-[#566155] align-top">{row.bestFor}</td>
                      <td className="px-4 py-3.5 text-[#566155] align-top">{row.excelFit}</td>
                      <td className="px-4 py-3.5 align-top whitespace-nowrap">
                        <Link
                          href={row.href}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#074E34] hover:underline"
                        >
                          {row.linkLabel}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-[#566155] leading-relaxed mt-4">
              Want to see how our engine handles a real workbook with conditional dropdowns and formulas before budgeting any tool? Check out our{" "}
              <Link
                href="/demo"
                className="text-[#074E34] font-medium underline decoration-[#C2DDD0] underline-offset-4 hover:decoration-[#074E34]"
              >
                interactive product demo
              </Link>{" "}
              or read the head-to-head{" "}
              <Link
                href="/compare/whistic-alternative"
                className="text-[#074E34] font-medium underline decoration-[#C2DDD0] underline-offset-4 hover:decoration-[#074E34]"
              >
                Whistic alternative comparison
              </Link>
              .
            </p>
          </section>

          {/* FAQs */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-5 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#074E34]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-5 bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-7">
              {faqSchema.mainEntity.map((faq, idx) => (
                <div
                  key={faq.name}
                  className={
                    idx < faqSchema.mainEntity.length - 1
                      ? "border-b border-[#E7E5DE]/70 pb-5"
                      : ""
                  }
                >
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-1.5">
                    {faq.name}
                  </h3>
                  <p className="text-sm text-[#566155] leading-relaxed">
                    {faq.acceptedAnswer.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            source="Whistic Pricing"
            badge="$0 Free 24-Hour Pilot"
            heading="Test Your Hardest Customer Excel Sheet Before Paying Anything"
            description="Send us 1 real customer questionnaire (up to 300 rows) and your security documentation. We return the completed workbook with preserved formulas, dropdowns, and page-level SOC 2 citations in under 24 hours at $0. Paid plans start at $100/month with zero annual lock-in."
            buttonText="Run My Free 24-Hour Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
