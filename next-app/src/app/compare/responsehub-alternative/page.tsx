import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
  Scale,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "ResponseHub Alternative [2027]: Honest Comparison",
  description:
    "Compare Security Review Ready vs ResponseHub AI on pricing ($100 vs $149), multi-client vCISO vaults, Excel macro safety, and free pilots.",
  alternates: {
    canonical: "/compare/responsehub-alternative",
  },
  openGraph: {
    title: "ResponseHub Alternative [2027]: Honest Comparison",
    description:
      "Compare Security Review Ready vs ResponseHub AI on pricing ($100 vs $149), multi-client vCISO vaults, Excel macro safety, and free pilots.",
    url: "https://securityreviewready.com/compare/responsehub-alternative",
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
      name: "ResponseHub Alternative",
      item: "https://securityreviewready.com/compare/responsehub-alternative",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": "https://securityreviewready.com/compare/responsehub-alternative#article",
  headline: "ResponseHub Alternative [2027]: Honest Comparison",
  description:
    "Compare Security Review Ready vs ResponseHub AI on pricing ($100 vs $149), multi-client vCISO vaults, Excel macro safety, and free pilots.",
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  author: {
    "@type": "Person",
    name: "Security Review Ready Team",
  },
  publisher: {
    "@type": "Organization",
    name: "Security Review Ready",
    url: "https://securityreviewready.com",
  },
};

const COMPARISON_ROWS = [
  {
    dimension: "Starting Price & Billing",
    srr: "Starts at $100/mo for small teams, customizable by team size, no annual lock-in.",
    responsehub: "Starter at $149/mo (2 editor seats, +$49/seat). Business at $399/mo. Enterprise at $799/mo (annual only).",
  },
  {
    dimension: "Free Trial vs. Free Pilot",
    srr: "$0 done-for-you 24-hour pilot on 1 real customer questionnaire (up to 300 rows).",
    responsehub: "7-day DIY free trial. Optional $2,000 one-time hands-on onboarding add-on.",
  },
  {
    dimension: "Multi-Client Workspaces (vCISOs)",
    srr: "Dedicated isolated vaults per client so SOC 2 PDFs, policies, and answers never mix.",
    responsehub: "1 workspace across all 3 plans. Tags (multi-product/geo filtering) listed as Coming soon.",
  },
  {
    dimension: "Citation Granularity",
    srr: "Explicit paragraph and page-number citations linked to the exact source excerpt.",
    responsehub: "Source-grounded answers drawn from uploaded knowledge base documents and past responses.",
  },
  {
    dimension: "Complex Excel Formula Safety",
    srr: "Cell-level edits preserve nested VLOOKUP/IF formulas, cross-sheet refs, dropdown lists, and macros.",
    responsehub: "Handles standard spreadsheet uploads; buyers with heavy cross-tab scoring should test export fidelity in trial.",
  },
  {
    dimension: "Web Portal Autofill",
    srr: "Human-reviewed draft prep for buyer portals; zero autonomous external submission.",
    responsehub: "Chrome extension supporting OneTrust, Whistic, and Zip web portals.",
  },
  {
    dimension: "AI Tool & IDE Integrations",
    srr: "Focused standalone review workflow with export back to original buyer files.",
    responsehub: "MCP Server for Claude, ChatGPT, Cursor, and Claude Code, plus API access on Business and above.",
  },
  {
    dimension: "EU Hosting & Data Privacy",
    srr: "Encrypted per-tenant vaults with zero public model training on customer artifacts.",
    responsehub: "EU hosting (DigitalOcean AMS3, AWS Bedrock EU, Mistral AI France) and public DPA (UK Company No. 15845409).",
  },
  {
    dimension: "Security Certifications & Testing",
    srr: "Tenant-isolated architecture, encryption at rest and in transit, mandatory human sign-off.",
    responsehub: "Annual third-party penetration test; lists subprocessors' SOC 2 and ISO 27001 status rather than claiming company-level certs.",
  },
  {
    dimension: "Free Compliance Extras",
    srr: "Free first-workbook execution on an active deal deadline instead of policy templates.",
    responsehub: "69 free policy templates available publicly for early-stage security programs.",
  },
];

const SEAT_MATH_ROWS = [
  {
    teamSize: "2 Users",
    srr: "Starts at $100/mo ($1,200/yr). No setup fee, no annual commitment.",
    responsehubPlan: "Starter ($149/mo)",
    responsehubMonthly: "$149/mo ($1,788/yr)",
    onboardingNote: "With optional $2,000 onboarding: $3,788 in Year 1.",
  },
  {
    teamSize: "5 Users",
    srr: "Custom quote scaled from $100/mo base. Monthly billing available.",
    responsehubPlan: "Starter + 3 seats, or Business (adds API)",
    responsehubMonthly: "$296/mo on Starter ($3,552/yr) or $399/mo on Business ($4,788/yr)",
    onboardingNote: "With optional $2,000 onboarding: $5,552 to $6,788 in Year 1.",
  },
  {
    teamSize: "10 Users",
    srr: "Custom team pricing with isolated workspaces and zero mandatory annual lock-in.",
    responsehubPlan: "Enterprise (adds SAML SSO & SCIM)",
    responsehubMonthly: "$799/mo billed annually ($9,588/yr)",
    onboardingNote: "Annual commitment required. Optional $2,000 onboarding raises Year 1 to $11,588.",
  },
];

const FAQS = [
  {
    question: "What is the main reason teams compare a ResponseHub alternative?",
    answer:
      "Most buyers look beyond ResponseHub for three practical reasons: they manage multiple client accounts or product lines that cannot share a single workspace, they work with macro-heavy or formula-driven Excel questionnaires that break on re-import, or they want a lower starting price with a done-for-you first workbook instead of a 7-day DIY trial and a $2,000 onboarding add-on.",
  },
  {
    question: "Does ResponseHub support multiple workspaces for vCISOs or agencies?",
    answer:
      "Based on ResponseHub's public pricing page checked in December 2026, all three plans (Starter, Business, and Enterprise) include 1 workspace. Multi-product and geo filtering via Tags is listed as Coming soon. If you advise 5 to 15 client companies as a fractional CISO, a single workspace creates an operational risk of mixing policies across clients.",
  },
  {
    question: "How much does ResponseHub cost compared to Security Review Ready?",
    answer:
      "ResponseHub publishes three tiers: Starter at $149/month (2 editor seats, +$49/seat), Business at $399/month (5 editors, API access), and Enterprise at $799/month (10 editors, annual billing only, SAML SSO and SCIM). An optional $2,000 hands-on onboarding fee is also listed. Security Review Ready starts at $0 for your first completed workbook (up to 300 rows) in 24 hours, then starts at $100/month for small teams and scales by team size without annual lock-in.",
  },
  {
    question: "Is ResponseHub SOC 2 or ISO 27001 certified?",
    answer:
      "As of December 2026, ResponseHub's public security page does not claim company-level SOC 2 or ISO 27001 certification. Instead, it discloses an annual third-party penetration test, EU hosting through DigitalOcean AMS3, AWS Bedrock EU, and Mistral AI France, a public DPA under UK Company No. 15845409, and the SOC 2 and ISO 27001 status of its subprocessors.",
  },
  {
    question: "When should a team pick ResponseHub instead of Security Review Ready?",
    answer:
      "Pick ResponseHub if your inbound reviews arrive mostly inside OneTrust, Whistic, or Zip web portals and you want its Chrome extension, if your engineers want an MCP server to query answers inside Claude, ChatGPT, Cursor, or Claude Code, or if strict EU data residency with DigitalOcean AMS3 and Mistral AI France is a procurement requirement for a single company.",
  },
  {
    question: "How does the Security Review Ready 24-hour pilot work?",
    answer:
      "You share one real customer questionnaire (up to 300 rows) along with your SOC 2 report, policies, or past completed sheets. Within 24 hours, you get back a completed file with explicit paragraph and page-number citations, gap flags where evidence is missing, and preserved Excel formulas and dropdowns. There is zero cost and no credit card requirement.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ResponseHubAlternativePage() {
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
            <span className="text-[#074E34] font-medium">
              ResponseHub Alternative
            </span>
          </nav>

          {/* Page Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] font-medium">
                <Scale className="w-3.5 h-3.5" />
                Comparison Guide
              </span>
              <span>By Security Review Ready Team</span>
              <span>|</span>
              <span>Checked December 2026</span>
            </div>

            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-4">
              ResponseHub Alternative: Security Review Ready vs ResponseHub
            </h1>

            <p className="text-base sm:text-lg text-[#566155] leading-relaxed mb-3">
              If you are evaluating a{" "}
              <strong className="text-[#1A1C19] font-medium">
                responsehub alternative
              </strong>
, both tools solve the same weekly bottleneck: turning SOC 2 reports,
              security policies, and past spreadsheets into defensible buyer answers
              without burning engineering hours. The real differences come down to
              workspace isolation, complex Excel fidelity, portal integrations,
              and how you pay to get started.
            </p>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed">
              Every ResponseHub figure below comes from public responsehub.ai
              pages checked in December 2026.
            </p>
          </header>

          {/* Direct Verdict (FIRST h2 inside <main>) */}
          <section className="bg-[#EBF3EF] p-6 sm:p-7 rounded-xl border border-[#C2DDD0] mb-8">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#1A1C19] mb-3">
              Which is better, Security Review Ready or ResponseHub?
            </h2>
            <p className="font-sans text-[15px] text-[#1A1C19] leading-relaxed">
              ResponseHub is the better pick for a single company that lives in
              OneTrust, Whistic, or Zip portals, wants a Chrome extension and MCP
              server for Claude, ChatGPT, Cursor, or Claude Code, or needs EU
              hosting on DigitalOcean AMS3 with a public UK DPA. Security Review
              Ready is the stronger fit if you want a lower starting price
              ($100/month vs $149/month), a free done-for-you 24-hour pilot on a
              real 300-row questionnaire instead of a DIY trial, isolated
              multi-client vaults for vCISOs, or strict preservation of nested
              Excel formulas and dropdowns before human sign-off.
            </p>
          </section>

          {/* Figure 1 early */}
          <ArticleVisual
            src="/images/vciso-isolated-vaults.svg"
            width={1040}
            height={380}
            alt="Multi-client isolated evidence vaults for vCISOs compared to single-workspace plans"
            caption="Figure 1: Strict per-client workspace isolation for fractional CISOs managing 5 to 15 client accounts."
          />

          {/* 10-Row Comparison Table */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Security Review Ready vs ResponseHub: 10-Point Comparison
            </h2>
            <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed mb-5">
              Compare workflow limits beside the feature list. A tool built for
              a 40-question portal can stall on a 300-row multi-tab .xlsx
              workbook with conditional dropdowns, and vice versa.
            </p>

            <div className="overflow-x-auto border border-[#E7E5DE] rounded-xl bg-white shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EBF3EF]/70 border-b border-[#E7E5DE]">
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] w-[24%]">
                      Dimension
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] w-[38%]">
                      Security Review Ready
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#566155] w-[38%]">
                      ResponseHub (responsehub.ai)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, idx) => (
                    <tr
                      key={row.dimension}
                      className={idx % 2 === 0 ? "bg-white" : "bg-[#FAF9F6]"}
                    >
                      <td className="p-3.5 text-sm font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.dimension}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top bg-[#EBF3EF]/20">
                        {row.srr}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.responsehub}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Pricing & Seat Math */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3 flex items-center gap-2.5">
              <Users className="w-6 h-6 text-[#28664A] shrink-0" />
              Pricing and Seat Math at 2, 5, and 10 Users
            </h2>
            <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed mb-4">
              ResponseHub publishes transparent pricing: Starter is $149/month (2
              editor seats, +$49/seat), Business is $399/month (5 editors, API
              access), and Enterprise is $799/month (10 editors, annual only,
              SAML SSO and SCIM). An optional $2,000 onboarding fee sits on top.
            </p>
            <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed mb-5">
              Security Review Ready starts at $0 for one completed workbook (up to
              300 rows) in 24 hours, then $100/month for small teams (customizable
              by team size) with zero annual lock-in or setup fee:
            </p>

            <div className="overflow-x-auto border border-[#E7E5DE] rounded-xl bg-white shadow-sm mb-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#EBF3EF]/70 border-b border-[#E7E5DE]">
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] w-[14%]">
                      Team Size
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] w-[30%]">
                      Security Review Ready
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#566155] w-[26%]">
                      ResponseHub Tier
                    </th>
                    <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-[#566155] w-[30%]">
                      ResponseHub Total Cost
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SEAT_MATH_ROWS.map((row, idx) => (
                    <tr
                      key={row.teamSize}
                      className={idx % 2 === 0 ? "bg-white" : "bg-[#FAF9F6]"}
                    >
                      <td className="p-3.5 text-sm font-semibold text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.teamSize}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top bg-[#EBF3EF]/20">
                        {row.srr}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.responsehubPlan}
                      </td>
                      <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        <div className="font-medium text-[#1A1C19]">
                          {row.responsehubMonthly}
                        </div>
                        <div className="text-xs text-[#566155] mt-1">
                          {row.onboardingNote}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-[#566155] leading-relaxed">
              Note on 5-user math: Starter plus 3 extra seats assumes ResponseHub&apos;s
              published +$49/seat rate ($149 + $147 = $296/month) and does not
              include API access. For full budget context against enterprise
              suites, see our{" "}
              <Link
                href="/compare/security-questionnaire-software-pricing"
                className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
              >
                security questionnaire software pricing guide
              </Link>
              .
            </p>
          </section>

          {/* Where ResponseHub Genuinely Wins */}
          <section className="mb-12 bg-white p-6 sm:p-7 rounded-xl border border-[#E7E5DE]">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3 flex items-center gap-2.5">
              <Server className="w-6 h-6 text-[#28664A] shrink-0" />
              Where ResponseHub Genuinely Wins
            </h2>
            <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed mb-4">
              ResponseHub shines on a few things we do not try to copy:
            </p>
            <ul className="space-y-3 text-sm text-[#566155]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-[#1A1C19]">
                    Chrome extension for web portals:
                  </strong>{" "}
                  Fills fields directly inside OneTrust, Whistic, and Zip portals.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-[#1A1C19]">
                    MCP Server for developer workflows:
                  </strong>{" "}
                  Connects approved answers to Claude, ChatGPT, Cursor, and Claude Code.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-[#1A1C19]">
                    EU residency and public UK DPA:
                  </strong>{" "}
                  Hosts on DigitalOcean AMS3, AWS Bedrock EU, and Mistral AI
                  France with a public DPA (UK Company No. 15845409).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#28664A] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-[#1A1C19]">
                    69 free policy templates:
                  </strong>{" "}
                  Useful starter templates for teams still drafting baseline policies.
                </span>
              </li>
            </ul>
            <p className="text-sm text-[#566155] leading-relaxed mt-4">
              One factual security note for vendor assessments: ResponseHub
              discloses an annual third-party penetration test, but does not claim
              company-level SOC 2 or ISO 27001 certification on its security page.
              Instead, it lists the SOC 2 and ISO 27001 status of its underlying
              subprocessors. If your buyer asks about your own questionnaire
              tool&apos;s audit status, check that distinction early.
            </p>
          </section>

          {/* Figure 2 mid-article */}
          <ArticleVisual
            src="/images/excel-formula-preservation.svg"
            width={1040}
            height={375}
            alt="Multi-tab Excel formula and validation dropdown preservation on completed questionnaires"
            caption="Figure 2: Preserving nested VLOOKUP/IF formulas and restricted dropdown lists inside buyer .xlsx workbooks."
          />

          {/* Where Security Review Ready Wins */}
          <section className="mb-12 space-y-6">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              Three Engineering Gaps Where Security Review Ready Pulls Ahead
            </h2>

            <div className="bg-white p-6 rounded-xl border border-[#E7E5DE]">
              <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#28664A] shrink-0" />
                1. Multi-Client Vault Isolation for vCISOs and Multi-Product Teams
              </h3>
              <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed mb-2">
                On ResponseHub&apos;s pricing page, every tier from Starter to
                Enterprise includes 1 workspace, and Tags for multi-product or
                geographic filtering are listed as Coming soon. That works fine
                for a single SaaS vendor with one product line.
              </p>
              <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed">
                It breaks down fast if you are a fractional CISO managing 8
                clients or a parent company selling separate EU and US platforms.
                If Client A uses AWS KMS rotation every 90 days and Client B uses
                manual annual rotation, mixing their artifacts in one workspace
                creates a compliance liability. Security Review Ready separates
                every account inside our{" "}
                <Link
                  href="/solutions/vciso-questionnaire-workspace"
                  className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
                >
                  vCISO isolated questionnaire workspace
                </Link>{" "}
                so one client&apos;s SOC 2 PDF never bleeds into another
                client&apos;s answers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E7E5DE]">
              <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-[#28664A] shrink-0" />
                2. Surgical Multi-Tab Excel Formula and Dropdown Preservation
              </h3>
              <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed mb-2">
                Enterprise buyers still email locked, multi-tab .xlsx files with
                nested{" "}
                <span className="font-mono text-xs text-[#074E34]">VLOOKUP</span>{" "}
                and{" "}
                <span className="font-mono text-xs text-[#074E34]">IF</span>{" "}
                scoring logic, summary tabs, and strict Yes/No/Partial
                dropdowns. Flattening a sheet into plain rows breaks scoring
                tabs, so procurement bounces the file right back.
              </p>
              <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed">
                Security Review Ready edits only the target answer cells inside
                the original workbook. Validation rules, conditional formatting,
                cross-sheet totals, and macro containers stay intact so the file
                you return looks identical to the file the buyer sent, only filled
                out.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#E7E5DE]">
              <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#28664A] shrink-0" />
                3. Explicit Paragraph Citations, Human Sign-Off, and a Free Pilot
              </h3>
              <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed mb-2">
                An overconfident AI answer can stall legal review for weeks.
                Security Review Ready attaches exact paragraph and page-number
                citations to every claim, flags missing evidence explicitly, and
                requires human sign-off before anything leaves your team.
              </p>
              <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed">
                Skip the DIY trial and the $2,000 onboarding add-on. Send one
                real sheet (up to 300 rows) via our{" "}
                <Link
                  href="/demo"
                  className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]"
                >
                  free 24-hour pilot page
                </Link>{" "}
                and inspect the returned .xlsx file first.
              </p>
            </div>
          </section>

          {/* How to Test Both Tools in One Afternoon */}
          <section className="mb-12 bg-white p-6 sm:p-7 rounded-xl border border-[#E7E5DE]">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-3">
              How to Test Both Platforms on One Real Questionnaire
            </h2>
            <p className="text-sm sm:text-[15px] text-[#566155] leading-relaxed mb-3">
              Skip sanitized vendor demos. Grab the messiest customer workbook in
              your inbox (ideally 150 to 300 rows with at least one scoring tab
              and one restricted dropdown column) and run three checks:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-sm text-[#566155]">
              <li>
                <strong className="text-[#1A1C19]">Formula check:</strong> Open
                the exported .xlsx file and confirm every summary score,
                dropdown menu, and cross-tab reference still calculates without{" "}
                <span className="font-mono text-xs text-[#074E34]">#REF!</span>{" "}
                errors.
              </li>
              <li>
                <strong className="text-[#1A1C19]">Citation audit:</strong> Pick
                10 drafted answers at random. Can a reviewer verify the exact
                paragraph and page number in your SOC 2 report in under 15
                seconds?
              </li>
              <li>
                <strong className="text-[#1A1C19]">Gap honesty:</strong> Include
                2 questions your policies do not cover (for example, fed-level
                authorizations or custom data-residency carve-outs). The tool
                should flag them for human review instead of guessing yes.
              </li>
            </ol>
          </section>

          {/* FAQs */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-5">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white p-5 sm:p-6 rounded-xl border border-[#E7E5DE]"
                >
                  <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#566155] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Comparisons */}
          <section className="mb-12">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4">
              Related Comparisons and Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/solutions/vciso-questionnaire-workspace"
                className="group bg-white p-5 rounded-xl border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-mono text-[#074E34] mb-1">
                    Multi-Client Workflow
                  </div>
                  <div className="text-sm font-semibold text-[#1A1C19] group-hover:text-[#074E34] transition-colors">
                    vCISO Questionnaire Workspace
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>

              <Link
                href="/compare/conveyor-alternative"
                className="group bg-white p-5 rounded-xl border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-mono text-[#074E34] mb-1">
                    Alternative Guide
                  </div>
                  <div className="text-sm font-semibold text-[#1A1C19] group-hover:text-[#074E34] transition-colors">
                    Conveyor Alternative Comparison
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>

              <Link
                href="/compare/wolfia-alternative"
                className="group bg-white p-5 rounded-xl border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-mono text-[#074E34] mb-1">
                    Alternative Guide
                  </div>
                  <div className="text-sm font-semibold text-[#1A1C19] group-hover:text-[#074E34] transition-colors">
                    Wolfia Alternative Comparison
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>

              <Link
                href="/compare/security-questionnaire-software-pricing"
                className="group bg-white p-5 rounded-xl border border-[#E7E5DE] hover:border-[#28664A] transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-mono text-[#074E34] mb-1">
                    Pricing Breakdown
                  </div>
                  <div className="text-sm font-semibold text-[#1A1C19] group-hover:text-[#074E34] transition-colors">
                    Security Questionnaire Software Pricing
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#566155] group-hover:text-[#074E34] shrink-0" />
              </Link>
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            source="ResponseHub Alternative"
            badge="Free 24-Hour Live Workbook Pilot"
            heading="Test Security Review Ready on Your Real Questionnaire"
            description="Send one real customer Excel questionnaire (up to 300 rows) with your SOC 2 report and policies. We return paragraph-cited answers with intact formulas and dropdowns in 24 hours at $0."
            buttonText="Start Free 24h Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
