import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  Scale,
  CheckCircle2,
  HelpCircle,
  FileSpreadsheet,
  ShieldCheck,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Panorays vs Whistic: 2027 TPRM & ROI Comparison",
  description:
    "Compare Panorays vs Whistic in 2027: external attack surface scoring vs Trust Catalog profiles, annual cost, and answering custom Excel sheets.",
  alternates: {
    canonical: "/compare/panorays-vs-whistic",
  },
  openGraph: {
    title: "Panorays vs Whistic: 2027 TPRM & ROI Comparison | Security Review Ready",
    description:
      "Compare Panorays vs Whistic in 2027: external attack surface scoring vs Trust Catalog profiles, annual cost, and answering custom Excel sheets.",
    url: "https://securityreviewready.com/compare/panorays-vs-whistic",
    siteName: "Security Review Ready",
    type: "article",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://securityreviewready.com" },
    { "@type": "ListItem", position: 2, name: "Compare", item: "https://securityreviewready.com/compare" },
    { "@type": "ListItem", position: 3, name: "Panorays vs Whistic", item: "https://securityreviewready.com/compare/panorays-vs-whistic" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://securityreviewready.com/compare/panorays-vs-whistic#article",
  headline: "Panorays vs Whistic: 2027 TPRM & ROI Comparison",
  description:
    "Compare Panorays vs Whistic in 2027: external attack surface scoring vs Trust Catalog profiles, annual cost, and answering custom Excel sheets.",
  datePublished: "2026-11-27T00:00:00Z",
  dateModified: "2026-12-26T00:00:00Z",
  author: { "@type": "Person", name: "Security Review Ready Team" },
  publisher: { "@type": "Organization", name: "Security Review Ready", url: "https://securityreviewready.com" },
  wordCount: 1298,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      "name": "What is the primary difference between Panorays and Whistic?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Panorays primarily emphasizes external attack surface scanning and non-intrusive cyber posture scoring combined with dynamic questionnaire workflows. Whistic focuses on a dual-sided vendor network and Trust Catalog, allowing companies to share pre-published security profiles (like SOC 2 reports and completed questionnaires) on-demand to bypass repetitive evaluations.",
      },
    },
    {
      "@type": "Question",
      "name": "Which platform is better for automating customer security questionnaires?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While both platforms offer questionnaire capabilities, they are primarily built around buyer-side Third-Party Risk Management (TPRM) or standardized profile sharing. If your objective is answering incoming custom customer spreadsheets with verified source citations, a dedicated responder engine like Security Review Ready automates multi-tab Excel files and portals within 24 hours with exact audit citations.",
      },
    },
    {
      "@type": "Question",
      "name": "How does pricing compare between Panorays and Whistic?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Both Panorays and Whistic operate on annual enterprise contract models. Panorays typically charges based on the number of monitored third-party vendors and domain assets, generally starting around $15,000 to $30,000/year. Whistic pricing is based on tier packages for vendor assessment credits or profile sharing, commonly starting from $12,000 to $25,000+/year.",
      },
    },
    {
      "@type": "Question",
      "name": "Can Panorays and Whistic evaluate AI safety or LLM risks?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Both platforms have added emerging AI governance modules to their questionnaire libraries, allowing buyers to assess whether suppliers train public models on customer data or deploy AI agents safely.",
      },
    },
  ],
};

export default function PanoraysVsWhisticPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="flex-1 pt-28 pb-20 page-transition">
        <div className="max-w-[1040px] mx-auto px-6">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-[#566155]">
            <Link href="/" className="hover:text-[#1A1C19] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/compare" className="hover:text-[#1A1C19] transition-colors">Compare</Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">Panorays vs Whistic</span>
          </nav>

          {/* Header */}
          <div className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <Scale className="w-3.5 h-3.5" />
              Vendor Risk Management Head-to-Head · 2027 Edition
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-4 leading-tight">
              Panorays vs Whistic: Which Vendor Risk Platform Fits Your Stack in 2027?
            </h1>
            <p className="text-[#566155] text-base sm:text-lg max-w-3xl leading-relaxed">
              Evaluating Panorays vs Whistic comes down to whether you need continuous external attack surface scoring for procurement or a proactive vendor trust network. This guide compares their outside-in risk telemetry, Trust Catalog workflows, annual pricing, implementation timelines, and how teams handle custom Excel questionnaires neither platform eliminates.
            </p>

            {/* TL;DR Box */}
            <div className="mt-6 p-4 rounded-lg bg-[#F0F7F4] border border-[#C2DDD0] text-sm text-[#1A1C19]">
              <p className="font-semibold mb-1">Quick Verdict &amp; Executive Summary</p>
              <p className="text-[#566155] leading-relaxed">
                Choose <strong>Panorays</strong> if your security team evaluates third-party suppliers and wants non-intrusive external attack surface scanning paired with dynamic questionnaires. Choose <strong>Whistic</strong> if you want a dual-sided Trust Catalog to publish and request standardized security profiles, and pair either stack with{" "}
                <Link href="/" className="text-[#28664A] font-semibold underline">Security Review Ready</Link>{" "}
                when enterprise buyers mandate custom Excel spreadsheets.
              </p>
            </div>
          </div>

          {/* Direct Comparison Verdict */}
          <section className="mb-10 p-6 rounded-xl bg-[#F0F7F4] border border-[#C2DDD0] shadow-sm">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Which is better, Panorays or Whistic?
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              Panorays wins for buyer-side TPRM programs evaluating third-party suppliers through external perimeter scans and automated risk ratings. Whistic wins for vendor-side security teams wanting to broadcast a proactive security profile across the Whistic Trust Catalog to buyers already using the network. When buyers sit outside Whistic&apos;s network and mandate custom Excel sheets or Panorays portals, Security Review Ready fills any buyer format in 24 hours with paragraph-level SOC 2 citations.
            </p>
          </section>

          <ArticleVisual
            src="/images/inside-out-vs-outside-in.svg"
            width={1040}
            height={395}
            alt="Buyer external TPRM evaluation (Panorays) vs seller trust network profile (Whistic) vs custom questionnaire response automation"
            caption="Figure 1: Asymmetric workflows, Panorays protects enterprise buyers while Whistic lets vendors broadcast proactive profiles."
          />

          {/* Feature Comparison Table */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Panorays vs Whistic: Feature Matrix
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#E7E5DE] rounded-xl overflow-hidden bg-white shadow-sm">
                <thead>
                  <tr className="bg-[#EBF3EF] border-b border-[#E7E5DE]">
                    <th className="text-left px-4 py-3 font-semibold text-[#074E34] text-xs">Evaluation Dimension</th>
                    <th className="text-left px-4 py-3 font-semibold text-[#1A1C19] text-xs">Panorays</th>
                    <th className="text-left px-4 py-3 font-semibold text-[#1A1C19] text-xs">Whistic</th>
                  </tr>
                </thead>
                <tbody className="text-xs text-[#566155] divide-y divide-[#E7E5DE]">
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1A1C19]">Primary Core Capability</td>
                    <td className="px-4 py-3">External attack surface scanning + dynamic questionnaire mapping</td>
                    <td className="px-4 py-3">Vendor risk profile network + Trust Catalog exchange</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1A1C19]">Automated Outside-In Scanning</td>
                    <td className="px-4 py-3 text-[#28664A] font-semibold">Deep (DNS, SSL, open ports, breach intel)</td>
                    <td className="px-4 py-3">Integrates third-party scores (BitSight, SecurityScorecard)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1A1C19]">Vendor Trust Profile Sharing</td>
                    <td className="px-4 py-3">Custom vendor portal</td>
                    <td className="px-4 py-3 text-[#28664A] font-semibold">Native Whistic Profile &amp; Trust Catalog</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1A1C19]">Questionnaire Customization</td>
                    <td className="px-4 py-3">Automated conditional questions based on scan findings</td>
                    <td className="px-4 py-3">Standard templates (CAIQ, SIG, VSA) + custom builder</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1A1C19]">Continuous Monitoring Cadence</td>
                    <td className="px-4 py-3">Ongoing perimeter checks between annual reviews</td>
                    <td className="px-4 py-3">Profile update notifications + integrated score feeds</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#1A1C19]">Inbound Custom Excel Handling</td>
                    <td className="px-4 py-3">Buyer-centric; limited seller spreadsheet preservation</td>
                    <td className="px-4 py-3">AI Smart Response drafts from profile; manual export review</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Pricing, Implementation Time & Buyer/Seller Fit */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Pricing, Implementation Time &amp; Buyer/Seller Fit
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-4">
              Before committing budget to an annual Third-Party Risk Management (TPRM) license, verify whether your team sits primarily on the buying side (assessing suppliers) or the selling side (closing enterprise deals). Software cost is only half the equation; engineering and GRC hours spent triaging false-positive perimeter alerts or reformatting spreadsheets often outweigh the subscription fee.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Dimension
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Panorays
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Whistic
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Security Review Ready (Add-On / Responder)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      Typical Annual Cost
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      ~$15,000–$30,000+/yr based on monitored vendor count and domain tiers
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      ~$12,000–$25,000+/yr based on assessment credit tiers and profile seats
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Transparent pay-as-you-go or predictable team plans; free initial pilot
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      Implementation Time
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      2–4 weeks for vendor inventory import, domain scoping, and risk weighting
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      2–3 weeks for Trust Catalog setup, CAIQ/SIG upload, and CRM integration
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Under 24 hours from SOC 2/policy upload to cited spreadsheet draft
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      Primary Buyer vs. Seller Fit
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      <strong>Buyer-first:</strong> built for CISOs and procurement teams vetting suppliers
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      <strong>Dual-sided network:</strong> strong for buyers and mid-market SaaS sellers
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      <strong>Seller-first:</strong> built for revenue, GRC, and SE teams answering buyer reviews
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      Custom Excel Questionnaires
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Sends standardized/adaptive web forms; does not solve inbound client Excel sheets
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Deflects with Trust Profile links; AI Smart Response assists when deflected sheets fail
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Native multi-tab <code>.xlsx</code> ingestion preserving formulas, validation, and layout
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      Audit Citation Grounding
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Links findings to external scan telemetry and supplier portal uploads
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Reuses prior questionnaire Q&amp;A pairs stored in Whistic Knowledge Base
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Exact page, section, and control-ID citations tied to SOC 2, ISO, and policies
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Deep Dive Panorays */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Where Panorays Excels
            </h2>
            <div className="space-y-4 text-sm text-[#566155] leading-relaxed">
              <p>
                Panorays combines inside-out context (supplier questionnaires) with outside-in technical evaluation (non-intrusive attack surface reconnaissance). Instead of treating every vendor equally with a static 200-question spreadsheet, Panorays inspects a supplier&apos;s public footprint across DNS records, cloud infrastructure, SSL/TLS posture, and breach intelligence, then adjusts what it asks accordingly.
              </p>
              <p>
                For security teams primarily looking at external threat surface telemetry, it is also worth comparing{" "}
                <Link href="/compare/panorays-vs-riskiq" className="text-[#28664A] font-medium underline">Panorays vs RiskIQ</Link>{" "}
                or evaluating exchange-based risk models in{" "}
                <Link href="/compare/panorays-vs-cybergrx" className="text-[#28664A] font-medium underline">Panorays vs CyberGRX</Link>.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white border border-[#E7E5DE] rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-[#1A1C19] text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A]" /> Context-Aware Questionnaires
                  </h3>
                  <p className="text-xs">Questions dynamically adapt based on discovered external technology assets (for example, tailoring cloud or email authentication checks to detected infrastructure).</p>
                </div>
                <div className="bg-white border border-[#E7E5DE] rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-[#1A1C19] text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A]" /> Continuous Attack Surface Tracking
                  </h3>
                  <p className="text-xs">Monitors vendor domains year-round for SSL expirations, exposed services, or compromised credentials between formal annual procurement reviews.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Deep Dive Whistic */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Where Whistic Excels
            </h2>
            <div className="space-y-4 text-sm text-[#566155] leading-relaxed">
              <p>
                Whistic was engineered around questionnaire deflection. By operating an on-demand vendor network, SaaS suppliers publish verified compliance artifacts (SOC 2 Type II, ISO 27001, CAIQ, SIG Lite) to a centralized Whistic Profile. Enterprise buyers can then pull pre-completed documentation from the Whistic Trust Catalog before even scheduling a kickoff call.
              </p>
              <p>
                When a supplier is not yet in the catalog, or when a B2B seller receives a custom security review, Whistic AI Smart Response drafts answers from stored knowledge-base pairs. However, teams that only need outbound questionnaire completion without maintaining a full TPRM network often evaluate a lighter{" "}
                <Link href="/compare/whistic-alternative" className="text-[#28664A] font-medium underline">Whistic alternative</Link>.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white border border-[#E7E5DE] rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-[#1A1C19] text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A]" /> Whistic Trust Catalog
                  </h3>
                  <p className="text-xs">Search thousands of pre-assessed vendor profiles to speed up initial security clearances without emailing static spreadsheets back and forth.</p>
                </div>
                <div className="bg-white border border-[#E7E5DE] rounded-xl p-4 shadow-sm">
                  <h3 className="font-semibold text-[#1A1C19] text-sm mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A]" /> Whistic AI Smart Response
                  </h3>
                  <p className="text-xs">Drafts responses using historical Q&amp;A profiles when custom client questionnaires cannot be deflected to the public or gated trust center.</p>
                </div>
              </div>
            </div>
          </section>

          <ArticleVisual
            src="/images/srr-roi-calculator.png"
            width={2720}
            height={1712}
            alt="Implementation timeline and ROI comparison between Panorays, Whistic, and Security Review Ready"
            caption="Figure 2: Comparing enterprise procurement rollout timelines and SaaS vendor time savings."
          />

          {/* Handling Custom Excel Questionnaires */}
          <section className="mb-14 bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#1A1C19] mb-3 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-[#28664A]" />
              Handling Custom Excel Questionnaires Neither Platform Eliminates
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-4">
              In practice, Fortune 500 banks, healthcare networks, and regulated enterprises rarely accept a vendor&apos;s Whistic Trust Catalog link or Panorays score as a substitute for their own due diligence. Procurement teams routinely attach proprietary 250- to 500-row Excel workbooks containing locked tabs, dropdown validation (Yes / No / Partial / N/A), conditional risk-weighting formulas, and mandatory evidence comment columns.
            </p>
            <p className="text-sm text-[#566155] leading-relaxed mb-5">
              Copying answers out of a TPRM portal by hand reintroduces formatting errors and stale claims. Whether you run Panorays, Whistic, or are researching a{" "}
              <Link href="/compare/panorays-alternative" className="text-[#28664A] font-medium underline">Panorays alternative</Link>, follow a strict engineering workflow for inbound spreadsheets:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#28664A]" /> 1. Ground Answers in Primary Artifacts
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Anchor every technical response directly to your current SOC 2 Type II report, penetration test executive summary, encryption standards, and incident response policy rather than unverified historical Q&amp;A snippets.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-1 flex items-center gap-1.5">
                  <FileSpreadsheet className="w-4 h-4 text-[#28664A]" /> 2. Preserve Workbook Structure
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Never convert complex customer <code>.xlsx</code> files to CSV or flat text. Keep sheet names, merged headers, data-validation dropdowns, and risk-scoring formulas intact so the buyer&apos;s macro ingestion script passes on the first upload.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A]" /> 3. Attach Verifiable Page Citations
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Require every affirmative control claim to cite the exact document title, section heading, and page number, making security team sign-off and customer auditor verification fast and deterministic.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-1 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#28664A]" /> 4. Flag Gaps Instead of Guessing
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  When a buyer asks about a control missing from your evidence corpus (for example, customer-managed KMS keys or regional data residency), surface an explicit gap flag for engineering review instead of letting generic AI fill in a plausible-sounding &ldquo;Yes.&rdquo;
                </p>
              </div>
            </div>
            <p className="text-sm text-[#566155] leading-relaxed">
              This is where{" "}
              <Link href="/how-it-works" className="text-[#28664A] font-semibold underline">Security Review Ready&apos;s citation engine</Link>{" "}
              complements your TPRM stack: upload the customer&apos;s raw Excel file alongside your{" "}
              <Link href="/security" className="text-[#28664A] font-semibold underline">isolated compliance documentation</Link>, and receive a formatted, source-cited draft workbook ready for rapid GRC review in under 24 hours.
            </p>
          </section>

          {/* FAQ */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-16 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              Panorays vs Whistic: Frequently Asked Questions
            </h2>
            <div className="space-y-5 text-sm">
              {faqSchema.mainEntity.map((item, i) => (
                <div key={i} className={i < faqSchema.mainEntity.length - 1 ? "border-b border-[#E7E5DE]/60 pb-4" : ""}>
                  <h3 className="font-semibold text-[#1A1C19] mb-1">{item.name}</h3>
                  <p className="text-xs text-[#566155] leading-relaxed">{item.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Comparisons */}
          <section className="mb-16">
            <h2 className="font-sans text-lg font-semibold text-[#1A1C19] mb-4">Related Comparisons &amp; Resources</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/compare/panorays-alternative" className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm">
                <p className="text-sm font-medium text-[#1A1C19]">Panorays Alternative</p>
                <p className="text-xs text-[#566155] mt-1">Dedicated questionnaire response automation for sellers.</p>
              </Link>
              <Link href="/compare/whistic-alternative" className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm">
                <p className="text-sm font-medium text-[#1A1C19]">Whistic Alternative</p>
                <p className="text-xs text-[#566155] mt-1">Bypass vendor lock-in with open citation evidence.</p>
              </Link>
              <Link href="/compare/panorays-vs-cybergrx" className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm">
                <p className="text-sm font-medium text-[#1A1C19]">Panorays vs CyberGRX</p>
                <p className="text-xs text-[#566155] mt-1">Attack surface ratings vs shared risk exchange.</p>
              </Link>
              <Link href="/compare/panorays-vs-riskiq" className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm">
                <p className="text-sm font-medium text-[#1A1C19]">Panorays vs RiskIQ</p>
                <p className="text-xs text-[#566155] mt-1">Attack surface discovery vs vendor management.</p>
              </Link>
            </div>
          </section>

          <InlineCta
            source="Panorays vs Whistic Comparison"
            heading="Need to answer customer security questionnaires 10x faster?"
            description="Upload your pending vendor review spreadsheet and SOC 2 report. We'll return 100% source-cited draft answers for free within 24 hours."
            buttonText="Start Free Questionnaire Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
