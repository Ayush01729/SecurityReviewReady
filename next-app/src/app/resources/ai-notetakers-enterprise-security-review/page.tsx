import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  Mic,
  ShieldCheck,
  CheckCircle2,
  Lock,
  FileText,
  Clock,
  ArrowRight,
  Database,
  HelpCircle,
  AlertTriangle,
  FileSpreadsheet,
  Building,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AI Notetaker Security Reviews: Pass Guide [2026]",
  description:
    "Learn how AI notetakers handle enterprise security review questionnaires. Get model answers for zero training, audio encryption, consent, and SOC 2.",
  alternates: {
    canonical: "/resources/ai-notetakers-enterprise-security-review",
  },
  openGraph: {
    title: "AI Notetaker Security Reviews: Pass Guide [2026]",
    description:
      "Learn how AI notetakers handle enterprise security review questionnaires. Get model answers for zero training, audio encryption, consent, and SOC 2.",
    url: "https://securityreviewready.com/resources/ai-notetakers-enterprise-security-review",
    siteName: "Security Review Ready",
    type: "article",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://securityreviewready.com" },
    { "@type": "ListItem", position: 2, name: "Resources", item: "https://securityreviewready.com/resources" },
    { "@type": "ListItem", position: 3, name: "AI Notetaker Security Reviews", item: "https://securityreviewready.com/resources/ai-notetakers-enterprise-security-review" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://securityreviewready.com/resources/ai-notetakers-enterprise-security-review#article",
  headline: "AI Notetaker Security Reviews: Pass Guide [2026]",
  description:
    "Learn how AI notetakers handle enterprise security review questionnaires. Get model answers for zero training, audio encryption, consent, and SOC 2.",
  datePublished: "2026-11-27T00:00:00Z",
  dateModified: "2026-12-06T00:00:00Z",
  author: { "@type": "Person", name: "Security Review Ready Team" },
  publisher: { "@type": "Organization", name: "Security Review Ready", url: "https://securityreviewready.com" },
  wordCount: 2150,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why do enterprise security teams heavily scrutinize AI notetakers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AI meeting assistants capture raw conversational audio, confidential financial projections, M&A negotiations, intellectual property, and employee PII. As a result, enterprise CISOs mandate rigorous vendor reviews to confirm zero-data-retention LLM APIs, SOC 2 Type II Confidentiality coverage, encryption in transit and at rest, and strict contractual guarantees that customer audio never trains foundation models.",
      },
    },
    {
      "@type": "Question",
      name: "What are the most common questions on an AI notetaker security questionnaire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Top questions include: (1) Are audio streams or transcripts excluded from public or internal model training, and do LLM subprocessors enforce Zero Data Retention (ZDR)? (2) Can audio be transcribed in RAM and discarded without disk persistence? (3) What encryption standards protect streams and storage (TLS 1.3, AES-256 with KMS isolation)? (4) How are two-party consent laws and calendar OAuth scopes enforced? and (5) Is the vendor SOC 2 Type II and GDPR/HIPAA compliant?",
      },
    },
    {
      "@type": "Question",
      name: "How do AI notetakers comply with two-party consent wiretapping laws?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Compliant AI notetakers enforce host-only auto-join so bots never enter unauthenticated calls, play an audible recording chime or spoken announcement upon entry, display a persistent visual consent banner in the meeting chat, and allow any participant or host to pause recording or eject the bot with automatic deletion of the partial stream.",
      },
    },
    {
      "@type": "Question",
      name: "Do AI notetakers leak calendar metadata for meetings they do not record?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Poorly scoped calendar OAuth integrations can inadvertently persist confidential meeting titles, agendas, and attendee email addresses even when recording is disabled. Enterprise reviewers expect narrow OAuth scopes (such as calendar.events.readonly), ephemeral webhook processing, and immediate discard of non-recorded event titles and attendee lists.",
      },
    },
    {
      "@type": "Question",
      name: "How can AI notetaker startups answer 200+ question security questionnaires faster?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Using automated responder workspaces like Security Review Ready. By indexing your SOC 2 Type II report, ZDR API addenda, subprocessor register, and audio governance policies, the engine populates buyer Excel workbooks with verified citations, cutting security review turnaround from 3 weeks to under 24 hours.",
      },
    },
  ],
};

const auditPillars = [
  {
    title: "1. Zero Model Training & Zero Data Retention (ZDR) APIs",
    icon: <Lock className="w-5 h-5 text-[#28664A]" />,
    summary:
      "Claiming you do not train an internal model is no longer enough. Enterprise AppSec teams inspect every upstream speech-to-text (ASR) and LLM inference call for default 30-day abuse-monitoring logs.",
    details: [
      "Execute formal Zero Data Retention (ZDR) addenda with OpenAI, Anthropic, Google Vertex AI, Deepgram, or AssemblyAI so prompts and audio chunks are never cached on disk by third-party processors.",
      "Document contractual training opt-outs explicitly inside your Data Processing Addendum (DPA) and Terms of Service rather than relying on marketing privacy pages.",
      "Separate tenant fine-tuning or custom vocabulary indexing from global model weights using per-tenant isolated vector namespaces.",
    ],
    evidence: "Executed LLM/ASR ZDR Addenda, DPA §6 (AI & Model Training), SOC 2 Confidentiality CC6.1",
  },
  {
    title: "2. Audio/Transcript Encryption, KMS Isolation & Auto-Purge",
    icon: <Database className="w-5 h-5 text-[#28664A]" />,
    summary:
      "Raw audio files carry disproportionate breach liability compared to structured SaaS records. CISOs expect strict cryptographic boundaries and deterministic expiration timers.",
    details: [
      "Enforce TLS 1.3 with AEAD/AES-GCM cipher suites across WebRTC, RTMP, and WebSocket media ingestion streams from Zoom, Microsoft Teams, and Google Meet.",
      "Encrypt stored media, transcripts, and embeddings at rest using AES-256 backed by AWS KMS envelope encryption, with customer-managed keys (BYOK) available on enterprise tiers.",
      "Support programmatic retention policies: immediate audio purge after transcription, 7/30/90-day transcript TTLs, and synchronous hard-delete propagation across primary databases, S3 buckets, and vector stores.",
    ],
    evidence: "Encryption Architecture Spec, Data Retention & Destruction Policy §2.1, SOC 2 CC6.6 & CC6.7",
  },
  {
    title: "3. Participant Consent & In-Meeting Recording Controls",
    icon: <ShieldCheck className="w-5 h-5 text-[#28664A]" />,
    summary:
      "Autonomous meeting bots create immediate legal exposure if they silently capture external prospects or unionized employees without affirmative notice.",
    details: [
      "Gate auto-join behind verified internal host rules so bots never enter external or personal rooms unaccompanied.",
      "Trigger multi-modal disclosure on entry: platform recording indicator, audible chime or spoken announcement, and an automated meeting-chat banner with an opt-out link.",
      "Run automated PII and PCI redaction (credit cards, SSNs, API tokens) prior to transcript indexing so sensitive secrets never persist in searchable summaries.",
    ],
    evidence: "Recording Consent & Bot Behavior Spec, DLP/PII Redaction Pipeline Docs",
  },
  {
    title: "4. Calendar OAuth Least Privilege & Scope Hygiene",
    icon: <Clock className="w-5 h-5 text-[#28664A]" />,
    summary:
      "Before a bot joins its first call, InfoSec teams audit the Google Workspace and Microsoft 365 OAuth permissions your app requests during onboarding.",
    details: [
      "Request strictly minimal scopes (for example, Google calendar.events.readonly or Microsoft Calendars.Read) and never request broad Gmail, Drive, or Teams Chat read/write scopes.",
      "Respect private event flags automatically and allow domain-level exclusion lists for HR, Legal, and Board calendars.",
      "Evaluate join-rule filters ephemerally in memory so titles, descriptions, and attendee lists of unrecorded meetings are never written to your database.",
    ],
    evidence: "OAuth Scope Justification Matrix, Google CASA Tier 2/3 Assessment, Privacy Policy §3",
  },
  {
    title: "5. Subprocessor Governance & Regional Data Residency",
    icon: <Building className="w-5 h-5 text-[#28664A]" />,
    summary:
      "An AI notetaker rarely processes media in a single cloud region; bot workers, ASR models, and summarization LLMs often span multiple vendors.",
    details: [
      "Publish a granular subprocessor register distinguishing bot infrastructure providers (such as Recall.ai or self-hosted headless Chromium clusters), ASR engines, LLM inference hosts, and cloud storage.",
      "Guarantee regional pinning (US-only or EU-only processing) end-to-end—ensuring an EU-pinned customer transcript is not routed to a US-East LLM endpoint.",
      "Provide 30-day advance webhook or email notice before adding new AI subprocessors, plus formal GDPR Standard Contractual Clauses (SCCs) and HIPAA Business Associate Agreements (BAAs).",
    ],
    evidence: "Subprocessor Register, EU/US Data Flow Diagram, Executed HIPAA BAA & GDPR SCCs",
  },
];

const questionnaireRows = [
  {
    question: "1. Does your platform use customer audio, video, or meeting transcripts to train or fine-tune foundation AI models?",
    evidence: "DPA §6 (AI Processing), LLM Provider ZDR Addenda, SOC 2 Confidentiality Section 3.2",
    answer:
      "No. Customer audio streams, transcripts, and AI summaries are contractually excluded from training or fine-tuning public or internal foundation models. All inference runs over Enterprise Zero Data Retention (ZDR) API endpoints.",
  },
  {
    question: "2. Do third-party LLM or speech-to-text subprocessors retain prompts or audio logs for abuse monitoring?",
    evidence: "Executed OpenAI / Anthropic / Deepgram ZDR Confirmations, Subprocessor List",
    answer:
      "No. We maintain active Zero Data Retention addenda with every ASR and LLM inference provider, disabling default 30-day trust-and-safety prompt logging so media is discarded immediately after response generation.",
  },
  {
    question: "3. Can our organization disable persistent audio/video storage and run in transcript-only mode?",
    evidence: "Admin Console Retention Spec, Ephemeral Audio Processing Architecture Diagram",
    answer:
      "Yes. Enterprise workspaces can enable RAM-only transcribe-and-discard mode. Audio chunks are streamed over TLS 1.3 into volatile worker memory for transcription and purged immediately without ever touching object storage.",
  },
  {
    question: "4. How are meeting streams and stored transcripts encrypted in transit and at rest?",
    evidence: "Infrastructure Security Policy §4.1, SOC 2 Section IV Controls CC6.6 & CC6.7",
    answer:
      "All media ingestion and API traffic enforce TLS 1.3 with AES-GCM cipher suites. Stored audio, transcripts, and vector embeddings are encrypted at rest with AES-256 via tenant-isolated AWS KMS keys, with optional BYOK.",
  },
  {
    question: "5. What automated data retention and hard-deletion controls are available to workspace admins?",
    evidence: "Data Retention & Destruction Policy §2.1, Deletion Propagation Runbook",
    answer:
      "Admins configure automated TTL expiration (7, 30, 90, or 365 days, or immediate audio purge). Deleting a meeting triggers synchronous cascading hard-deletes across PostgreSQL, S3 media buckets, search indices, and backups within 30 days.",
  },
  {
    question: "6. How does your meeting bot satisfy two-party consent wiretapping laws (e.g., California CIPA) and EU Works Councils?",
    evidence: "Consent & Notification Spec, Host-Only Auto-Join Policy",
    answer:
      "Bots only join calls hosted by an authenticated internal employee, emit an audible entry chime plus a persistent chat consent banner with a one-click opt-out link, and support instant host pause or bot ejection with partial-file purge.",
  },
  {
    question: "7. Which OAuth scopes do you request for Google/Microsoft calendars, and do you store unrecorded meeting metadata?",
    evidence: "OAuth Scope Matrix, Google CASA Assessment Report",
    answer:
      "We request read-only calendar event scopes (calendar.events.readonly / Calendars.Read) solely to check join rules. Events excluded by host rules or marked private are evaluated in memory and discarded without persisting titles or attendees.",
  },
  {
    question: "8. Do you automatically detect and redact spoken PII, PCI card data, or credentials from transcripts?",
    evidence: "DLP & PII Redaction Engine Spec, Regex/NER Pattern Library",
    answer:
      "Yes. Before transcripts are persisted or indexed, our inline DLP pipeline masks payment card numbers (PAN/CVV), SSNs, bank routing numbers, and API keys using deterministic regex and NER classifiers.",
  },
  {
    question: "9. Do you hold an active SOC 2 Type II report covering Confidentiality and conduct annual penetration tests?",
    evidence: "SOC 2 Type II Bridge Letter & Report (Security + Confidentiality), Latest CREST/OSCP Pen Test Summary",
    answer:
      "Yes. We maintain an unqualified SOC 2 Type II attestation covering Security and Confidentiality Trust Services Criteria, alongside annual third-party grey-box web, API, and media-worker penetration tests with critical findings remediated within 7 days.",
  },
  {
    question: "10. Can you execute a HIPAA BAA and guarantee strict US or EU regional data residency across all subprocessors?",
    evidence: "HIPAA BAA Template, GDPR DPA + SCCs, Regional Pinning Architecture Spec",
    answer:
      "Yes. Enterprise plans include a signed HIPAA BAA and GDPR SCCs. All bot media workers, ASR engines, LLM endpoints, and storage buckets pin strictly to your chosen US or EU region with 30-day advance notice for subprocessor updates.",
  },
];

export default function AiNotetakerSecurityReviewPage() {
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
            <Link href="/resources" className="hover:text-[#1A1C19] transition-colors">Resources</Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">AI Notetakers Security Review</span>
          </nav>

          {/* Header */}
          <div className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <Mic className="w-3.5 h-3.5" />
              Specialized Vertical Guide &middot; Updated December 2026
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-5 leading-tight">
              How Do AI Notetakers Handle Enterprise Security Review Questionnaires?
            </h1>
            <p className="text-[#1A1C19] text-base sm:text-lg max-w-3xl leading-relaxed mb-4">
              AI notetakers handle enterprise security review questionnaires by proving three non-negotiable controls: contractual Zero Model Training guarantees (barring public LLMs from learning on audio or transcripts), SOC 2 Type II attestation covering Confidentiality, and granular participant consent + automated audio purging rules.
            </p>
            <p className="text-[#566155] text-base sm:text-lg max-w-3xl leading-relaxed">
              Because meeting assistants capture unfiltered customer conversations, M&amp;A discussions, and PII, enterprise CISOs scrutinize them harder than standard SaaS tools. Below are the exact 5 audit pillars, verbatim sample questionnaire answers, and how AI startups automate 200-row buyer workbooks in under 24 hours.
            </p>
          </div>

          {/* Figure 1: Zero-Retention Lifecycle */}
          <div className="mb-14">
            <ArticleVisual
              src="/images/ai-notetaker-zero-retention-flow.svg"
              width={1040}
              height={310}
              alt="Data lifecycle diagram showing TLS 1.3 audio ingest, PII redaction, zero-retention LLM inference, and auto-purge"
              caption="Figure 1: Zero-retention inference lifecycle demanded by enterprise CISOs during AI notetaker security reviews."
            />
          </div>

          {/* Direct Q&A Summary */}
          <section className="mb-14 bg-[#EBF3EF] border border-[#C2DDD0] rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#1A1C19] mb-3">
              How do AI notetakers handle enterprise security review questionnaires?
            </h2>
            <p className="text-sm sm:text-base text-[#1A1C19] leading-relaxed">
              AI notetakers pass enterprise security review questionnaires by submitting Zero Data Retention (ZDR) API addenda proving customer audio never trains foundation models, paired with SOC 2 Type II Confidentiality controls and automated recording consent disclosures. To avoid 3-week manual policy chasing across Whisper, Anthropic, or OpenAI sub-processor clauses, teams index their DPA, Privacy Policy, and SOC 2 PDF once to generate exact page-cited buyer answers in under 24 hours.
            </p>
          </section>

          {/* The 5 Enterprise Audit Pillars */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              The 5 CISO Audit Pillars for AI Notetakers
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Standard SaaS questionnaires ask about SSO, MFA, and AWS backups. AI meeting intelligence tools trigger an additional{" "}
              <Link href="/resources/ai-governance-security-questionnaire-guide" className="text-[#28664A] font-semibold underline">
                AI governance security questionnaire
              </Link>{" "}
              tab alongside your{" "}
              <Link href="/resources/soc-2-security-questionnaire" className="text-[#28664A] font-semibold underline">
                SOC 2 security questionnaire
              </Link>{" "}
              evidence pack. Enterprise InfoSec teams score AI notetakers across five architectural pillars before approving pilot access.
            </p>

            <div className="space-y-5">
              {auditPillars.map((pillar, idx) => (
                <div key={idx} className="bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2.5 mb-2">
                    {pillar.icon}
                    <h3 className="font-sans font-semibold text-[#1A1C19] text-base sm:text-lg">{pillar.title}</h3>
                  </div>
                  <p className="text-sm text-[#566155] leading-relaxed mb-3">{pillar.summary}</p>
                  <ul className="space-y-2 mb-4">
                    {pillar.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2 text-sm text-[#1A1C19] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-1" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="px-3.5 py-2 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE] text-xs font-mono text-[#566155]">
                    <strong className="text-[#074E34]">Verifier Artifacts:</strong> {pillar.evidence}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3 High-Scrutiny Deal Blockers */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Three Edge Cases That Stall Enterprise AI Notetaker Deals
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Even teams with a clean SOC 2 Type II report lose late-stage procurement cycles when legal, privacy, or deal-desk reviewers probe three meeting-specific failure modes.
            </p>

            <div className="space-y-5">
              <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2.5 mb-2">
                  <AlertTriangle className="w-5 h-5 text-[#28664A]" />
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-[#1A1C19]">
                    1. Private Equity, Venture &amp; M&amp;A Call Scrutiny (Zero-Audio RAM-Only Mode)
                  </h3>
                </div>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  Private equity funds, investment banks, and corporate M&amp;A teams discuss material non-public information (MNPI), acquisition valuations, and executive restructurings on Zoom and Teams. Their CISOs routinely veto any vendor that writes raw WAV, MP3, or MP4 recordings to S3 or GCS—even encrypted with AES-256—because subpoenaed or breached audio files create catastrophic regulatory and reputational exposure.
                </p>
                <p className="text-sm text-[#1A1C19] leading-relaxed">
                  <strong>How to pass:</strong> Offer a documented <strong>transcribe-and-discard RAM-only zero-audio storage mode</strong>. Incoming WebRTC or media-bot PCM chunks remain strictly in volatile worker memory, stream over TLS 1.3 to ASR and LLM endpoints covered by executed <strong>Whisper, Deepgram, or Anthropic ZDR DPAs</strong>, and zero out memory buffers the millisecond the structured summary is returned.
                </p>
              </div>

              <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2.5 mb-2">
                  <Mic className="w-5 h-5 text-[#28664A]" />
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-[#1A1C19]">
                    2. Two-Party Consent Wiretapping Laws (California CIPA &amp; EU Works Councils)
                  </h3>
                </div>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  All-party consent statutes such as the California Invasion of Privacy Act (CIPA), Illinois eavesdropping laws, and European Works Council co-determination rules carry statutory damages per unconsented call. Enterprise legal counsel rejects bots that silently join calls early, disguise themselves as human attendees, or keep recording when an external guest declines.
                </p>
                <p className="text-sm text-[#1A1C19] leading-relaxed">
                  <strong>How to pass:</strong> Enforce <strong>host-only auto-join</strong> so bots never connect before an authenticated internal organizer admits them. On entry, trigger a mandatory <strong>audible chime (or spoken prompt) plus a persistent visual meeting-chat banner</strong> linking to a one-click guest opt-out control that immediately stops capture and purges partial buffers.
                </p>
              </div>

              <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2.5 mb-2">
                  <FileText className="w-5 h-5 text-[#28664A]" />
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-[#1A1C19]">
                    3. Calendar Metadata Leakage via Over-Scoped OAuth Tokens
                  </h3>
                </div>
                <p className="text-sm text-[#566155] leading-relaxed mb-3">
                  Most AI notetakers sync Google Calendar or Microsoft Graph to discover upcoming meetings. Security architects immediately ask what happens to the 80% of calendar events a bot does <em>not</em> record—such as confidential HR terminations, board strategy sessions, or legal counsel syncs whose titles, descriptions, and external attendee emails contain sensitive intelligence.
                </p>
                <p className="text-sm text-[#1A1C19] leading-relaxed">
                  <strong>How to pass:</strong> Bind OAuth to narrow read-only event scopes (<code className="text-xs font-mono bg-[#FAF9F6] px-1.5 py-0.5 rounded border border-[#E7E5DE]">calendar.events.readonly</code>), filter out events flagged <code className="text-xs font-mono bg-[#FAF9F6] px-1.5 py-0.5 rounded border border-[#E7E5DE]">private</code>, and evaluate join-rule matching ephemerally so unrecorded meeting titles, body text, and guest emails are never written to persistent tables.
                </p>
              </div>
            </div>
          </section>

          {/* 10-Row Questionnaire Matrix Table */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-[#28664A]" />
              10-Row AI Notetaker Security Questionnaire Answer Matrix
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Enterprise procurement teams typically merge CSA CAIQ, SIG Lite, and custom AI governance tabs into a 150-to-300 row workbook. Use the verified mappings below—paired with your internal{" "}
              <Link href="/security" className="text-[#28664A] font-semibold underline">
                security architecture documentation
              </Link>
              —to eliminate vague answers that trigger follow-up audit calls.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse min-w-[760px]">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[28%]">
                      AI-Notetaker Buyer Question
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[24%]">
                      Required Evidence Docs
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[48%]">
                      Audit-Proof Sample Answer
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {questionnaireRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FAF9F6]/60 transition-colors">
                      <td className="p-3.5 text-sm font-medium text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.question}
                      </td>
                      <td className="p-3.5 text-sm font-mono text-xs text-[#566155] border-b border-[#E7E5DE]/60 align-top">
                        {row.evidence}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                        {row.answer}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Figure 2: Evidence Inspector */}
          <div className="mb-14">
            <ArticleVisual
              src="/images/srr-evidence-inspector.png"
              width={2384}
              height={1090}
              alt="AI governance questionnaire row populated with verified Terms section and SOC 2 Confidentiality citations"
              caption="Figure 2: Citing API zero-retention addenda and SOC 2 Confidentiality clauses automatically during a buyer audit."
            />
          </div>

          {/* Automation Playbook */}
          <section className="mb-14 bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#1A1C19] mb-3">
              Automate Your Next 200-Row Enterprise Review in Under 24 Hours
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Every time an enterprise buyer sends a custom Excel security workbook, solutions engineers and founders lose 15 to 25 hours digging through ZDR addenda, SOC 2 Type II PDFs, and OAuth architecture notes to verify exact clause numbers.{" "}
              <Link href="/" className="text-[#28664A] font-semibold underline">
                Security Review Ready
              </Link>{" "}
              ingests your SOC 2 report, subprocessor register, Terms of Service, and data-flow policies to draft audit-proof, page-cited answers directly inside the buyer&apos;s spreadsheet—while flagging missing controls before the CISO ever sees them.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <Link
                href="/resources/ai-governance-security-questionnaire-guide"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1.5"
              >
                Read the AI Governance Questionnaire Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/soc-2-security-questionnaire"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1.5"
              >
                Map SOC 2 Controls to Buyer Questions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/ai-agents-for-security-questionnaires"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1.5"
              >
                Explore AI Agents for Questionnaires <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resources/ddq-automation"
                className="text-sm font-medium text-[#28664A] hover:underline flex items-center gap-1.5"
              >
                Read DDQ Automation Guide <ArrowRight className="w-3.5 h-3.5" />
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
                  <h3 className="font-semibold text-[#1A1C19] mb-1">{item.name}</h3>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">{item.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>

          <InlineCta
            source="AI Notetaker Enterprise Security Guide"
            heading="Fast-track your enterprise security review in under 24 hours"
            description="Send us your enterprise customer's pending security spreadsheet. We'll populate cited answers backed by your SOC 2 report, ZDR addenda, and security policies."
            buttonText="Start Free Questionnaire Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
