import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import { ShieldCheck, CheckCircle2, FileText, Lock, ArrowRight, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "About Security Review Ready | Grounded Review AI",
  description:
    "Security Review Ready is security questionnaire automation software that drafts page-cited answers for CAIQ, SIG, DDQ, and Excel from your SOC 2.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Security Review Ready | Grounded Review AI",
    description:
      "Security Review Ready is security questionnaire automation software that drafts page-cited answers for CAIQ, SIG, DDQ, and Excel from your SOC 2.",
    url: "https://securityreviewready.com/about",
    siteName: "Security Review Ready",
    type: "website",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://securityreviewready.com/" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://securityreviewready.com/about" },
  ],
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Security Review Ready",
  url: "https://securityreviewready.com/about",
  description:
    "Security Review Ready is security questionnaire automation software that drafts page-cited answers for CAIQ, SIG, DDQ, and custom Excel sheets from your SOC 2 reports and policies for B2B SaaS teams and fractional CISOs.",
  mainEntity: {
    "@type": "Organization",
    "@id": "https://securityreviewready.com/#organization",
    name: "Security Review Ready",
    url: "https://securityreviewready.com/",
    email: "team@securityreviewready.com",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <Navbar />

      <main className="flex-1 pt-28 pb-20 page-transition">
        <article className="max-w-[880px] mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-[#566155]">
            <Link href="/" className="hover:text-[#1A1C19] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">About</span>
          </nav>

          <header className="border-b border-[#E7E5DE] pb-8 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] text-[#074E34] text-xs font-mono font-medium mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              About Security Review Ready
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-4">
              Security Review Ready: Product Scope, Principles &amp; Architecture
            </h1>
            <p className="text-base sm:text-lg text-[#1A1C19] font-medium leading-relaxed mb-4">
              Security Review Ready is security questionnaire automation software that drafts page-cited answers for CAIQ, SIG, DDQ, and custom Excel sheets from your SOC 2 reports and policies for B2B SaaS teams and fractional CISOs.
            </p>
            <p className="text-base text-[#566155] leading-relaxed">
              We build specifically for engineering, sales engineering, security leads, and vCISOs answering inbound enterprise buyer assessments with mandatory human sign-off, not continuous infrastructure audit GRC platforms (such as Vanta or Drata) or outside-in perimeter risk scanners (such as Panorays or SecurityScorecard).
            </p>
          </header>

          <ArticleVisual
            src="/images/srr-parallel-pipeline.png"
            width={2384}
            height={1458}
            alt="Security Review Ready parallel evidence ingestion and questionnaire response workspace"
            caption="Figure 1: Document-first retrieval indexing SOC 2 Type II PDFs, policies, and cloud specs into verified buyer responses."
          />

          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Why We Built a Citation-First Response Engine
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              B2B software sales repeatedly stall at the final procurement gate because enterprise buyers send 150-to-400-question Excel spreadsheets (SIG, CAIQ v4, custom DDQs) even after receiving a signed SOC 2 Type II report. Traditional RFP repositories require 30+ hours of manual Q&amp;A tagging that decays within 90 days, while generic LLM chatbots invent compliance claims without linking back to audited evidence.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed">
              Security Review Ready takes a deterministic engineering approach: your raw SOC 2 PDF, ISO 27001 artifacts, InfoSec policies, and architecture notes stay the authoritative source of truth. Every drafted cell attaches a verifiable document name, section header, and page number, and missing evidence triggers an explicit gap warning rather than a guess.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Who Uses Security Review Ready (and Who Should Pick Something Else)
            </h2>
            <div className="overflow-x-auto my-6 border border-[#E7E5DE] rounded-xl bg-white shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Team / Need
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Best Fit?
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Honest Recommendation
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      B2B SaaS Startups &amp; Mid-Market SEs
                    </td>
                    <td className="p-3.5 text-sm font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top">
                      Ideal Fit
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      Clear custom buyer Excel sheets, CAIQ v4, SIG Lite, and portal assessments with exact SOC 2 page citations, starting at $100/month for small teams and customizable based on team size.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Fractional CISOs &amp; vCISO Consultancies
                    </td>
                    <td className="p-3.5 text-sm font-semibold text-[#074E34] border-b border-[#E7E5DE]/60 align-top">
                      Ideal Fit
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      Operate 5–15+ strictly isolated client vaults under one practice workspace without cross-client data leaks.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Teams Needing First-Time SOC 2 Audit Prep
                    </td>
                    <td className="p-3.5 text-sm font-medium text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      Different Tool First
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      Use continuous GRC compliance software (Vanta or Drata) to pass your audit first, then ingest that SOC 2 PDF here.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Enterprise Buyers Scoring Suppliers Externally
                    </td>
                    <td className="p-3.5 text-sm font-medium text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      Different Category
                    </td>
                    <td className="p-3.5 text-sm text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                      Buyer-side TPRM scanners like Panorays or SecurityScorecard grade supplier DNS/IP hygiene rather than answering inbound questionnaires.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Core Engineering &amp; Security Commitments
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 bg-white rounded-xl border border-[#E7E5DE]">
                <h3 className="text-base font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#074E34]" />
                  1. Verifiable Paragraph Citations
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Every answer links directly to the exact policy file, control header, and PDF page number, eliminating ungrounded LLM prose.
                </p>
              </div>
              <div className="p-5 bg-white rounded-xl border border-[#E7E5DE]">
                <h3 className="text-base font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#074E34]" />
                  2. Multi-Tab Excel Formula Safety
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Complex VLOOKUP scoring sheets, nested IF formulas, and locked buyer dropdown lists remain untouched when exporting answers.
                </p>
              </div>
              <div className="p-5 bg-white rounded-xl border border-[#E7E5DE]">
                <h3 className="text-base font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#074E34]" />
                  3. AES-256 &amp; Zero Model Training
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Customer SOC 2 reports and security artifacts are encrypted at rest with AES-256, isolated per tenant, and never used to train foundation models.
                </p>
              </div>
              <div className="p-5 bg-white rounded-xl border border-[#E7E5DE]">
                <h3 className="text-base font-semibold text-[#1A1C19] mb-1.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#074E34]" />
                  4. 100% Human Sign-Off Gate
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Nothing is ever auto-emailed or auto-submitted to a customer portal without explicit approval from your internal team.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4">
              Explore Technical Architecture &amp; Guides
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/how-it-works" className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group">
                <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A]">How the Grounded Engine Works</p>
                <p className="text-xs text-[#566155] mt-1">Parallel evidence indexing, citation inspection, and Excel export</p>
              </Link>
              <Link href="/security" className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group">
                <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A]">Security &amp; Data Governance</p>
                <p className="text-xs text-[#566155] mt-1">Encryption standards, tenant isolation, and zero-training guarantees</p>
              </Link>
              <Link href="/compare" className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group">
                <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A]">Compare Alternative Software</p>
                <p className="text-xs text-[#566155] mt-1">Honest tradeoffs vs Conveyor, Whistic, SafeBase, Vanta, and Loopio</p>
              </Link>
              <Link href="/resources" className="p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group">
                <p className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A]">Security Questionnaire Guides</p>
                <p className="text-xs text-[#566155] mt-1">CAIQ v4, SIG Lite, SOC 2 mapping, and free spreadsheet templates</p>
              </Link>
            </div>
          </section>

          <InlineCta
            source="About Page"
            badge="Free 24-Hour Evaluation"
            heading="Test Citation Accuracy on Your Own Workbook"
            description="Send one live buyer Excel, CAIQ, or SIG questionnaire and your SOC 2 PDF. Verify every page citation free before paying anything."
            buttonText="Start Free 24h Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
