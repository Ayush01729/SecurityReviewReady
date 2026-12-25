import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  Scale,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Database,
  Lock,
  Layers,
  HelpCircle,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Panorays vs CyberGRX: 2027 TPRM Comparison",
  description:
    "Compare Panorays vs CyberGRX (ProcessUnity) on automated external cyber scans, 15,000+ exchange profiles, pricing, and questionnaire workflows.",
  alternates: {
    canonical: "/compare/panorays-vs-cybergrx",
  },
  openGraph: {
    title: "Panorays vs CyberGRX: 2027 TPRM Comparison | Security Review Ready",
    description:
      "Compare Panorays vs CyberGRX (ProcessUnity) on automated external cyber scans, 15,000+ exchange profiles, pricing, and questionnaire workflows.",
    url: "https://securityreviewready.com/compare/panorays-vs-cybergrx",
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
    { "@type": "ListItem", position: 3, name: "Panorays vs CyberGRX", item: "https://securityreviewready.com/compare/panorays-vs-cybergrx" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://securityreviewready.com/compare/panorays-vs-cybergrx#article",
  headline: "Panorays vs CyberGRX: 2027 TPRM Comparison",
  description:
    "Compare Panorays vs CyberGRX (ProcessUnity) on automated external cyber scans, 15,000+ exchange profiles, pricing, and questionnaire workflows.",
  datePublished: "2026-11-27T00:00:00Z",
  dateModified: "2026-12-26T00:00:00Z",
  author: { "@type": "Person", name: "Security Review Ready Team" },
  publisher: { "@type": "Organization", name: "Security Review Ready", url: "https://securityreviewready.com" },
  wordCount: 1650,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does CyberGRX differ from Panorays?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CyberGRX (now ProcessUnity Global Risk Exchange) operates a centralized exchange of 15,000+ standardized, tiered third-party risk assessments paired with predictive threat intelligence, allowing enterprises to order pre-completed profiles from a shared pool. Panorays combines continuous outside-in external attack surface scanning with customizable inside-out questionnaires tailored to each vendor's business context.",
      },
    },
    {
      "@type": "Question",
      name: "Which platform is better for large financial institutions?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CyberGRX is widely adopted by Tier 1 banks and heavily regulated financial institutions that require standardized framework mappings, multi-tier evidence validation, and shared exchange coverage across thousands of common suppliers. Panorays is frequently chosen by mid-market and enterprise security teams prioritizing continuous perimeter visibility, customizable questionnaires, and automated vendor risk scoring.",
      },
    },
    {
      "@type": "Question",
      name: "How do Panorays and CyberGRX compare on pricing and total cost of ownership?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Both platforms use annual enterprise subscription pricing, though their cost drivers differ. Panorays typically prices by monitored vendor count and external attack surface scope, whereas CyberGRX combines platform licensing with per-assessment or exchange-tier credits. Buyers should factor in internal analyst time for validating custom questionnaires or resolving disputed scan findings.",
      },
    },
    {
      "@type": "Question",
      name: "How can vendors complete questionnaires from Panorays or CyberGRX faster?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SaaS suppliers receiving requests from Panorays, CyberGRX, or buyer spreadsheets can use Security Review Ready to ingest their existing SOC 2 Type II reports, ISO 27001 documentation, and internal security policies, generating 100% source-cited draft responses in under 24 hours.",
      },
    },
  ],
};

export default function PanoraysVsCybergrxPage() {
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
            <span className="text-[#074E34] font-medium">Panorays vs CyberGRX</span>
          </nav>

          {/* Header */}
          <div className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <Scale className="w-3.5 h-3.5" />
              Third-Party Cyber Risk Analysis · Updated December 26, 2026
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-4 leading-tight">
              Panorays vs CyberGRX: Comparing Attack Surface Scoring vs Predictive Risk Exchange
            </h1>
            <p className="text-[#566155] text-base sm:text-lg max-w-3xl leading-relaxed mb-3">
              Evaluating Panorays vs CyberGRX (now ProcessUnity Global Risk Exchange) comes down to one architectural divide: dynamic outside-in perimeter scanning paired with custom questionnaires versus a centralized exchange of 15,000+ pre-completed, validated supplier assessments.
            </p>
            <p className="text-[#566155] text-base max-w-3xl leading-relaxed">
              Both platforms help enterprise security teams govern third-party cyber risk, yet neither eliminates the manual bottleneck for software vendors asked to answer them. Below is an engineering-grounded breakdown of features, pricing mechanics, buyer TCO, and how suppliers complete both workflows in 24 hours.
            </p>

            {/* Executive Summary Box */}
            <div className="mt-6 p-5 rounded-xl bg-[#F0F7F4] border border-[#C2DDD0] text-sm text-[#1A1C19]">
              <div className="font-semibold text-[#074E34] mb-1.5 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                Executive Summary
              </div>
              <p className="text-[#566155] leading-relaxed">
                Choose <strong>Panorays</strong> if your third-party risk team prioritizes continuous external attack surface monitoring, domain-level cyber posture scoring, and flexible questionnaires tailored to each vendor&apos;s data access.
                Choose <strong>CyberGRX</strong> if you manage a large, regulated supplier portfolio and want instant access to standardized, analyst-validated assessments from a shared global exchange, plus predictive risk scores before a vendor responds.
                If you are a <strong>SaaS vendor</strong> receiving questionnaires from either platform,{" "}
                <Link href="/" className="text-[#074E34] font-semibold underline">
                  Security Review Ready
                </Link>{" "}
                turns your SOC 2 report and policies into exact, citation-backed draft answers in under 24 hours.
              </p>
            </div>
          </div>

          <section className="mb-10 p-6 rounded-xl bg-[#F0F7F4] border border-[#C2DDD0]">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Which is better, Panorays or CyberGRX (ProcessUnity)?
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              CyberGRX (ProcessUnity) wins for large enterprises wanting access to an exchange of 15,000+ standardized, pre-assessed third-party risk profiles and predictive likelihood scoring before initiating custom vendor audits. Panorays wins for mid-market and enterprise TPRM teams prioritizing real-time outside-in domain attack surface scoring combined with automated questionnaire chasing. For SaaS vendors on the receiving end of either platform, Security Review Ready turns your SOC 2 report into verified questionnaire responses in under 24 hours.
            </p>
          </section>

          <ArticleVisual
            src="/images/inside-out-vs-outside-in.svg"
            width={1040}
            height={395}
            alt="Comparison diagram between CyberGRX risk exchange profiles and Panorays dynamic external perimeter scans vs inside-out questionnaire automation"
            caption="Figure 1: Risk exchange (CyberGRX) vs external attack surface scoring (Panorays) vs vendor-side response engines."
          />

          {/* Deep 8-Row Feature & Pricing Matrix */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Panorays vs CyberGRX vs Security Review Ready: Feature &amp; Pricing Matrix
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-6 max-w-3xl">
              Because buyer-side TPRM platforms and vendor-side response engines solve opposite halves of the same security review cycle, comparing all three side by side clarifies where each tool fits in your stack.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Evaluation Criterion
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Panorays
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      CyberGRX (ProcessUnity)
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Security Review Ready
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                      Primary Side &amp; Architecture
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Buyer-side TPRM combining external attack surface scans with automated questionnaires.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Buyer-side risk exchange built on standardized, tiered assessments and predictive analytics.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Vendor-side questionnaire responder engine built for SaaS security and GRC teams.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                      Outside-In Attack Surface Scanning
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Native continuous scanning across web assets, DNS, SSL/TLS, email hygiene, and exposed services.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Predictive Risk Profile plus integrations with third-party cyber rating feeds.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Not an external scanner; focuses on internal control evidence and audit artifacts.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                      Pre-Completed Exchange Coverage
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Vendor portal for sharing responses across Panorays customers, smaller catalog than CyberGRX.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Global Exchange of 15,000+ completed, standardized assessments across Tiers 1–3.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Generates answers for any buyer exchange, portal, or custom Excel/Word DDQ on demand.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                      Questionnaire Customization
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      High: context-aware questions dynamically scoped by inherent risk and business relationship.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Standardized core control framework (mapped to NIST, ISO, SIG, PCI) for cross-vendor consistency.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Adapts automatically to any buyer format, SIG, CAIQ, HECVAT, custom XLSX, or web portals.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                      Evidence Validation &amp; Grounding
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Cross-checks vendor questionnaire answers against observed external scan findings.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Tier 1 and Tier 2 exchange assessments include third-party analyst artifact validation.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Every drafted answer includes verbatim page, section, and paragraph citations to your SOC 2/ISO docs.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                      Typical Deployment &amp; Turnaround
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      External scores generate in minutes; full vendor questionnaire completion depends on supplier speed.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Instant access if the supplier is in the exchange; 2–6 weeks when commissioning a fresh validated assessment.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Completed questionnaire drafts delivered within 24 hours from existing audit packages.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                      Pricing Model &amp; Entry Tier
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Annual enterprise contract scaled by monitored vendor count and domain modules (quote-based).
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Annual subscription plus tiered exchange assessment credits or enterprise portfolio bundles.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Free first-questionnaire pilot; predictable per-review or annual plans with zero buyer-side seat bloat.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                      Best-Fit Organization
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Mid-market and enterprise GRC teams wanting unified external ratings and agile vendor outreach.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Global banks, insurers, and Fortune 500 programs standardizing high-volume vendor due diligence.
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      B2B SaaS vendors and vCISOs answering Panorays, CyberGRX, and enterprise DDQs without stalling deals.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 1: Risk Exchange Reuse vs Dynamic Cyber Ratings */}
          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono text-[#074E34] uppercase tracking-wider mb-2">
              <Database className="w-4 h-4" />
              Architectural Deep Dive
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Risk Exchange Reuse vs Dynamic Cyber Ratings
            </h2>
            <div className="space-y-4 text-sm text-[#566155] leading-relaxed">
              <p>
                The fundamental difference between CyberGRX and Panorays lies in how each platform resolves the cold-start problem when a procurement team onboards a new supplier. CyberGRX, acquired by ProcessUnity and operated as the ProcessUnity Global Risk Exchange, bets on network standardization. Rather than asking every vendor to fill out a bespoke spreadsheet for each new buyer, CyberGRX maintains a central repository of more than 15,000 completed assessments mapped to controls across NIST 800-53, ISO 27001, PCI DSS, and HIPAA.
              </p>
              <p>
                When a buyer searches for a major cloud provider or established SaaS platform inside CyberGRX, there is a high probability that an existing Tier 1 (validated with supporting artifacts), Tier 2 (validated via documentation review), or Tier 3 (self-attested) profile already sits on the exchange. Even when a supplier has not yet joined the exchange, CyberGRX generates an Auto Inherent Risk score and a Predictive Risk Profile built from threat intelligence and peer modeling so risk teams can triage early.
              </p>
              <p>
                Panorays takes an active, perimeter-first approach. Instead of relying primarily on a shared questionnaire catalog, Panorays begins by scanning the vendor&apos;s external digital footprint, inspecting DNS configurations, TLS certificates, open ports, shadow IT subdomains, breach intelligence, and third-party software dependencies. That outside-in telemetry is fused with an inside-out questionnaire dynamically tailored to the business relationship: a payroll processor handling SSNs receives deeper privacy and access-control scrutiny than a marketing design vendor with zero production data access.
              </p>
              <p>
                If your evaluation focuses heavily on external attack surface accuracy versus pure threat intelligence feeds, it is also worth comparing how Panorays stacks up against dedicated attack-surface tools in our{" "}
                <Link href="/compare/panorays-vs-riskiq" className="text-[#074E34] font-semibold underline">
                  Panorays vs RiskIQ comparison
                </Link>{" "}
                or exploring network-driven trust catalogs in our{" "}
                <Link href="/compare/panorays-vs-whistic" className="text-[#074E34] font-semibold underline">
                  Panorays vs Whistic breakdown
                </Link>.
              </p>
            </div>
          </section>

          <ArticleVisual
            src="/images/vendor-risk-tiering-tree.svg"
            width={1040}
            height={395}
            alt="Vendor risk tiering tree showing how TPRM platforms route Tier 1 through Tier 3 assessments"
            caption="Figure 2: How enterprise TPRM teams segment suppliers across predictive exchange ratings and custom questionnaires."
          />

          {/* Section 2: Buyer TCO vs Vendor Friction */}
          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono text-[#074E34] uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              Total Cost &amp; Operational Reality
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Buyer TCO vs Vendor Friction
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A]" />
                  Panorays: Buyer TCO &amp; Trade-Offs
                </h3>
                <ul className="space-y-2.5 text-sm text-[#566155] leading-relaxed">
                  <li>
                    <strong className="text-[#1A1C19]">Predictable portfolio licensing:</strong> Typically scoped by the number of actively monitored suppliers and domain footprints, making annual budgeting straightforward for mid-market teams.
                  </li>
                  <li>
                    <strong className="text-[#1A1C19]">Lower custom-survey engineering overhead:</strong> Built-in smart questionnaires shorten setup time compared to legacy GRC suites, though security engineers still spend time triaging false-positive external scan alerts.
                  </li>
                  <li>
                    <strong className="text-[#1A1C19]">Vendor friction point:</strong> Suppliers frequently push back when automated external ratings penalize shared CDN IPs, intentionally public sandbox domains, or legacy subdomains outside production scope.
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-3 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#28664A]" />
                  CyberGRX: Buyer TCO &amp; Trade-Offs
                </h3>
                <ul className="space-y-2.5 text-sm text-[#566155] leading-relaxed">
                  <li>
                    <strong className="text-[#1A1C19]">Credit-based assessment economics:</strong> Platform access is paired with assessment ordering tiers; requesting a newly validated Tier 1 assessment carries higher marginal cost and wait time than pulling an existing exchange profile.
                  </li>
                  <li>
                    <strong className="text-[#1A1C19]">Reduced analyst validation load:</strong> Offloading evidence verification to CyberGRX analysts saves internal headcount for banks and enterprises reviewing hundreds of critical vendors annually.
                  </li>
                  <li>
                    <strong className="text-[#1A1C19]">Vendor friction point:</strong> Smaller SaaS vendors not yet on the exchange face a dense, multi-hundred-control framework and strict evidence upload windows before deals can close.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-[#FAF9F6] border border-[#E7E5DE] rounded-xl p-5 text-sm text-[#566155] leading-relaxed">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#074E34] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1A1C19] block mb-1">The hidden bottleneck on both platforms: supplier response latency</strong>
                  No matter whether a buyer adopts Panorays or CyberGRX, 60% to 80% of review delays happen on the supplier side. When a B2B vendor receives a 250-question portal invite during quarter-end procurement, sales engineers scramble to copy-paste answers from stale spreadsheets, often introducing contradictions that trigger follow-up remediation loops. To evaluate broader buyer- and vendor-side options, see our guide to{" "}
                  <Link href="/compare/panorays-alternative" className="text-[#074E34] font-semibold underline">
                    Panorays alternatives
                  </Link>{" "}
                  and our{" "}
                  <Link href="/resources/third-party-risk-assessment-questionnaire" className="text-[#074E34] font-semibold underline">
                    third-party risk assessment questionnaire guide
                  </Link>.
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: How SaaS Suppliers Answer Both in 24 Hours */}
          <section className="mb-14 bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-mono text-[#074E34] uppercase tracking-wider mb-2">
              <Clock className="w-4 h-4" />
              Vendor-Side Execution Playbook
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              How SaaS Suppliers Answer Both Panorays and CyberGRX in 24 Hours
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-6">
              If your revenue team is blocked by an enterprise buyer using Panorays or CyberGRX, you do not need to buy a buyer-side TPRM platform to respond quickly. Following a structured, evidence-first workflow turns multi-week questionnaire backlogs into a predictable 24-hour SLA:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <span className="text-xs font-mono font-semibold text-[#074E34]">STEP 01 · INGEST EVIDENCE</span>
                <h3 className="font-sans text-base font-semibold text-[#1A1C19] mt-1 mb-2">
                  Centralize Authoritative Controls
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Upload your latest SOC 2 Type II report, ISO 27001 Statement of Applicability, penetration test executive summary, and Information Security Policy into an isolated workspace rather than relying on unverified Q&amp;A memory.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <span className="text-xs font-mono font-semibold text-[#074E34]">STEP 02 · GROUND EVERY CLAIM</span>
                <h3 className="font-sans text-base font-semibold text-[#1A1C19] mt-1 mb-2">
                  Draft with Paragraph-Level Citations
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  <Link href="/how-it-works" className="text-[#074E34] font-semibold underline">
                    Security Review Ready
                  </Link>{" "}
                  maps every Panorays or CyberGRX control question to exact page numbers and clauses in your audit artifacts, flagging genuine gaps instead of hallucinating compliance claims.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <span className="text-xs font-mono font-semibold text-[#074E34]">STEP 03 · RECONCILE &amp; EXPORT</span>
                <h3 className="font-sans text-base font-semibold text-[#1A1C19] mt-1 mb-2">
                  Clear Scan Disputes &amp; Portal Submit
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Pair your cited responses with brief architectural notes for any out-of-scope external findings (such as sandbox domains or CDN headers), review in minutes, and submit cleanly inside the buyer&apos;s portal or spreadsheet.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#E7E5DE]/80 text-sm">
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 font-semibold text-[#074E34] hover:text-[#28664A] transition-colors"
              >
                See how Security Review Ready handles complex TPRM questionnaires
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-[#E7E5DE]">|</span>
              <Link
                href="/security"
                className="text-[#566155] hover:text-[#1A1C19] underline transition-colors"
              >
                Review our zero-retention security architecture
              </Link>
            </div>
          </section>

          {/* FAQ */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-16 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-5 text-sm">
              {faqSchema.mainEntity.map((item, i) => (
                <div key={i} className={i < faqSchema.mainEntity.length - 1 ? "border-b border-[#E7E5DE]/60 pb-4" : ""}>
                  <h3 className="font-semibold text-[#1A1C19] mb-1.5">{item.name}</h3>
                  <p className="text-sm text-[#566155] leading-relaxed">{item.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>

          <InlineCta
            source="Panorays vs CyberGRX Comparison"
            heading="Complete your customer security assessment in 24 hours"
            description="Upload your pending vendor questionnaire and SOC 2 audit report. Get 100% source-cited draft answers for free."
            buttonText="Start Free Questionnaire Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
