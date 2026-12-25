import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { Scale, ArrowRight, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Compare Security Questionnaire Software [2027]",
  description:
    "Side-by-side comparisons of Security Review Ready vs Conveyor, Whistic, SafeBase, Wolfia, Vanta, Responsive, and SecurityPal. See pricing & citations.",
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    title: "Compare Security Questionnaire Software [2027]",
    description:
      "Honest, side-by-side comparisons of Security Review Ready against Conveyor, Whistic, Panorays, SafeBase, Responsive, and legacy vendor risk platforms.",
    url: "https://securityreviewready.com/compare",
    siteName: "Security Review Ready",
    type: "website",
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
      "name": "Compare Software",
      "item": "https://securityreviewready.com/compare",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the difference between vendor network profiles and open response software?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Vendor network platforms (like Whistic) require both buyers and sellers to register on a proprietary platform to exchange profiles. Open response software (like Security Review Ready) works directly with whatever format the buyer sends, including custom Excel files, Word documents, and external web portals.",
      },
    },
    {
      "@type": "Question",
      "name": "How does Security Review Ready differ from third-party risk assessment platforms like Panorays?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Panorays is built for enterprise buyers to assess external attack surface risk and score supplier security posture. Security Review Ready is built for software vendors who need to rapidly answer incoming customer questionnaires with verified audit citations.",
      },
    },
  ],
};

const COMPARISONS = [
  {
    slug: "conveyor-alternative",
    competitor: "Conveyor",
    title: "Why B2B SaaS Teams Choose Security Review Ready Over Conveyor",
    summary:
      "A detailed feature, citation precision, and workflow comparison for fast-moving software startups evaluating alternatives to Conveyor.",
    badge: "Most Popular Comparison",
  },
  {
    slug: "whistic-alternative",
    competitor: "Whistic",
    title: "Security Review Ready vs Whistic: Comparison for Modern B2B SaaS",
    summary:
      "Compare vendor network lock-in, AI evidence grounding, setup speed, and pricing models between Security Review Ready and Whistic.",
    badge: "Enterprise Alternative",
  },
  {
    slug: "wolfia-alternative",
    competitor: "Wolfia",
    title: "Security Review Ready vs Wolfia: Citation Depth & Human Controls",
    summary:
      "Compare paragraph-level citations, human-in-the-loop enforcement, Excel formula preservation, and free pilot availability between Security Review Ready and Wolfia.",
    badge: "AI-First Comparison",
  },
  {
    slug: "safebase-alternative",
    competitor: "SafeBase",
    title: "SafeBase Alternative: Trust Center vs Questionnaire Engine",
    summary:
      "Understand the difference between Trust Center platforms (SafeBase) and inbound questionnaire response engines (Security Review Ready), and when you need both.",
    badge: "Platform Type Comparison",
  },
  {
    slug: "vanta-questionnaire-alternative",
    competitor: "Vanta Questionnaires",
    title: "Security Review Ready vs Vanta Questionnaires",
    summary:
      "Compare dedicated questionnaire automation with exact page-level citations vs bundled GRC platform questionnaire modules.",
    badge: "GRC vs Dedicated Engine",
  },
  {
    slug: "panorays-alternative",
    competitor: "Panorays",
    title: "Panorays Alternative & Whistic vs Panorays Breakdown",
    summary:
      "Understand the difference between buyer-side third-party cyber risk scoring (Panorays), profile networks (Whistic), and vendor response automation.",
    badge: "Risk Platform Comparison",
  },
  {
    slug: "security-questionnaire-software-pricing",
    competitor: "Pricing Breakdown",
    title: "Security Questionnaire Software Pricing: The 2027 Cost Matrix",
    summary:
      "Unvarnished comparison of annual contract costs, onboarding fees, and free-pilot options across Conveyor, Whistic, SafeBase, Loopio, and HyperComply.",
    badge: "2027 Cost Guide",
  },
  {
    slug: "conveyor-vs-safebase",
    competitor: "Conveyor vs SafeBase",
    title: "Conveyor vs SafeBase: Trust Center Deflection vs AI Intake",
    summary:
      "Compare NDA-gated Trust Centers against AI questionnaire completion, and what happens when Fortune 500 buyers insist on custom Excel sheets.",
    badge: "Head-to-Head",
  },
  {
    slug: "hypercomply-alternative",
    competitor: "HyperComply",
    title: "HyperComply Alternative: 24h Pure Software vs Managed Queues",
    summary:
      "Compare 1–3 day human concierge turnaround queues against instant paragraph-cited evidence matching and transparent startup pricing.",
    badge: "Turnaround Speed",
  },
  {
    slug: "responsive-alternative",
    competitor: "Responsive (RFPIO)",
    title: "Responsive Alternative: Dedicated Questionnaire AI vs RFP Bloat",
    summary:
      "Why security and sales engineering teams switch from $30k+ legacy sales RFP suites to deterministic SOC 2 page-cited automation.",
    badge: "RFP vs InfoSec",
  },
  {
    slug: "loopio-alternative",
    competitor: "Loopio",
    title: "Loopio Alternative: Raw Policy Citations vs Static Q&A Libraries",
    summary:
      "Eliminate Q&A library rot by indexing SOC 2 Type II audits and internal policies directly with intact Excel formula preservation.",
    badge: "RFP Alternative",
  },
  {
    slug: "securitypal-alternative",
    competitor: "SecurityPal",
    title: "SecurityPal Alternative: Software Automation vs Outsourced Concierge",
    summary:
      "Compare $25k–$50k/yr outsourced human analyst services against 24-hour isolated software automation with verified page citations.",
    badge: "Software vs Service",
  },
  {
    slug: "onetrust-questionnaire-alternative",
    competitor: "OneTrust",
    title: "OneTrust Alternative: Clear Questionnaires Without Enterprise Bloat",
    summary:
      "Answer customer security reviews, including OneTrust portal assessments, in 24 hours without deploying a multi-month GRC suite.",
    badge: "Lightweight GRC Alt",
  },
  {
    slug: "securityscorecard-questionnaire-alternative",
    competitor: "SecurityScorecard",
    title: "SecurityScorecard Alternative: Why Ratings Don't Fill Excel Sheets",
    summary:
      "Outside-in A–F cyber scores help buyers monitor risk; Security Review Ready helps software vendors actually answer internal audit questions.",
    badge: "Inside-Out vs Ratings",
  },
  {
    slug: "panorays-vs-whistic",
    competitor: "Panorays vs Whistic",
    title: "Panorays vs Whistic: External Cyber Scans vs Trust Profiles",
    summary:
      "Head-to-head comparison of outside-in perimeter scoring, vendor profile catalogs, pricing tiers, and automated questionnaire responses.",
    badge: "VRM Head-to-Head",
  },
  {
    slug: "panorays-vs-cybergrx",
    competitor: "Panorays vs CyberGRX",
    title: "Panorays vs CyberGRX: Dynamic Scans vs Predictive Risk Exchange",
    summary:
      "Evaluate continuous domain attack surface scoring against ProcessUnity's crowd-sourced exchange of 15,000+ validated vendor profiles.",
    badge: "TPRM Exchange",
  },
  {
    slug: "panorays-vs-riskiq",
    competitor: "Panorays vs RiskIQ",
    title: "Panorays vs RiskIQ (Defender EASM): TPRM vs Attack Surface",
    summary:
      "Distinguish own-perimeter asset discovery (Microsoft Defender EASM) from supplier cyber scoring and vendor questionnaire workflows.",
    badge: "EASM vs TPRM",
  },
  {
    slug: "whistic-pricing",
    competitor: "Whistic Pricing",
    title: "Whistic Pricing [2027]: Real Annual Costs & Limits",
    summary:
      "Observed public procurement benchmarks for Whistic annual tiers, onboarding fees, assessment volume caps, and lower-cost alternatives.",
    badge: "2027 Pricing Guide",
  },
  {
    slug: "vanta-vs-panorays",
    competitor: "Vanta vs Panorays",
    title: "Vanta vs Panorays [2027]: Internal GRC vs Buyer TPRM",
    summary:
      "Separate Vanta compliance monitoring from Panorays supplier attack surface scoring, plus how teams answer inbound buyer sheets fast.",
    badge: "GRC vs TPRM",
  },
  {
    slug: "responsehub-alternative",
    competitor: "ResponseHub AI",
    title: "ResponseHub Alternative [2027]: Pricing, Vaults & Excel",
    summary:
      "Fair side-by-side comparison of Security Review Ready ($100/mo start) vs ResponseHub AI ($149/mo start, 1 workspace cap) and real tradeoffs.",
    badge: "Startup Alternative",
  },
];

export default function CompareHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />

      <main className="flex-1 pt-28 pb-20 page-transition">
        <div className="max-w-[1040px] mx-auto px-6">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-[#566155]">
            <Link href="/" className="hover:text-[#1A1C19] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">Compare</span>
          </nav>

          {/* Header */}
          <div className="border-b border-[#E7E5DE] pb-10 mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <Scale className="w-3.5 h-3.5" />
              Software Evaluation Hub
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1A1C19] max-w-3xl leading-tight">
              Compare Security Questionnaire Automation Software
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#566155] max-w-2xl leading-relaxed">
              Choosing the right security questionnaire software directly impacts sales velocity and reviewer sanity. Explore our detailed comparisons below to find the best fit for your team stage.
            </p>
          </div>

          {/* Comparisons Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {COMPARISONS.map((comp) => (
              <a
                key={comp.slug}
                href={`/compare/${comp.slug}`}
                className="bg-white rounded-xl border border-[#E7E5DE] hover:border-[#28664A] transition-all duration-150 p-6 flex flex-col justify-between group shadow-sm hover:shadow-md cursor-pointer block focus:outline-none focus:ring-2 focus:ring-[#28664A]/30"
              >
                <div>
                  <div className="mb-3">
                    <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-mono text-xs font-medium">
                      {comp.badge}
                    </span>
                  </div>
                  <h2 className="font-sans text-lg font-semibold text-[#1A1C19] group-hover:text-[#074E34] transition-colors leading-snug mb-3">
                    {comp.title}
                  </h2>
                  <p className="font-sans text-xs text-[#566155] leading-relaxed mb-6">
                    {comp.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E7E5DE]/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#566155]">vs {comp.competitor}</span>
                  <span className="inline-flex items-center gap-1 text-[#28664A] font-medium group-hover:text-[#1B4D36]">
                    View Breakdown
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            ))}
          </section>

          {/* Overview Value Matrix */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-16 shadow-sm">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              What Sets Security Review Ready Apart
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A]" />
                  100% Verified Citations
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Every answer highlights the exact paragraph and page number in your SOC 2 audit or security policy. Zero guessing.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A]" />
                  Human-in-the-Loop Review
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Suggested responses remain local drafts until verified and approved by your team. You maintain full ownership without unvetted automated claims reaching buyers.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A]" />
                  Zero Buyer Friction
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Enterprise buyers are not forced to register on any third-party network. We output answers natively into the buyer original workbook.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-16 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 text-sm">
              <div className="border-b border-[#E7E5DE]/60 pb-4">
                <h3 className="font-semibold text-[#1A1C19] mb-1">
                  What is the difference between vendor network profiles and open response software?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Vendor network platforms (like Whistic) require both buyers and sellers to register on a proprietary platform to exchange profiles. Open response software (like Security Review Ready) works directly with whatever format the buyer sends, including custom Excel files, Word documents, and external web portals.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-1">
                  How does Security Review Ready differ from third-party risk assessment platforms like Panorays?
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Panorays is built for enterprise buyers to assess external attack surface risk and score supplier security posture. Security Review Ready is built for software vendors who need to rapidly answer incoming customer questionnaires with verified audit citations.
                </p>
              </div>
            </div>
          </section>

          {/* Inline CTA Form */}
          <InlineCta
            source="Compare Alternatives Hub"
            heading="Evaluate on your live customer questionnaire"
            description="Have a vendor assessment waiting? Upload your documents and receive completed, source-cited responses in under 24 hours at zero cost."
            buttonText="Start Free Questionnaire Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
