import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  Bot,
  ShieldCheck,
  CheckCircle2,
  Database,
  Lock,
  FileText,
  HelpCircle,
  AlertTriangle,
  ArrowRight,
  Layers,
  Scale,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AI Security Questionnaire: 25 Questions [2026]",
  description:
    "Pass any AI security questionnaire with 25 model answers covering zero LLM training, sub-processor DPAs, ISO 42001, and prompt-injection safety.",
  alternates: {
    canonical: "/resources/ai-governance-security-questionnaire-guide",
  },
  openGraph: {
    title: "AI Security Questionnaire: 25 Questions [2026]",
    description:
      "Pass any AI security questionnaire with 25 model answers covering zero LLM training, sub-processor DPAs, ISO 42001, and prompt-injection safety.",
    url: "https://securityreviewready.com/resources/ai-governance-security-questionnaire-guide",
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
    {
      "@type": "ListItem",
      position: 3,
      name: "AI Governance Questionnaire Guide",
      item: "https://securityreviewready.com/resources/ai-governance-security-questionnaire-guide",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://securityreviewready.com/resources/ai-governance-security-questionnaire-guide#article",
  headline: "AI Governance Security Questionnaire Guide: What Enterprise Buyers Ask in 2026",
  description:
    "Pass any AI security questionnaire with 25 model answers covering zero LLM training, sub-processor DPAs, ISO 42001, and prompt-injection safety.",
  datePublished: "2026-11-27T00:00:00Z",
  dateModified: "2026-12-06T00:00:00Z",
  author: { "@type": "Person", name: "Security Review Ready Team" },
  publisher: { "@type": "Organization", name: "Security Review Ready", url: "https://securityreviewready.com" },
  wordCount: 2920,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an AI governance security questionnaire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An AI governance security questionnaire is a specialized assessment sent by enterprise procurement and risk teams to evaluate how software vendors use Artificial Intelligence, machine learning models, and Large Language Models (LLMs). It verifies that customer data is not used for model training, inspects data retention by AI sub-processors, validates RAG tenant isolation, and evaluates compliance with ISO/IEC 42001 and the EU AI Act.",
      },
    },
    {
      "@type": "Question",
      name: "What are the most critical questions asked on AI security reviews?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The top three critical questions are: (1) Are customer prompts, embeddings, or outputs ever used to train, fine-tune, or evaluate public or shared foundation models? (2) Which downstream LLM sub-processors (e.g., OpenAI Enterprise, Anthropic, Azure OpenAI, AWS Bedrock) are in scope, what regions process traffic, and do they enforce Zero Data Retention (ZDR)? and (3) How do RAG retrieval pipelines enforce document-level ACLs, prompt-injection defenses, and PII redaction?",
      },
    },
    {
      "@type": "Question",
      name: "Does using OpenAI, Anthropic, or AWS Bedrock automatically satisfy enterprise ZDR requirements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Standard API tiers often retain prompt/completion logs for 30 days for abuse monitoring unless an explicit Zero Data Retention (ZDR) addendum is executed or an opt-out configuration is verified. Similarly, AWS Bedrock cross-region inference profiles and Azure OpenAI global deployments can route prompts outside a customer's mandated residency boundary unless pinned to regional endpoints.",
      },
    },
    {
      "@type": "Question",
      name: "How do enterprise CISOs test for RAG vector-database permission leakage?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CISOs check whether vector stores enforce tenant-level isolation (dedicated indexes, namespaces, or Postgres row-level security) AND document-level ACL metadata filtering prior to semantic retrieval. If embeddings are indexed without synchronized RBAC claims, a low-privilege user inside the same tenant can retrieve restricted executive or HR context through semantic search.",
      },
    },
    {
      "@type": "Question",
      name: "How can vendors automate answers to AI security questionnaires?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Security Review Ready indexes your AI architecture diagrams, LLM zero-retention addenda, sub-processor DPAs, ISO 42001 policies, and SOC 2 reports to draft source-cited answers to incoming enterprise AI questionnaires without hallucinating controls.",
      },
    },
  ],
};

const aiQuestionnaireRows = [
  {
    id: "AI-01",
    question: "Are customer prompts, files, embeddings, or outputs used to train, fine-tune, or improve any foundation or shared models?",
    risk: "Proprietary IP leakage and cross-tenant memorization in shared model weights.",
    proof: "Executed MSA/DPA AI Addendum + vendor AI Data Usage Policy confirming zero training on customer data.",
  },
  {
    id: "AI-02",
    question: "Do all downstream LLM inference endpoints operate under a contractual Zero Data Retention (ZDR) configuration?",
    risk: "30-day upstream abuse-monitoring logs exposing regulated customer payloads.",
    proof: "Signed ZDR Addendum from OpenAI/Anthropic or Enterprise API configuration screenshot disabling abuse-log retention.",
  },
  {
    id: "AI-03",
    question: "If fine-tuning is offered, are customer-tuned weights or LoRA adapters strictly isolated per tenant?",
    risk: "Weight-level cross-contamination allowing Tenant B to elicit Tenant A patterns.",
    proof: "Model registry architecture diagram showing single-tenant weight storage, dedicated KMS keys, and deletion workflow.",
  },
  {
    id: "AI-04",
    question: "Does your product retain prompts or completions in application logs, observability traces, or LLM eval datasets?",
    risk: "Shadow retention of sensitive payloads in Datadog, LangSmith, or S3 debug buckets.",
    proof: "Logging redaction configuration, telemetry scrubbing rules, and retention TTL schedule (e.g., 0-day or 30-day masked logs).",
  },
  {
    id: "AI-05",
    question: "Can customers completely disable generative AI features at the organization or workspace level via RBAC?",
    risk: "Inability to block AI processing for regulated business units during staged rollouts.",
    proof: "Admin console feature-flag documentation and tenant-level AI kill-switch API/UI evidence.",
  },
  {
    id: "AI-06",
    question: "List every third-party AI sub-processor, model family, hosting provider, and inference region in your data flow.",
    risk: "Unapproved shadow-AI routing (e.g., fallback APIs or unvetted wrapper SDKs) violating vendor risk policy.",
    proof: "Published Sub-processor Register listing exact legal entities, model endpoints (e.g., AWS Bedrock us-east-1), and DPA links.",
  },
  {
    id: "AI-07",
    question: "How do you enforce regional data residency (e.g., EU-only or US-only) during LLM inference and embedding generation?",
    risk: "Cross-border transfers violating GDPR Chapter V or customer localization mandates.",
    proof: "Terraform/CloudFormation endpoint pinning configs (Azure OpenAI regional deployments or Bedrock single-region profiles).",
  },
  {
    id: "AI-08",
    question: "Are fallback or multi-provider model routers restricted to equivalently contracted, regionalized sub-processors?",
    risk: "Latency-based failover silently sending EU prompts to a US-hosted fallback LLM without ZDR.",
    proof: "Gateway routing policy code/config showing allowlisted endpoints and fail-closed behavior when regional endpoints degrade.",
  },
  {
    id: "AI-09",
    question: "Do you prohibit engineers from pasting customer payloads into consumer AI tools (ChatGPT Plus, Claude.ai) for debugging?",
    risk: "Uncontrolled shadow-AI exfiltration outside production VPC boundaries.",
    proof: "Acceptable Use & AI Engineering Policy, MDM/CASB blocks on consumer AI domains, and annual developer training logs.",
  },
  {
    id: "AI-10",
    question: "How is customer data partitioned inside your vector database (dedicated cluster, index, namespace, or row-level security)?",
    risk: "Cross-tenant embedding collisions returning another customer's chunks in RAG responses.",
    proof: "Vector DB schema spec (e.g., pgvector RLS policies or Pinecone tenant namespace enforcement) + integration test results.",
  },
  {
    id: "AI-11",
    question: "How does your RAG pipeline enforce user-level and document-level ACLs before passing chunks to the LLM context window?",
    risk: "Intra-tenant privilege escalation where junior users query confidential board or HR documents.",
    proof: "Pre-retrieval metadata filter implementation verifying IdP/RBAC claims against chunk ACL tags on every query.",
  },
  {
    id: "AI-12",
    question: "What is the SLA for revoking vector embeddings when source document permissions change or a user is deprovisioned?",
    risk: "Stale vector permissions leaking revoked documents after Okta/SCIM offboarding.",
    proof: "Webhook/CDC sync architecture diagram and measured propagation SLA (e.g., <5 minutes for ACL updates, <24h for hard deletes).",
  },
  {
    id: "AI-13",
    question: "Are semantic caches (prompt-response caches) strictly scoped by tenant ID and user permission hash?",
    risk: "Cache poisoning or cross-user leakage when similar queries hit a shared Redis/vector cache.",
    proof: "Cache key composition spec demonstrating tenant_id + acl_hash + model_version composite keys.",
  },
  {
    id: "AI-14",
    question: "When a customer offboards, how are derived embeddings, knowledge graphs, and cached completions purged?",
    risk: "Residual semantic representations persisting after contractual termination.",
    proof: "Data Deletion SOP and automated teardown job deleting vector namespaces and encrypted backups within 30 days.",
  },
  {
    id: "AI-15",
    question: "What technical controls defend against direct and indirect prompt injection (OWASP LLM01)?",
    risk: "Attackers embedding hidden instructions in uploaded PDFs or emails to hijack agent behavior.",
    proof: "System/user prompt separation, untrusted-data delimiters, prompt-classifier guardrail config, and red-team report.",
  },
  {
    id: "AI-16",
    question: "How do you constrain AI agent tool calls and prevent unauthorized mutations or data exfiltration (OWASP LLM06)?",
    risk: "Excessive agency allowing an injected prompt to invoke destructive APIs or external webhooks.",
    proof: "Least-privilege tool schemas, read-only default scopes, and deterministic approval gates for write/external actions.",
  },
  {
    id: "AI-17",
    question: "Are sensitive fields (PII, PCI, API keys, secrets) redacted or tokenized before outbound LLM calls?",
    risk: "Unnecessary exposure of SSNs, tokens, or payment numbers to third-party inference APIs.",
    proof: "Pre-inference DLP/NER pipeline spec (e.g., Presidio/regex tokenizers) and sample scrubbed payload logs.",
  },
  {
    id: "AI-18",
    question: "What output filtering and grounding checks prevent insecure code, XSS payloads, or fabricated citations?",
    risk: "Improper output handling (OWASP LLM05) introducing stored XSS, SQLi, or fabricated compliance claims.",
    proof: "Output sanitizer rules, deterministic schema validation (JSON/Zod), and source-citation verification logic.",
  },
  {
    id: "AI-19",
    question: "Do you conduct regular AI red-teaming or adversarial testing against OWASP Top 10 for LLM Applications?",
    risk: "Unpatched jailbreaks, system-prompt extraction, or denial-of-wallet token exhaustion attacks.",
    proof: "Third-party AI pentest summary or internal adversarial test suite results with remediation tracking.",
  },
  {
    id: "AI-20",
    question: "Under what circumstances can vendor personnel view raw customer prompts, files, or AI outputs (Human-in-the-Loop)?",
    risk: "Unconsented human review exposing confidential M&A, legal, or healthcare data to vendor staff.",
    proof: "DPA/Support Access clause requiring explicit customer opt-in, time-bound JIT access, and audit logging.",
  },
  {
    id: "AI-21",
    question: "How is your AI Management System (AIMS) aligned with ISO/IEC 42001 or the NIST AI RMF?",
    risk: "Ad-hoc model deployment lacking inventory, impact assessments, and lifecycle governance.",
    proof: "ISO 42001 certificate or gap assessment, AI System Inventory register, and AI Risk Assessment procedure.",
  },
  {
    id: "AI-22",
    question: "What is your system classification under the EU AI Act, and how do you meet Article 50 transparency obligations?",
    risk: "Regulatory fines and procurement blocks for unclassified high-risk or opaque synthetic outputs.",
    proof: "EU AI Act applicability memo, UI AI-disclosure badges, and machine-readable provenance/metadata documentation.",
  },
  {
    id: "AI-23",
    question: "How do you surface confidence, source citations, and human-oversight controls to prevent automation bias?",
    risk: "Users blindly acting on hallucinated summaries in security, legal, or financial workflows.",
    proof: "Product UI screenshots showing inline chunk citations, edit-before-send controls, and EU AI Act Art. 14 oversight docs.",
  },
  {
    id: "AI-24",
    question: "How are accuracy, hallucination rates, and demographic bias evaluated prior to model or prompt upgrades?",
    risk: "Silent model drift or upstream checkpoint updates degrading output safety in production.",
    proof: "CI/CD evaluation harness report comparing golden dataset accuracy, refusal rates, and bias benchmarks.",
  },
  {
    id: "AI-25",
    question: "Does your Incident Response Plan cover AI-specific incidents (model compromise, RAG poisoning, upstream LLM breach)?",
    risk: "Delayed containment when an AI sub-processor discloses a breach or prompt-injection exploit hits production.",
    proof: "Updated IRP annex defining AI severity tiers, upstream vendor notification SLAs, and model-rollback runbooks.",
  },
];

export default function AiGovernanceQuestionnaireGuidePage() {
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
            <span className="text-[#074E34] font-medium">AI Governance Questionnaire Guide</span>
          </nav>

          {/* Hero */}
          <div className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <Bot className="w-3.5 h-3.5" />
              Emerging Compliance Framework · 2026 Guide
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-4 leading-tight">
              AI Governance Security Questionnaire Guide: What Enterprise Buyers Ask in 2026
            </h1>
            <p className="text-[#566155] text-base sm:text-lg max-w-3xl leading-relaxed mb-4">
              An AI security questionnaire (or AI governance assessment) tests five core areas before an enterprise buys your AI-enabled SaaS: zero model training guarantees, downstream LLM sub-processor retention, tenant isolation, prompt-injection and DLP guardrails, and alignment with ISO/IEC 42001 and the EU AI Act.
            </p>
            <p className="text-[#566155] text-base sm:text-lg max-w-3xl leading-relaxed">
              Enterprise procurement now appends 20–50 AI governance rows to standard SOC 2 workbooks. Below are the exact 25 questions buyers ask, audit-defensible sample wording, and the documentation needed to prove LLM safety without stalling deals.
            </p>

            <div className="mt-6 p-4 rounded-lg bg-[#F0F7F4] border border-[#C2DDD0] text-sm text-[#1A1C19]">
              <p className="font-semibold mb-1">Key Takeaway for B2B AI Vendors</p>
              <p className="text-[#566155] leading-relaxed">
                A clean SOC 2 Type II report no longer clears AI-enabled software through procurement. Enterprise CISOs immediately block deals if your architecture cannot prove <strong>Zero Model Training</strong>, <strong>0-day ZDR downstream API retention</strong>, and <strong>ACL-enforced RAG tenant boundaries</strong>.
              </p>
            </div>
          </div>

          <ArticleVisual
            src="/images/ai-notetaker-zero-retention-flow.svg"
            width={1040}
            height={310}
            alt="Zero-retention LLM inference flow showing tenant app, PII stripping, 0-day retention ZDR API, and isolated vector store"
            caption="Figure 1: Enterprise-approved AI inference pipeline enforcing zero model training and 0-day downstream retention."
          />

          {/* Core AI Governance Domains */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              The 4 Pillars of Enterprise AI Security Reviews
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-6 max-w-3xl">
              Whether a buyer uses a custom spreadsheet, SIG AI addendum, or automated TPRM portal, nearly every AI governance row maps back to four control domains. Explore{" "}
              <Link href="/resources/ai-notetakers-enterprise-security-review" className="text-[#074E34] underline underline-offset-2 font-medium hover:text-[#28664A]">how AI notetakers handle enterprise security review questionnaires</Link>{" "}
              to see these safeguards in high-scrutiny workflows, or inspect our{" "}
              <Link href="/security" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                platform security architecture
              </Link>.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  title: "1. Zero Model Training Guarantees",
                  desc: "Explicit contractual commitments verifying that customer prompts, inputs, embeddings, and outputs are never used to train, fine-tune, or evaluate shared foundation models.",
                  icon: <Lock className="w-5 h-5 text-[#28664A]" />,
                },
                {
                  title: "2. Downstream LLM Sub-processor DPA",
                  desc: "Documented Data Processing Addendums and Zero Data Retention (ZDR) addenda with OpenAI Enterprise, Anthropic, Azure OpenAI, or AWS Bedrock proving 0-day upstream log retention.",
                  icon: <ShieldCheck className="w-5 h-5 text-[#28664A]" />,
                },
                {
                  title: "3. Input/Output Guardrails & RAG Isolation",
                  desc: "Pre-retrieval vector-DB ACL filtering, PII scrubbing, prompt-injection delimiters, and deterministic output checks preventing OWASP LLM01–LLM06 exploits.",
                  icon: <FileText className="w-5 h-5 text-[#28664A]" />,
                },
                {
                  title: "4. ISO 42001, EU AI Act & Oversight",
                  desc: "Formal AI Management System (AIMS) governance aligned with ISO/IEC 42001, NIST AI RMF risk registers, and EU AI Act transparency and human-in-the-loop obligations.",
                  icon: <Database className="w-5 h-5 text-[#28664A]" />,
                },
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    {item.icon}
                    <h3 className="font-semibold text-[#1A1C19] text-sm">{item.title}</h3>
                  </div>
                  <p className="text-xs text-[#566155] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 25-Question Table */}
          <section className="mb-14">
            <div className="mb-4">
              <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-2">
                25 Questions Every Enterprise Buyer Asks on an AI Security Questionnaire
              </h2>
              <p className="text-sm text-[#566155] leading-relaxed max-w-3xl">
                Copy this matrix directly into your internal Security FAQ or Trust Center preparation workbook. Each row pairs the exact buyer question with the underlying threat model and the concrete artifact auditors accept as proof.
              </p>
            </div>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
              <table className="w-full border-collapse min-w-[780px]">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-20">
                      ID
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[36%]">
                      AI Governance Question
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[26%]">
                      Risk Assessed
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                      Exact Proof Required
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {aiQuestionnaireRows.map((row) => (
                    <tr key={row.id} className="hover:bg-[#FAF9F6]/70 transition-colors">
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-mono font-semibold text-[#074E34]">
                        {row.id}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-medium">
                        {row.question}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top text-[#566155]">
                        {row.risk}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top text-[#566155]">
                        {row.proof}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <ArticleVisual
            src="/images/srr-evidence-inspector.png"
            width={2384}
            height={1090}
            alt="AI governance questionnaire item citing API Zero Data Retention addendum and ISO 42001 policy section"
            caption="Figure 2: Automatically pulling API zero-retention addenda and sub-processor DPAs into buyer AI questionnaires."
          />

          {/* 3 Deep Engineering Angles */}
          <section className="mb-14 space-y-6">
            <div>
              <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-2">
                Three High-Friction AI Review Angles That Stall Enterprise Deals
              </h2>
              <p className="text-sm text-[#566155] leading-relaxed max-w-3xl">
                Generic &ldquo;we do not train on customer data&rdquo; boilerplate fails technical follow-up calls. Enterprise security architects probe three architectural fault lines where SaaS vendors routinely contradict their own policies.
              </p>
            </div>

            {/* Angle 1 */}
            <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <AlertTriangle className="w-5 h-5 text-[#28664A] shrink-0" />
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19]">
                  1. The Shadow-AI Subprocessor Problem: OpenAI Enterprise vs. Azure OpenAI vs. AWS Bedrock
                </h3>
              </div>
              <p className="text-sm text-[#566155] leading-relaxed mb-3">
                Many B2B startups state on questionnaires that &ldquo;all LLM traffic runs inside our AWS VPC,&rdquo; only for procurement to discover a secondary summarization feature calling OpenAI&apos;s standard API or an uncontracted evaluation wrapper. Even when vendors use major providers, enterprise reviewers distinguish sharply between endpoint configurations:
              </p>
              <ul className="space-y-2 text-sm text-[#566155] leading-relaxed list-disc pl-5 mb-4">
                <li>
                  <strong className="text-[#1A1C19]">OpenAI API / Anthropic API:</strong> Standard commercial APIs still retain prompts and completions for up to 30 days for abuse monitoring by default. Unless you hold an executed <strong>Zero Data Retention (ZDR)</strong> addendum and disable stateful endpoints (such as Assistants/Files APIs where applicable), claiming &ldquo;zero retention&rdquo; is factually inaccurate and fails audit inspection.
                </li>
                <li>
                  <strong className="text-[#1A1C19]">Azure OpenAI Service:</strong> Prompts remain inside your Azure subscription boundary, but buyers now inspect whether you deployed a <em>Standard Regional</em> endpoint (e.g., East US or Sweden Central) versus a <em>Global Standard</em> deployment that routes inference across geographies, and whether Microsoft&apos;s human abuse-monitoring exemption is formally approved on your subscription ID.
                </li>
                <li>
                  <strong className="text-[#1A1C19]">AWS Bedrock:</strong> Bedrock does not store prompts or use them to train base models, making it straightforward for VPC-centric reviews via AWS PrivateLink. However, enabling <em>Cross-Region Inference Profiles</em> (e.g., <code className="text-xs font-mono bg-[#FAF9F6] px-1.5 py-0.5 rounded border border-[#E7E5DE]">us.*</code> or <code className="text-xs font-mono bg-[#FAF9F6] px-1.5 py-0.5 rounded border border-[#E7E5DE]">eu.*</code>) can route inference across multiple AWS regions inside that geography—something regulated healthcare and financial buyers require you to disclose explicitly in your sub-processor table.
                </li>
              </ul>
              <p className="text-xs font-mono text-[#074E34] bg-[#EBF3EF]/60 border border-[#C2DDD0] rounded-lg px-3.5 py-2.5">
                Audit Tip: Audit every LLM SDK key in production, pin regional inference endpoints in IaC, and list your exact model gateway routing rules alongside your sub-processor DPAs.
              </p>
            </div>

            {/* Angle 2 */}
            <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <Layers className="w-5 h-5 text-[#28664A] shrink-0" />
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19]">
                  2. RAG Vector-DB Permission Leakage &amp; Tenant Metadata Filtering
                </h3>
              </div>
              <p className="text-sm text-[#566155] leading-relaxed mb-3">
                In Retrieval-Augmented Generation (RAG) applications, enterprise CISOs treat vector databases as a primary lateral-movement vector. Simply isolating Customer A and Customer B by a top-level <code className="text-xs font-mono bg-[#FAF9F6] px-1.5 py-0.5 rounded border border-[#E7E5DE]">tenant_id</code> is necessary—but no longer sufficient. Security reviewers test two distinct failure modes:
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div className="bg-[#FAF9F6] border border-[#E7E5DE] rounded-lg p-4">
                  <p className="text-xs font-semibold text-[#1A1C19] mb-1">Intra-Tenant ACL Bypass</p>
                  <p className="text-xs text-[#566155] leading-relaxed">
                    If your indexer ingests Google Drive, Slack, or Confluence docs into a shared tenant namespace without storing document-level ACLs, an intern asking &ldquo;summarize Q4 layoffs or executive comp&rdquo; can retrieve HR chunks embedded from an executive folder.
                  </p>
                </div>
                <div className="bg-[#FAF9F6] border border-[#E7E5DE] rounded-lg p-4">
                  <p className="text-xs font-semibold text-[#1A1C19] mb-1">Post-Filtering vs. Pre-Filtering</p>
                  <p className="text-xs text-[#566155] leading-relaxed">
                    Retrieving top-K=20 nearest vectors globally and filtering ACLs in application memory leaks existence signals, degrades recall, and fails cleanly under high-cardinality permissions. Buyers expect <strong>native pre-retrieval metadata filtering</strong> (e.g., Postgres RLS or scoped Pinecone/Qdrant filters) executed inside the vector engine.
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#566155] leading-relaxed">
                To pass RAG isolation checks without follow-up calls, document your namespace/RLS strategy, prove that every query resolves the caller&apos;s live Okta/RBAC group claims before similarity search runs, and specify your webhook/CDC SLA for purging embeddings when source permissions are revoked.
              </p>
            </div>

            {/* Angle 3 */}
            <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <Scale className="w-5 h-5 text-[#28664A] shrink-0" />
                <h3 className="font-sans text-lg font-semibold text-[#1A1C19]">
                  3. Human-in-the-Loop Contractual Clauses &amp; Support Payload Access
                </h3>
              </div>
              <p className="text-sm text-[#566155] leading-relaxed mb-3">
                &ldquo;Human-in-the-loop&rdquo; (HITL) carries two opposite meanings on an enterprise AI security review, and confusing them triggers immediate legal redlines:
              </p>
              <ul className="space-y-2 text-sm text-[#566155] leading-relaxed list-disc pl-5 mb-3">
                <li>
                  <strong className="text-[#1A1C19]">Customer-Side HITL (Required for Governance):</strong> Under EU AI Act Article 14 and enterprise risk policies, buyers want confirmation that high-impact AI outputs (automated security approvals, contract edits, code merges, HR scoring) cannot execute autonomously without an authenticated customer user reviewing cited evidence and approving the action.
                </li>
                <li>
                  <strong className="text-[#1A1C19]">Vendor-Side HITL (Restricted by Contract):</strong> Buyers actively reject clauses allowing vendor engineers, QA annotators, or third-party data labelers to inspect raw customer prompts and completions to &ldquo;evaluate quality&rdquo; or &ldquo;debug hallucinations.&rdquo;
                </li>
              </ul>
              <p className="text-sm text-[#566155] leading-relaxed">
                Your DPA and questionnaire responses must separate these cleanly: guarantee <strong>zero vendor human annotation or passive payload inspection</strong>, restrict support diagnostics strictly to customer-initiated opt-in sessions with time-bound JIT access, and enforce customer-controlled approval gates before AI agents commit downstream mutations. For how autonomous workflows balance speed with human sign-off, see our guide on{" "}
                <Link href="/resources/ai-agents-for-security-questionnaires" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                  AI agents for security questionnaires
                </Link>.
              </p>
            </div>
          </section>

          {/* Model Answers by Domain */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Audit-Defensible Sample Wording by AI Control Domain
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-6 max-w-3xl">
              Use the model answer patterns below as a starting template—then replace bracketed endpoints, regions, and policy section numbers with your verified production facts so every claim matches your SOC 2 report and DPA.
            </p>

            <div className="space-y-4">
              {[
                {
                  domain: "Zero Model Training & 0-Day Downstream ZDR",
                  sample:
                    "\"Customer prompts, uploaded documents, embeddings, and generated completions are never used to train, fine-tune, or evaluate any foundation or shared models. All production inference runs via [AWS Bedrock us-east-1 / OpenAI Enterprise API with executed Zero Data Retention Addendum dated MM/YYYY], enforcing zero-day upstream prompt/completion retention and disabled abuse-monitoring log persistence.\"",
                },
                {
                  domain: "Sub-Processor Inventory & Regional Data Residency",
                  sample:
                    "\"We utilize [Provider A (Region)] for primary inference and [Provider B (Region)] for embeddings, both bound by signed DPAs incorporating Standard Contractual Clauses where applicable. Production API gateways enforce pinned regional endpoints with fail-closed routing, preventing silent failover outside the customer's contracted US or EU region. No consumer AI tools are permitted for customer data.\"",
                },
                {
                  domain: "RAG Tenant Isolation & Pre-Retrieval ACLs",
                  sample:
                    "\"Customer embeddings are logically isolated per tenant via [dedicated Pinecone namespaces / PostgreSQL Row-Level Security] encrypted with tenant-scoped KMS keys. Before any semantic vector search executes, the retrieval layer resolves the authenticated user's IdP/RBAC claims and applies pre-retrieval metadata filters so only authorized document chunks enter the LLM context window. Permission revocations sync within [X minutes].\"",
                },
                {
                  domain: "Prompt Injection, DLP & Output Safety",
                  sample:
                    "\"System instructions are strictly separated from untrusted user/document content using structured delimiters and input classification guardrails targeting OWASP LLM01 prompt injection. Outbound payloads pass through deterministic PII/secret scrubbing before inference. AI tool calls are constrained to least-privilege schemas with mandatory user confirmation before write operations, and outputs undergo schema validation and HTML sanitization.\"",
                },
                {
                  domain: "ISO/IEC 42001, EU AI Act & Human-in-the-Loop",
                  sample:
                    "\"Our AI governance program operates under an AI Management System aligned with ISO/IEC 42001 and NIST AI RMF, covering formal AI system inventorying, pre-release hallucination/bias evaluations, and AI incident response runbooks. Per EU AI Act transparency controls, AI-assisted outputs are clearly labeled with verifiable source citations, and vendor personnel have zero default access to customer prompts without explicit, time-bound customer opt-in.\"",
                },
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                  <h3 className="font-semibold text-sm text-[#074E34] mb-2">{item.domain}</h3>
                  <p className="text-xs sm:text-sm text-[#1A1C19] leading-relaxed font-mono bg-[#FAF9F6] border border-[#E7E5DE]/80 rounded-lg p-3.5">
                    {item.sample}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Evidence Packet Checklist */}
          <section className="mb-14 bg-[#F0F7F4] border border-[#C2DDD0] rounded-xl p-6 sm:p-8">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-3">
              Pre-Review AI Evidence Packet: 6 Artifacts to Stage Before Procurement Asks
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-5">
              Attaching primary evidence on day one eliminates 2–3 weeks of back-and-forth security calls. Stage these six documents inside your Trust Center or questionnaire knowledge base:
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-sm text-[#1A1C19]">
              {[
                "AI Data Flow & RAG Architecture Diagram showing PII stripping, regional LLM endpoints, and vector DB isolation.",
                "Signed Zero Data Retention (ZDR) Addenda or AWS/Azure enterprise configuration exports for every LLM sub-processor.",
                "AI Acceptable Use & Governance Policy mapped to ISO/IEC 42001 or NIST AI RMF control objectives.",
                "Updated Sub-Processor List detailing AI legal entities, model families, purposes, and processing regions.",
                "AI Red-Team / OWASP LLM Top 10 Test Summary covering prompt injection, ACL bypass, and output sanitization.",
                "Standard AI Customer DPA Addendum codifying zero training, deletion SLAs, and opt-in-only human support access.",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-white/90 border border-[#C2DDD0]/70 rounded-lg p-3.5">
                  <CheckCircle2 className="w-4 h-4 text-[#074E34] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#566155] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-[#C2DDD0] flex flex-wrap items-center gap-4 text-xs font-medium">
              <Link href="/security" className="inline-flex items-center gap-1 text-[#074E34] hover:text-[#28664A] transition-colors">
                Review our own zero-training security posture <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/resources/ai-notetakers-enterprise-security-review" className="inline-flex items-center gap-1 text-[#074E34] hover:text-[#28664A] transition-colors">
                See AI Notetaker security checklist <ArrowRight className="w-3.5 h-3.5" />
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
                  <p className="text-xs text-[#566155] leading-relaxed">{item.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </section>

          <InlineCta
            source="AI Governance Questionnaire Guide"
            heading="Need to answer enterprise AI security reviews faster?"
            description="Upload your AI architecture documentation, ZDR addenda, and SOC 2 reports. We return 100% source-cited draft answers in under 24 hours."
            buttonText="Start Free Questionnaire Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
