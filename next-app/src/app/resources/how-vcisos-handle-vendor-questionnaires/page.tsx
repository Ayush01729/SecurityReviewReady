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
  Briefcase,
  HelpCircle,
  AlertTriangle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How vCISOs Handle Vendor Questionnaires [Playbook]",
  description:
    "See how experienced vCISOs triage, cite, and clear 250-question vendor assessments in hours using evidence vaults and gap-mitigation templates.",
  alternates: {
    canonical: "/resources/how-vcisos-handle-vendor-questionnaires",
  },
  openGraph: {
    title: "How vCISOs Handle Vendor Questionnaires [Playbook]",
    description:
      "See how experienced vCISOs triage, cite, and clear 250-question vendor assessments in hours using evidence vaults and gap-mitigation templates.",
    url: "https://securityreviewready.com/resources/how-vcisos-handle-vendor-questionnaires",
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
      "name": "Resources & Guides",
      "item": "https://securityreviewready.com/resources",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "How vCISOs Handle Questionnaires",
      "item": "https://securityreviewready.com/resources/how-vcisos-handle-vendor-questionnaires",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How vCISOs Handle Vendor Questionnaires [Playbook]",
  "description":
    "See how experienced vCISOs triage, cite, and clear 250-question vendor assessments in hours using evidence vaults and gap-mitigation templates.",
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

export default function HowVcisosHandleQuestionnairesPage() {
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
      <Navbar />

      <main className="flex-1 pt-28 pb-20 page-transition">
        <article className="max-w-[880px] mx-auto px-6">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-[#566155]">
            <Link href="/" className="hover:text-[#1A1C19] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/resources" className="hover:text-[#1A1C19] transition-colors">Resources</Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">Practitioner Playbooks</span>
          </nav>

          {/* Header */}
          <header className="border-b border-[#E7E5DE] pb-8 mb-8">
            <div className="flex items-center gap-3 text-xs font-mono text-[#566155] mb-3">
              <span className="px-2.5 py-0.5 rounded bg-[#EBF3EF] text-[#074E34] font-medium">
                Consultant Playbook
              </span>
              <span>Updated December 26, 2026</span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1C19] leading-tight mb-4">
              How vCISOs Handle Enterprise Vendor Security Questionnaires
            </h1>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed mb-4">
              Fractional CISOs handle vendor questionnaires at scale using a 4-step triage playbook: classify deal ACV and framework (CAIQ, SIG, custom Excel), pull client-specific proof from pre-indexed vaults, isolate control gaps with compensating language, and run 1-click executive verification before export.
            </p>
            <p className="text-base sm:text-lg text-[#566155] leading-relaxed">
              Rather than writing 200 answers from scratch on fixed-fee advisory retainers, senior vCISOs reserve their billable focus exclusively for the 10–15% of buyer questions representing genuine client architectural gaps or contractual exceptions.
            </p>
          </header>

          <ArticleVisual
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="Gap detection and SOC 2 evidence verification view used by vCISOs during client questionnaire sign-off"
            caption="Figure 1: Isolating missing client evidence immediately so vCISOs spend time only on real risk gaps."
          />

          {/* Section 1: Triage Economics & Matrix */}
          <section className="mb-12">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <Briefcase className="w-4 h-4" />
              <span>Intake & Margin Protection</span>
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Why Senior vCISOs Triage Before Answering a Single Row
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Most fractional CISO retainers allocate 8 to 20 hours per month for governance, audit readiness, and executive advisory. When a portfolio startup closes in on an enterprise procurement gate and drops a 320-row custom spreadsheet into Slack on a Thursday afternoon, answering every baseline encryption, MFA, and logging question manually burns half a month of retainer capacity on low-use copy-pasting.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Experienced advisory practices prevent retainer blowout by classifying every inbound security review within 15 minutes of receipt. Before drafting responses, the advisor checks three variables: annual contract value (ACV), whether the buyer accepts standard trust artifacts instead of bespoke rows, and how deeply the spreadsheet probes client-specific architecture versus boilerplate compliance.
            </p>

            <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-3">
              vCISO Vendor Questionnaire Triage Matrix
            </h3>
            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Deal ACV &amp; Buyer Tier
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Framework Depth
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Advisor SLA
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Recommended Response Path
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      SMB / Growth (&lt;$25K ACV)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      20–60 question intake form or lightweight Google Form
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Same business day (under 30 min review)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Deflect first with SOC 2 Type II + CAIQ v4 packet; if buyer mandates form completion, auto-populate from client vault and spot-check exceptions only.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      Mid-Market ($25K–$75K ACV)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      SIG Lite, CAIQ, or 100–180 row custom Excel workbook
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      24–48 hours
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Run vault-grounded generation across all tabs, attach cited policy/report excerpts, and escalate only flagged control gaps to the client engineering lead.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      Enterprise ($75K–$250K ACV)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      SIG Core, HECVAT, or 250–400 row multi-tab Excel / portal (OneTrust, Whistic, Vanta)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      48–72 hours
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Draft 85–90% from verified SOC 2, pen test, and architecture docs; vCISO writes custom compensating language for gaps and reviews buyer security addendum terms.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                      Regulated Enterprise ($250K+ FinTech / Healthcare)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      SIG Full, PCI/HIPAA/FFIEC/DORA modules + live technical follow-up call
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      3–5 business days (phased delivery)
                    </td>
                    <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                      Combine grounded workbook draft with architecture diagram, subprocessor data-flow map, DPA review, and a 30-minute vCISO-led buyer assurance call.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Core 4-Step Playbook */}
          <section className="bg-white p-6 sm:p-8 rounded-xl border border-[#E7E5DE] mb-12 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34]">
              <ShieldCheck className="w-4 h-4" />
              <span>Execution Workflow</span>
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
              The 4-Step vCISO Response Playbook
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed">
              Once a questionnaire passes intake triage, high-performing advisory teams execute a repeatable four-stage pipeline so junior analysts or automated ingestion handle deterministic lookups while the fractional CISO retains final sign-off authority.
            </p>

            <div className="space-y-5 text-sm text-[#566155]">
              <div className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-[#074E34]" />
                  <strong className="text-[#1A1C19]">Step 1: Triage, Scope Boundary Check &amp; Sheet Parsing</strong>
                </div>
                <p className="leading-relaxed mb-2">
                  Before populating row 1, verify the exact product environment in scope. Buyers frequently send generic vendor risk spreadsheets that mix corporate IT controls (MDM, endpoint EDR, office Wi-Fi) with production SaaS infrastructure (VPC isolation, KMS encryption, CI/CD approvals). Mark out-of-scope modules, such as physical data center security for AWS/GCP-hosted apps or cardholder data environment (CDE) questions when Stripe handles tokenization, with explicit boundary justifications so auditors do not treat <code className="text-xs font-mono bg-[#EBF3EF] text-[#074E34] px-1.5 py-0.5 rounded">N/A</code> as an unanswered gap.
                </p>
                <p className="leading-relaxed">
                  For multi-tab Excel workbooks (SIG, CAIQ, or custom procurement templates), preserve merged cells, dropdown validations (<code className="text-xs font-mono bg-[#EBF3EF] text-[#074E34] px-1.5 py-0.5 rounded">Yes / No / Partial / N/A</code>), and conditional follow-up columns. Returning a broken spreadsheet forces manual re-entry by the sales team and delays security review sign-off.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#074E34]" />
                  <strong className="text-[#1A1C19]">Step 2: Client-Isolated Evidence Vault Ingestion</strong>
                </div>
                <p className="leading-relaxed mb-2">
                  Maintain a dedicated, freshness-checked evidence vault per client containing their latest SOC 2 Type II report (and bridge letter if older than 90 days), ISO 27001 Statement of Applicability, most recent third-party penetration test executive summary, incident response plan, business continuity/DR test results, and cloud architecture summary.
                </p>
                <p className="leading-relaxed">
                  Never rely on static &ldquo;master Q&amp;A spreadsheets&rdquo; copied from six months ago. Policies, subprocessor lists, and backup RPO/RTO targets change as clients ship new regions or switch vendors; pulling directly from indexed primary artifacts keeps answers synchronized with the exact documents the buyer&apos;s third-party risk team will inspect.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#074E34]" />
                  <strong className="text-[#1A1C19]">Step 3: Source-Cited Drafting &amp; Dropdown Alignment</strong>
                </div>
                <p className="leading-relaxed mb-2">
                  Every affirmative answer should cite the exact control identifier, policy section, or report page where the control is attested, for example: <em>&ldquo;Yes. Production databases are encrypted at rest using AES-256 via AWS KMS (SOC 2 Type II, Control CC6.7, p. 34; Information Security Policy §4.2).&rdquo;</em>
                </p>
                <p className="leading-relaxed">
                  Source citations eliminate 70–80% of back-and-forth auditor clarification emails because the buyer&apos;s security analyst can verify the claim immediately against the NDA-gated trust packet instead of scheduling an extra review call.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-[#074E34]" />
                  <strong className="text-[#1A1C19]">Step 4: Gap Isolation &amp; Executive Sign-Off</strong>
                </div>
                <p className="leading-relaxed">
                  Treat missing evidence as a first-class workflow output rather than a prompt for optimistic guessing. Flag every row lacking explicit vault proof for direct vCISO review, write honest compensating control language or scoped roadmap dates, and perform a 1-click executive check of all low-confidence or &ldquo;No / Partial&rdquo; rows prior to Excel or portal submission.
                </p>
              </div>
            </div>
          </section>

          <ArticleVisual
            src="/images/vciso-isolated-vaults.svg"
            width={1040}
            height={380}
            alt="Isolated client vault design keeping fractional CISO client documentation separated"
            caption="Figure 2: Per-client retrieval isolation across diverse regulated startup engagements."
          />

          {/* Section 3: Multi-Client Isolation */}
          <section className="mb-12">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Preventing Cross-Client Contamination in Multi-Tenant Practices
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              A single fractional CISO often supports 6 to 15 concurrent startups, one Series A healthcare SaaS running on GCP with HIPAA BAAs, another Series B fintech on AWS with PCI-DSS scope, and an early-stage AI developer tool still completing its SOC 2 observation window. Using a shared general-purpose AI chat thread or blended answer bank creates an unacceptable risk: pasting Client A&apos;s FedRAMP roadmap, SIEM vendor, or retention schedule into Client B&apos;s enterprise questionnaire.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Under NDA and advisory engagement letters, cross-client leakage is both a confidentiality breach and a false representation to the buyer. Strict multi-client architecture enforces tenant-isolated document indexing, separate retrieval namespaces per client organization, and zero model training on client compliance artifacts. For a deeper operational blueprint, see our{" "}
              <Link
                href="/resources/vciso-multi-client-security-workflow"
                className="text-[#074E34] font-medium underline underline-offset-4 hover:text-[#28664A]"
              >
                vCISO multi-client security workflow guide
              </Link>{" "}
              and{" "}
              <Link
                href="/resources/vciso-security-questionnaire-automation"
                className="text-[#074E34] font-medium underline underline-offset-4 hover:text-[#28664A]"
              >
                vCISO security questionnaire automation playbook
              </Link>
              .
            </p>
          </section>

          {/* Section 4: Gap-Mitigation Playbook */}
          <section className="mb-12">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#074E34] mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Contract-Safe Responses</span>
            </div>
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-4">
              Gap-Mitigation Playbook: What to Write When Controls Are Missing
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              The fastest way to stall a deal, or create legal exposure under a Master Services Agreement warranty, is answering &ldquo;Yes&rdquo; to an enterprise control your client plans to build next quarter. Experienced vCISOs use precise, auditable compensating language for the three most frequent startup gaps.
            </p>

            <div className="space-y-5">
              <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2">
                  1. Client Lacks Customer-Managed Keys (CMK / BYOK)
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  Enterprise banks and healthcare buyers routinely ask whether tenants can supply or revoke their own KMS encryption keys. If your client uses standard cloud-provider-managed keys, answer <code className="text-xs font-mono bg-[#EBF3EF] text-[#074E34] px-1.5 py-0.5 rounded">No</code> or <code className="text-xs font-mono bg-[#EBF3EF] text-[#074E34] px-1.5 py-0.5 rounded">Partial</code> depending on the buyer&apos;s rubric, and pair it with cryptographic isolation details:
                </p>
                <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE] text-xs sm:text-sm font-mono text-[#1A1C19] leading-relaxed">
                  &ldquo;Customer-managed keys (BYOK) are not currently supported in the standard multi-tenant tier. All tenant data is encrypted at rest using AES-256 via AWS KMS with strict logical tenant isolation enforced at the application and database row-level security layers, automated key rotation every 365 days, and IAM policies restricting key administration to named security engineers with hardware MFA.&rdquo;
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2">
                  2. Client Lacks a Current-Year Third-Party Penetration Test
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  If the prior penetration test is 14 months old or a newly launched product has its first CREST/OSCP-certified engagement scheduled next month, never claim an active report exists. Document continuous vulnerability management plus the contracted test window:
                </p>
                <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE] text-xs sm:text-sm font-mono text-[#1A1C19] leading-relaxed">
                  &ldquo;The most recent third-party gray-box penetration test was completed on [Date] with zero unresolved Critical or High findings (executive summary available under NDA). The current annual retest is under signed SOW with [Firm/Auditor] scheduled for [Month/Quarter]. Between annual engagements, the platform runs automated SAST/SCA on every pull request and weekly authenticated DAST scans across production endpoints.&rdquo;
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#E7E5DE] shadow-sm">
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19] mb-2">
                  3. Client Lacks a SOC 2 Type II Report (Type I or Observation Window Active)
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  Early-stage vendors often hold a SOC 2 Type I report while their 3-to-6-month Type II observation window is underway. Conflating Type I with Type II triggers immediate rejection by experienced procurement reviewers. State the exact attestation milestone and provide continuous monitoring proof:
                </p>
                <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE] text-xs sm:text-sm font-mono text-[#1A1C19] leading-relaxed">
                  &ldquo;A SOC 2 Type I examination covering Security and Availability Trust Services Criteria was completed with zero exceptions on [Date] (report available under NDA). The 6-month SOC 2 Type II observation window began on [Start Date] with [CPA Firm], with final report issuance targeted for [Target Month]. Automated control evidence is continuously monitored daily via [Compliance Platform].&rdquo;
                </div>
              </div>
            </div>

            <div className="mt-6 p-5 rounded-xl bg-[#EBF3EF]/50 border border-[#C2DDD0]">
              <h3 className="font-sans text-base font-semibold text-[#074E34] mb-2">
                Pre-Export Contractual Sanity Check
              </h3>
              <ul className="space-y-2 text-sm text-[#1A1C19]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#074E34] shrink-0 mt-0.5" />
                  <span>Confirm breach notification SLAs written in the spreadsheet (e.g. 24 vs. 72 hours) match the client&apos;s standard Data Processing Addendum.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#074E34] shrink-0 mt-0.5" />
                  <span>Verify subprocessor disclosures match the public subprocessor register rather than an outdated internal architecture slide.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#074E34] shrink-0 mt-0.5" />
                  <span>Ensure any forward-looking remediation date has written engineering leadership approval before sending it back to enterprise procurement.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Related Solutions & Resources */}
          <section className="mb-12">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4">
              Explore vCISO Playbooks &amp; Workspace Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/solutions/vciso-questionnaire-workspace"
                className="p-5 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm block group"
              >
                <h3 className="font-semibold text-sm text-[#1A1C19] group-hover:text-[#28664A] transition-colors mb-1.5 flex items-center justify-between">
                  <span>vCISO Questionnaire Workspace</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Isolated per-client evidence vaults, strict citation tracing, and native multi-tab Excel exports built for advisory firms.
                </p>
              </Link>

              <Link
                href="/resources/vciso-security-questionnaire-automation"
                className="p-5 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm block group"
              >
                <h3 className="font-semibold text-sm text-[#1A1C19] group-hover:text-[#28664A] transition-colors mb-1.5 flex items-center justify-between">
                  <span>vCISO Questionnaire Automation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  How fractional security teams cut 15-hour spreadsheet turnarounds down to 45 minutes without sacrificing audit accuracy.
                </p>
              </Link>

              <Link
                href="/resources/vciso-multi-client-security-workflow"
                className="p-5 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm block group"
              >
                <h3 className="font-semibold text-sm text-[#1A1C19] group-hover:text-[#28664A] transition-colors mb-1.5 flex items-center justify-between">
                  <span>Multi-Client Security Workflow</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </h3>
                <p className="text-xs text-[#566155] leading-relaxed">
                  Architecture patterns for keeping client SOC 2 reports, pen tests, and review answers strictly segregated across retainers.
                </p>
              </Link>
            </div>
          </section>

          {/* Inline CTA */}
          <InlineCta
            source="How vCISOs Handle Questionnaires"
            badge="Free 24-Hour Evaluation"
            heading="Try a Free Questionnaire Run for Your Advisory Practice"
            description="Submit a live client assessment. We deliver source-cited responses in under 24 hours at zero cost."
            buttonText="Start Free vCISO Pilot"
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
