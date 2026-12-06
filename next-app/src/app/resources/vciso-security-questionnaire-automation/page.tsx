import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  HelpCircle,
  Briefcase,
  Lock,
  Layers,
  AlertTriangle,
  TrendingUp,
  Timer,
} from "lucide-react";

export const metadata: Metadata = {
  title: "vCISO Security Questionnaire Automation [2026]",
  description:
    "Scale your vCISO practice without spreadsheet burnout. Manage isolated client evidence vaults and generate SOC 2-cited drafts 10x faster.",
  alternates: {
    canonical: "/resources/vciso-security-questionnaire-automation",
  },
  openGraph: {
    title: "vCISO Security Questionnaire Automation [2026]",
    description:
      "Scale your vCISO practice without spreadsheet burnout. Manage isolated client evidence vaults and generate SOC 2-cited drafts 10x faster.",
    url: "https://securityreviewready.com/resources/vciso-security-questionnaire-automation",
    siteName: "Security Review Ready",
    type: "article",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://securityreviewready.com" },
    { "@type": "ListItem", "position": 2, "name": "Resources & Guides", "item": "https://securityreviewready.com/resources" },
    { "@type": "ListItem", "position": 3, "name": "vCISO Questionnaire Automation", "item": "https://securityreviewready.com/resources/vciso-security-questionnaire-automation" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://securityreviewready.com/resources/vciso-security-questionnaire-automation#article",
  "headline": "vCISO Security Questionnaire Automation [2026]",
  "description":
    "Scale your vCISO practice without spreadsheet burnout. Manage isolated client evidence vaults and generate SOC 2-cited drafts 10x faster.",
  "datePublished": "2026-11-01T00:00:00Z",
  "dateModified": "2026-12-06T00:00:00Z",
  "author": { "@type": "Person", "name": "Security Review Ready Team" },
  "publisher": { "@type": "Organization", "name": "Security Review Ready", "url": "https://securityreviewready.com" },
  "wordCount": 1450,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How does Security Review Ready help vCISOs handle client questionnaires?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "vCISOs upload their client's verified compliance documents (SOC 2 reports, policies, trust centers) once. When prospective enterprise customers send questionnaires (SIG, CAIQ, custom Excel workbooks), Security Review Ready automatically maps questions to the client's evidence, drafts responses, and provides exact page and paragraph citations for rapid 1-click vCISO verification.",
      },
    },
    {
      "@type": "Question",
      "name": "Can I manage multiple clients with isolated evidence bases?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Client evidence is strictly multi-tenant isolated with AES-256 KMS encryption and zero cross-client data contamination. Data is never used to train public or shared AI models.",
      },
    },
    {
      "@type": "Question",
      "name": "Why not just use generic ChatGPT or Claude?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "As a vCISO, you carry professional liability for commitments made in customer security reviews. Generic LLMs hallucinate plausible-sounding security controls that do not actually exist in the client's infrastructure. Security Review Ready guarantees 100% grounded citations: every drafted sentence links directly to an audited document, section, and page number, and explicitly flags gaps when evidence is missing.",
      },
    },
    {
      "@type": "Question",
      "name": "How fast can a fractional CISO onboard a new portfolio client?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Provisioning a dedicated client vault takes under 15 minutes. Upload the client's current SOC 2 Type II report, core security policies, and any prior completed questionnaires, then immediately process incoming Excel or portal assessments with strict tenant isolation.",
      },
    },
  ],
};

const capacityRows = [
  {
    metric: "Active Retainer Portfolio Capacity",
    manual: "3–4 clients per principal vCISO before delivery bottlenecks",
    automated: "10–15 clients per principal vCISO with consistent SLAs",
  },
  {
    metric: "Time per 250-Row SIG / Custom Workbook",
    manual: "10–15 hours of manual cross-referencing and copy-pasting",
    automated: "45–60 minutes for citation verification and 1-click sign-off",
  },
  {
    metric: "New Portfolio Client Vault Setup",
    manual: "4–8 hours building custom Q&A spreadsheets and folder trees",
    automated: "<15 minutes to ingest SOC 2, policies, and prior responses",
  },
  {
    metric: "Cross-Client Data Leakage Risk",
    manual: "High — shared browser autofill, local spreadsheets, or ad-hoc LLM chats",
    automated: "Zero — hard per-client vault isolation and tenant-scoped retrieval",
  },
  {
    metric: "Citation & Audit Trail Verification",
    manual: "Ad-hoc; reviewers re-read 80-page PDFs to confirm control wording",
    automated: "100% paragraph- and page-level source links attached to every draft",
  },
  {
    metric: "Effective Retainer Margin Protection",
    manual: "Eroded by unbilled surge hours during enterprise buyer deal spikes",
    automated: "Preserved — fixed-fee retainers stay focused on strategic advisory",
  },
];

export default function VCISOSecurityQuestionnairePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="flex-1 pt-28 pb-20 page-transition">
        <div className="max-w-[1040px] mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-[#566155]">
            <Link href="/" className="hover:text-[#1A1C19] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/resources" className="hover:text-[#1A1C19] transition-colors">Resources</Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">vCISO Solutions</span>
          </nav>

          <div className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <Briefcase className="w-3.5 h-3.5" />
              vCISO &amp; Fractional Security Practice Playbook · 2026
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-4 leading-tight">
              Security Questionnaire Automation for vCISOs &amp; Fractional CISOs
            </h1>
            <p className="text-[#566155] text-base sm:text-lg max-w-2xl leading-relaxed">
              As a fractional CISO or security consultant, filling out repetitive 300-question vendor assessments 
              for multiple portfolio clients is the fastest route to advisory burnout. 
              Here is how modern vCISOs use grounded AI evidence engines to eliminate 90% of manual review time while improving citation fidelity.
            </p>

            <div className="mt-6 p-4 rounded-lg bg-[#F0F7F4] border border-[#C2DDD0] text-sm text-[#1A1C19]">
              <p className="font-semibold mb-1">The vCISO Advantage</p>
              <p className="text-[#566155] leading-relaxed">
                Instead of billing 15 hours of manual spreadsheet lookup per deal, vCISOs use Security Review Ready 
                to generate 100% cited draft responses in minutes, review them with 1-click approvals, and protect client deal velocity 
                while scaling advisory capacity across 5x more portfolio accounts.
              </p>
            </div>
          </div>

          <ArticleVisual
            src="/images/vciso-isolated-vaults.svg"
            width={1040}
            height={380}
            alt="Architecture diagram showing strictly isolated Client A Fintech, Client B Healthcare, and Client C SaaS vCISO evidence vaults"
            caption="Figure 1: Hard tenant isolation across portfolio companies prevents cross-client data leakage."
          />

          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Why Traditional Questionnaire Workflows Break Multi-Client vCISO Practices
            </h2>
            <p className="text-[#566155] text-sm sm:text-base leading-relaxed mb-6">
              An internal security engineer only has to memorize one cloud environment, one identity provider, and one{" "}
              <Link href="/resources/soc-2-security-questionnaire" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                SOC 2 Type II report
              </Link>
              . A fractional CISO or boutique advisory firm routinely carries five to twelve startups at once—each with different KMS key policies, sub-processor lists, data residency guarantees, and compensating controls. When enterprise buyers drop a 300-row{" "}
              <Link href="/resources/sig-vs-sig-lite" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                SIG Lite or SIG Core workbook
              </Link>{" "}
              or{" "}
              <Link href="/resources/caiq-v4-guide" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                CSA CAIQ v4 assessment
              </Link>{" "}
              into Slack on a Friday afternoon, manual spreadsheet lookup destroys the advisory calendar.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
                <div className="w-8 h-8 rounded bg-[#DAE6D6] flex items-center justify-center text-[#28664A] mb-3">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-[#1A1C19] mb-1">Time Sink vs Strategy</h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Clients hire you for executive risk strategy, board reporting, and audit readiness—not to burn their monthly hours manually copying policy paragraphs into CAIQ v4 and SIG spreadsheets.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
                <div className="w-8 h-8 rounded bg-[#DAE6D6] flex items-center justify-center text-[#28664A] mb-3">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-[#1A1C19] mb-1">Liability of Hallucinations</h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Pasting client questionnaires into generic LLMs risks fabricating security commitments that don&apos;t exist in production, exposing both your client and your advisory firm to contractual liability.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
                <div className="w-8 h-8 rounded bg-[#DAE6D6] flex items-center justify-center text-[#28664A] mb-3">
                  <Layers className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-[#1A1C19] mb-1">Multi-Client Complexity</h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Each portfolio company runs distinct cloud regions, encryption ciphers, and penetration test cadences. Juggling flat folders or single-tenant knowledge bases inevitably causes cross-client mistakes.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <AlertTriangle className="w-3.5 h-3.5" />
              Practitioner Risk #1
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Cross-Client Data Leakage Liability in Shared Questionnaire Tools
            </h2>
            <p className="text-[#566155] text-sm sm:text-base leading-relaxed mb-4">
              The fastest way for a fractional security practice to trigger an NDA breach or lose professional indemnity coverage is answer bleed across client environments. Consider what happens when a consultant relies on a shared browser extension, a single-org Q&amp;A library, or an unisolated LLM workspace across three active accounts: Client A&apos;s fintech SOC 2 control narrative (AWS <code className="text-xs bg-[#EBF3EF] px-1.5 py-0.5 rounded text-[#074E34]">us-east-1</code>, Okta SAML, 30-day CloudTrail retention) accidentally populates a row in Client B&apos;s healthcare BAA review—when Client B actually runs Azure HIPAA workloads with 365-day immutable logging.
            </p>
            <p className="text-[#566155] text-sm sm:text-base leading-relaxed mb-4">
              Even if the buyer never notices the factual mismatch during procurement, you have just attested in writing to controls that do not exist—or worse, leaked a confidential customer name, sub-processor architecture, or incident response SLA from one client into another client&apos;s external workbook. Under standard MSA confidentiality clauses and cyber Errors &amp; Omissions (E&amp;O) policies, cross-client contamination is an existential operational failure.
            </p>
            <div className="p-5 rounded-xl bg-white border border-[#E7E5DE] shadow-sm space-y-3">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-sm text-[#1A1C19] mb-1">Hard Tenant Boundaries at the Vault and Retrieval Layer</h3>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                    In a dedicated{" "}
                    <Link href="/solutions/vciso-questionnaire-workspace" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                      vCISO questionnaire workspace
                    </Link>
                    , each client lives inside an encrypted, logically isolated evidence vault. Retrieval pipelines query only the active client&apos;s approved artifacts—never global embeddings, never another portfolio startup&apos;s policies, and never public training corpora. Read our full{" "}
                    <Link href="/security" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                      security and zero-retention architecture
                    </Link>{" "}
                    for details on AES-256 KMS isolation and audit logging.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              Practitioner Risk #2
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Margin Protection on Fixed-Retainer vCISO Contracts
            </h2>
            <p className="text-[#566155] text-sm sm:text-base leading-relaxed mb-4">
              Most fractional CISO engagements are structured as fixed monthly retainers—typically covering 8 to 20 advisory hours per month for governance, risk management, vendor oversight, and executive coaching. The pricing model works smoothly until a seed or Series B client enters late-stage enterprise procurement with a Fortune 500 prospect. Suddenly, a single deal brings a 350-question Excel security workbook, a follow-up architecture addendum, and a 48-hour sales deadline.
            </p>
            <p className="text-[#566155] text-sm sm:text-base leading-relaxed mb-4">
              Without automation, that single questionnaire consumes 10 to 15 hours of senior practitioner time. Either you absorb the surge and watch your effective hourly rate collapse, or you bill overages that frustrate the client&apos;s CFO while pulling hours away from critical control remediation. Worse still, when two portfolio companies hit quarter-end procurement simultaneously, a principal vCISO hits a hard ceiling of three to four active retainers.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Metric
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Manual Workflow: 3-4 Clients
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Automated Vaults: 10-15 Clients
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {capacityRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.metric}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.manual}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.automated}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[#566155] text-sm sm:text-base leading-relaxed">
              Moving first-pass drafting and evidence mapping to a citation-grounded engine flips the economics of advisory delivery. Instead of spending 12 hours hunting through policy PDFs, you spend 45 minutes inspecting highlighted citations, approving verified controls, and writing crisp remediation notes only where genuine gaps exist. For a step-by-step operational breakdown across multi-client teams, see our{" "}
              <Link href="/resources/vciso-multi-client-security-workflow" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                vCISO multi-client security workflow guide
              </Link>{" "}
              and{" "}
              <Link href="/resources/how-vcisos-handle-vendor-questionnaires" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                how vCISOs handle vendor questionnaires at scale
              </Link>
              .
            </p>
          </section>

          <ArticleVisual
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="vCISO client review queue displaying SOC 2 paragraph citations for 1-click sign-off"
            caption="Figure 2: Fractional CISO approval workflow cutting per-client review time from 12 hours to under 60 minutes."
          />

          <section className="mb-14">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <Timer className="w-3.5 h-3.5" />
              Practitioner Playbook #3
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Same-Day Client Onboarding (&lt;15 Minutes per Portfolio Client Vault)
            </h2>
            <p className="text-[#566155] text-sm sm:text-base leading-relaxed mb-6">
              Legacy enterprise trust platforms demand weeks of taxonomy tagging, manual Q&amp;A pair curation, and expensive per-entity contracts before you can answer a single spreadsheet row. Fractional CISOs rarely have that runway: a newly signed startup often hands you a live customer questionnaire on day one. Your onboarding sequence needs to turn raw audit artifacts into an isolated, queryable vault in under 15 minutes.
            </p>
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="p-5 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
                <div className="text-xs font-mono font-semibold text-[#074E34] mb-2">Minutes 0–4</div>
                <h3 className="font-semibold text-sm text-[#1A1C19] mb-2">1. Provision Isolated Client Vault</h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Create a dedicated workspace scoped exclusively to the portfolio company (e.g., Client B Healthcare). Configure client-specific metadata such as cloud regions, compliance scope, and reviewer sign-off rules.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
                <div className="text-xs font-mono font-semibold text-[#074E34] mb-2">Minutes 4–10</div>
                <h3 className="font-semibold text-sm text-[#1A1C19] mb-2">2. Ingest Core Evidence Artifacts</h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Upload the client&apos;s SOC 2 Type II report, ISO 27001 Statement of Applicability, information security policies, penetration test executive summary, and up to two prior spreadsheets. Everything is indexed with page and paragraph coordinates.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-[#E7E5DE] shadow-sm">
                <div className="text-xs font-mono font-semibold text-[#074E34] mb-2">Minutes 10–15</div>
                <h3 className="font-semibold text-sm text-[#1A1C19] mb-2">3. Run Live Workbook &amp; Verify Gaps</h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Drop in the buyer&apos;s Excel or CSV assessment. Review grounded drafts side-by-side with exact document excerpts, resolve flagged evidence gaps with client engineering, and export without breaking formulas or dropdowns.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-14 bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-6">
              Core Capabilities Built for Fractional Security Leaders
            </h2>
            <div className="space-y-6">
              {[
                {
                  title: "100% Verified Paragraph & Page Citations",
                  desc: "Every suggested answer cites the exact document title (e.g., 'Acme SOC 2 Type II 2025.pdf'), specific section header, and page number. You can verify control accuracy in seconds before one-click approval—and if evidence is missing, the engine flags the gap explicitly instead of guessing.",
                },
                {
                  title: "Multi-Client Evidence Vaults with Strict Isolation",
                  desc: "Maintain discrete evidence vaults for every startup you advise. Policies, audit reports, architecture diagrams, and historical responses remain compartmentalized with zero cross-tenant retrieval or leakage.",
                },
                {
                  title: "Complex Multi-Tab Excel Formula & Dropdown Support",
                  desc: "Enterprise procurement teams routinely send locked or macro-adjacent Excel workbooks with conditional formatting, hidden scoring tabs, and strict dropdown lists (Yes / No / Partial / N/A). Security Review Ready writes directly into target cells while preserving workbook integrity.",
                },
                {
                  title: "Zero Model Training & Agency-Friendly Economics",
                  desc: "Your clients' confidential security architecture and audit reports are strictly never used to train public or shared AI models. Unlike rigid per-seat trust center suites, you can spin up vaults per portfolio client as deals arrive—see our comparisons with legacy tools like Conveyor and Whistic.",
                },
              ].map((feature, i) => (
                <div key={i} className="flex gap-4">
                  <CheckCircle2 className="w-5 h-5 text-[#28664A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-sm text-[#1A1C19] mb-1">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-[#E7E5DE] flex flex-wrap gap-4 text-xs font-medium">
              <Link href="/how-it-works" className="inline-flex items-center gap-1.5 text-[#074E34] hover:text-[#28664A]">
                Explore citation engine architecture <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/compare/conveyor-alternative" className="inline-flex items-center gap-1.5 text-[#074E34] hover:text-[#28664A]">
                Compare vs Conveyor <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/compare/whistic-alternative" className="inline-flex items-center gap-1.5 text-[#074E34] hover:text-[#28664A]">
                Compare vs Whistic <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          <section className="bg-white rounded-xl border border-[#E7E5DE] p-6 sm:p-8 mb-16 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#28664A]" />
              vCISO Frequently Asked Questions
            </h2>
            <div className="space-y-4 text-sm">
              <div className="border-b border-[#E7E5DE]/60 pb-4">
                <h3 className="font-semibold text-[#1A1C19] mb-1">Can I test a live client questionnaire for free?</h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Yes. Submit a client questionnaire and supporting documentation through our{" "}
                  <Link href="/demo" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                    free pilot intake
                  </Link>
                  . We will process it in an isolated vault and return completed, source-cited draft responses in under 24 hours at zero cost.
                </p>
              </div>
              <div className="border-b border-[#E7E5DE]/60 pb-4">
                <h3 className="font-semibold text-[#1A1C19] mb-1">How does this compare to legacy tools like Conveyor or Whistic?</h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Unlike platforms requiring costly annual subscriptions per client or mandatory vendor network registration, Security Review Ready operates seamlessly on any incoming Excel, CSV, or DOCX format with page-level citations and flexible agency-friendly terms.
                </p>
              </div>
              <div className="border-b border-[#E7E5DE]/60 pb-4">
                <h3 className="font-semibold text-[#1A1C19] mb-1">What happens when a client lacks evidence for a specific buyer question?</h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Rather than inventing an affirmative answer, the system flags the row as an evidence gap and surfaces the closest partial policy context. That lets the vCISO recommend a compensating control or roadmap timeline instead of signing off on a hallucinated commitment.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#1A1C19] mb-1">Can junior analysts draft responses while the principal vCISO gives final sign-off?</h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Yes. Advisory firms routinely pair a security analyst to clear missing-evidence follow-ups with a principal vCISO who performs rapid citation-backed approval across the review queue in under an hour.
                </p>
              </div>
            </div>
          </section>

          <InlineCta
            source="vCISO Resource Page"
            heading="Try a free client questionnaire run"
            description="Have a client assessment waiting on your desk? Upload the questionnaire and evidence. We'll return 100% cited responses in under 24 hours."
            buttonText="Start Free vCISO Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
