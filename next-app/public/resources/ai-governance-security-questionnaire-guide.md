---
title: "AI Security Questionnaire: 25 Questions [2026]"
url: https://securityreviewready.com/resources/ai-governance-security-questionnaire-guide
description: "Pass any AI security questionnaire with 25 model answers covering zero LLM training, sub-processor DPAs, ISO 42001, and prompt-injection safety."
---

Emerging Compliance Framework · 2026 Guide
# AI Governance Security Questionnaire Guide: What Enterprise Buyers Ask in 2026

An AI security questionnaire (or AI governance assessment) tests five core areas before an enterprise buys your AI-enabled SaaS: zero model training guarantees, downstream LLM sub-processor retention, tenant isolation, prompt-injection and DLP guardrails, and alignment with ISO/IEC 42001 and the EU AI Act.

Enterprise procurement now appends 20–50 AI governance rows to standard SOC 2 workbooks. Below are the exact 25 questions buyers ask, audit-defensible sample wording, and the documentation needed to prove LLM safety without stalling deals.

Key Takeaway for B2B AI Vendors

A clean SOC 2 Type II report no longer clears AI-enabled software through procurement. Enterprise CISOs immediately block deals if your architecture cannot prove Zero Model Training, 0-day ZDR downstream API retention, and ACL-enforced RAG tenant boundaries.
Figure 1: Enterprise-approved AI inference pipeline enforcing zero model training and 0-day downstream retention.
## The 4 Pillars of Enterprise AI Security Reviews

Whether a buyer uses a custom spreadsheet, SIG AI addendum, or automated TPRM portal, nearly every AI governance row maps back to four control domains. Explore how AI notetakers handle enterprise security review questionnaires to see these safeguards in high-scrutiny workflows, or inspect our platform security architecture.

### 1. Zero Model Training Guarantees

Explicit contractual commitments verifying that customer prompts, inputs, embeddings, and outputs are never used to train, fine-tune, or evaluate shared foundation models.

### 2. Downstream LLM Sub-processor DPA

Documented Data Processing Addendums and Zero Data Retention (ZDR) addenda with OpenAI Enterprise, Anthropic, Azure OpenAI, or AWS Bedrock proving 0-day upstream log retention.

### 3. Input/Output Guardrails & RAG Isolation

Pre-retrieval vector-DB ACL filtering, PII scrubbing, prompt-injection delimiters, and deterministic output checks preventing OWASP LLM01–LLM06 exploits.

### 4. ISO 42001, EU AI Act & Oversight

Formal AI Management System (AIMS) governance aligned with ISO/IEC 42001, NIST AI RMF risk registers, and EU AI Act transparency and human-in-the-loop obligations.

## 25 Questions Every Enterprise Buyer Asks on an AI Security Questionnaire

Copy this matrix directly into your internal Security FAQ or Trust Center preparation workbook. Each row pairs the exact buyer question with the underlying threat model and the concrete artifact auditors accept as proof.

| ID | AI Governance Question | Risk Assessed | Exact Proof Required |
| --- | --- | --- | --- |
| AI-01 | Are customer prompts, files, embeddings, or outputs used to train, fine-tune, or improve any foundation or shared models? | Proprietary IP leakage and cross-tenant memorization in shared model weights. | Executed MSA/DPA AI Addendum + vendor AI Data Usage Policy confirming zero training on customer data. |
| AI-02 | Do all downstream LLM inference endpoints operate under a contractual Zero Data Retention (ZDR) configuration? | 30-day upstream abuse-monitoring logs exposing regulated customer payloads. | Signed ZDR Addendum from OpenAI/Anthropic or Enterprise API configuration screenshot disabling abuse-log retention. |
| AI-03 | If fine-tuning is offered, are customer-tuned weights or LoRA adapters strictly isolated per tenant? | Weight-level cross-contamination allowing Tenant B to elicit Tenant A patterns. | Model registry architecture diagram showing single-tenant weight storage, dedicated KMS keys, and deletion workflow. |
| AI-04 | Does your product retain prompts or completions in application logs, observability traces, or LLM eval datasets? | Shadow retention of sensitive payloads in Datadog, LangSmith, or S3 debug buckets. | Logging redaction configuration, telemetry scrubbing rules, and retention TTL schedule (e.g., 0-day or 30-day masked logs). |
| AI-05 | Can customers completely disable generative AI features at the organization or workspace level via RBAC? | Inability to block AI processing for regulated business units during staged rollouts. | Admin console feature-flag documentation and tenant-level AI kill-switch API/UI evidence. |
| AI-06 | List every third-party AI sub-processor, model family, hosting provider, and inference region in your data flow. | Unapproved shadow-AI routing (e.g., fallback APIs or unvetted wrapper SDKs) violating vendor risk policy. | Published Sub-processor Register listing exact legal entities, model endpoints (e.g., AWS Bedrock us-east-1), and DPA links. |
| AI-07 | How do you enforce regional data residency (e.g., EU-only or US-only) during LLM inference and embedding generation? | Cross-border transfers violating GDPR Chapter V or customer localization mandates. | Terraform/CloudFormation endpoint pinning configs (Azure OpenAI regional deployments or Bedrock single-region profiles). |
| AI-08 | Are fallback or multi-provider model routers restricted to equivalently contracted, regionalized sub-processors? | Latency-based failover silently sending EU prompts to a US-hosted fallback LLM without ZDR. | Gateway routing policy code/config showing allowlisted endpoints and fail-closed behavior when regional endpoints degrade. |
| AI-09 | Do you prohibit engineers from pasting customer payloads into consumer AI tools (ChatGPT Plus, Claude.ai) for debugging? | Uncontrolled shadow-AI exfiltration outside production VPC boundaries. | Acceptable Use & AI Engineering Policy, MDM/CASB blocks on consumer AI domains, and annual developer training logs. |
| AI-10 | How is customer data partitioned inside your vector database (dedicated cluster, index, namespace, or row-level security)? | Cross-tenant embedding collisions returning another customer's chunks in RAG responses. | Vector DB schema spec (e.g., pgvector RLS policies or Pinecone tenant namespace enforcement) + integration test results. |
| AI-11 | How does your RAG pipeline enforce user-level and document-level ACLs before passing chunks to the LLM context window? | Intra-tenant privilege escalation where junior users query confidential board or HR documents. | Pre-retrieval metadata filter implementation verifying IdP/RBAC claims against chunk ACL tags on every query. |
| AI-12 | What is the SLA for revoking vector embeddings when source document permissions change or a user is deprovisioned? | Stale vector permissions leaking revoked documents after Okta/SCIM offboarding. | Webhook/CDC sync architecture diagram and measured propagation SLA (e.g., <5 minutes for ACL updates, <24h for hard deletes). |
| AI-13 | Are semantic caches (prompt-response caches) strictly scoped by tenant ID and user permission hash? | Cache poisoning or cross-user leakage when similar queries hit a shared Redis/vector cache. | Cache key composition spec demonstrating tenant_id + acl_hash + model_version composite keys. |
| AI-14 | When a customer offboards, how are derived embeddings, knowledge graphs, and cached completions purged? | Residual semantic representations persisting after contractual termination. | Data Deletion SOP and automated teardown job deleting vector namespaces and encrypted backups within 30 days. |
| AI-15 | What technical controls defend against direct and indirect prompt injection (OWASP LLM01)? | Attackers embedding hidden instructions in uploaded PDFs or emails to hijack agent behavior. | System/user prompt separation, untrusted-data delimiters, prompt-classifier guardrail config, and red-team report. |
| AI-16 | How do you constrain AI agent tool calls and prevent unauthorized mutations or data exfiltration (OWASP LLM06)? | Excessive agency allowing an injected prompt to invoke destructive APIs or external webhooks. | Least-privilege tool schemas, read-only default scopes, and deterministic approval gates for write/external actions. |
| AI-17 | Are sensitive fields (PII, PCI, API keys, secrets) redacted or tokenized before outbound LLM calls? | Unnecessary exposure of SSNs, tokens, or payment numbers to third-party inference APIs. | Pre-inference DLP/NER pipeline spec (e.g., Presidio/regex tokenizers) and sample scrubbed payload logs. |
| AI-18 | What output filtering and grounding checks prevent insecure code, XSS payloads, or fabricated citations? | Improper output handling (OWASP LLM05) introducing stored XSS, SQLi, or fabricated compliance claims. | Output sanitizer rules, deterministic schema validation (JSON/Zod), and source-citation verification logic. |
| AI-19 | Do you conduct regular AI red-teaming or adversarial testing against OWASP Top 10 for LLM Applications? | Unpatched jailbreaks, system-prompt extraction, or denial-of-wallet token exhaustion attacks. | Third-party AI pentest summary or internal adversarial test suite results with remediation tracking. |
| AI-20 | Under what circumstances can vendor personnel view raw customer prompts, files, or AI outputs (Human-in-the-Loop)? | Unconsented human review exposing confidential M&A, legal, or healthcare data to vendor staff. | DPA/Support Access clause requiring explicit customer opt-in, time-bound JIT access, and audit logging. |
| AI-21 | How is your AI Management System (AIMS) aligned with ISO/IEC 42001 or the NIST AI RMF? | Ad-hoc model deployment lacking inventory, impact assessments, and lifecycle governance. | ISO 42001 certificate or gap assessment, AI System Inventory register, and AI Risk Assessment procedure. |
| AI-22 | What is your system classification under the EU AI Act, and how do you meet Article 50 transparency obligations? | Regulatory fines and procurement blocks for unclassified high-risk or opaque synthetic outputs. | EU AI Act applicability memo, UI AI-disclosure badges, and machine-readable provenance/metadata documentation. |
| AI-23 | How do you surface confidence, source citations, and human-oversight controls to prevent automation bias? | Users blindly acting on hallucinated summaries in security, legal, or financial workflows. | Product UI screenshots showing inline chunk citations, edit-before-send controls, and EU AI Act Art. 14 oversight docs. |
| AI-24 | How are accuracy, hallucination rates, and demographic bias evaluated prior to model or prompt upgrades? | Silent model drift or upstream checkpoint updates degrading output safety in production. | CI/CD evaluation harness report comparing golden dataset accuracy, refusal rates, and bias benchmarks. |
| AI-25 | Does your Incident Response Plan cover AI-specific incidents (model compromise, RAG poisoning, upstream LLM breach)? | Delayed containment when an AI sub-processor discloses a breach or prompt-injection exploit hits production. | Updated IRP annex defining AI severity tiers, upstream vendor notification SLAs, and model-rollback runbooks. |
Figure 2: Automatically pulling API zero-retention addenda and sub-processor DPAs into buyer AI questionnaires.
## Three High-Friction AI Review Angles That Stall Enterprise Deals

Generic “we do not train on customer data” boilerplate fails technical follow-up calls. Enterprise security architects probe three architectural fault lines where SaaS vendors routinely contradict their own policies.

### 1. The Shadow-AI Subprocessor Problem: OpenAI Enterprise vs. Azure OpenAI vs. AWS Bedrock

Many B2B startups state on questionnaires that “all LLM traffic runs inside our AWS VPC,” only for procurement to discover a secondary summarization feature calling OpenAI's standard API or an uncontracted evaluation wrapper. Even when vendors use major providers, enterprise reviewers distinguish sharply between endpoint configurations:

- OpenAI API / Anthropic API: Standard commercial APIs still retain prompts and completions for up to 30 days for abuse monitoring by default. Unless you hold an executed Zero Data Retention (ZDR) addendum and disable stateful endpoints (such as Assistants/Files APIs where applicable), claiming “zero retention” is factually inaccurate and fails audit inspection.
- Azure OpenAI Service: Prompts remain inside your Azure subscription boundary, but buyers now inspect whether you deployed a Standard Regional endpoint (e.g., East US or Sweden Central) versus a Global Standard deployment that routes inference across geographies, and whether Microsoft's human abuse-monitoring exemption is formally approved on your subscription ID.
- AWS Bedrock: Bedrock does not store prompts or use them to train base models, making it straightforward for VPC-centric reviews via AWS PrivateLink. However, enabling Cross-Region Inference Profiles (e.g., us.* or eu.*) can route inference across multiple AWS regions inside that geography—something regulated healthcare and financial buyers require you to disclose explicitly in your sub-processor table.

Audit Tip: Audit every LLM SDK key in production, pin regional inference endpoints in IaC, and list your exact model gateway routing rules alongside your sub-processor DPAs.

### 2. RAG Vector-DB Permission Leakage & Tenant Metadata Filtering

In Retrieval-Augmented Generation (RAG) applications, enterprise CISOs treat vector databases as a primary lateral-movement vector. Simply isolating Customer A and Customer B by a top-level tenant_id is necessary—but no longer sufficient. Security reviewers test two distinct failure modes:

Intra-Tenant ACL Bypass

If your indexer ingests Google Drive, Slack, or Confluence docs into a shared tenant namespace without storing document-level ACLs, an intern asking “summarize Q4 layoffs or executive comp” can retrieve HR chunks embedded from an executive folder.

Post-Filtering vs. Pre-Filtering

Retrieving top-K=20 nearest vectors globally and filtering ACLs in application memory leaks existence signals, degrades recall, and fails cleanly under high-cardinality permissions. Buyers expect native pre-retrieval metadata filtering (e.g., Postgres RLS or scoped Pinecone/Qdrant filters) executed inside the vector engine.

To pass RAG isolation checks without follow-up calls, document your namespace/RLS strategy, prove that every query resolves the caller's live Okta/RBAC group claims before similarity search runs, and specify your webhook/CDC SLA for purging embeddings when source permissions are revoked.

### 3. Human-in-the-Loop Contractual Clauses & Support Payload Access

“Human-in-the-loop” (HITL) carries two opposite meanings on an enterprise AI security review, and confusing them triggers immediate legal redlines:

- Customer-Side HITL (Required for Governance): Under EU AI Act Article 14 and enterprise risk policies, buyers want confirmation that high-impact AI outputs (automated security approvals, contract edits, code merges, HR scoring) cannot execute autonomously without an authenticated customer user reviewing cited evidence and approving the action.
- Vendor-Side HITL (Restricted by Contract): Buyers actively reject clauses allowing vendor engineers, QA annotators, or third-party data labelers to inspect raw customer prompts and completions to “evaluate quality” or “debug hallucinations.”

Your DPA and questionnaire responses must separate these cleanly: guarantee zero vendor human annotation or passive payload inspection, restrict support diagnostics strictly to customer-initiated opt-in sessions with time-bound JIT access, and enforce customer-controlled approval gates before AI agents commit downstream mutations. For how autonomous workflows balance speed with human sign-off, see our guide on AI agents for security questionnaires.

## Audit-Defensible Sample Wording by AI Control Domain

Use the model answer patterns below as a starting template—then replace bracketed endpoints, regions, and policy section numbers with your verified production facts so every claim matches your SOC 2 report and DPA.

### Zero Model Training & 0-Day Downstream ZDR

"Customer prompts, uploaded documents, embeddings, and generated completions are never used to train, fine-tune, or evaluate any foundation or shared models. All production inference runs via [AWS Bedrock us-east-1 / OpenAI Enterprise API with executed Zero Data Retention Addendum dated MM/YYYY], enforcing zero-day upstream prompt/completion retention and disabled abuse-monitoring log persistence."

### Sub-Processor Inventory & Regional Data Residency

"We utilize [Provider A (Region)] for primary inference and [Provider B (Region)] for embeddings, both bound by signed DPAs incorporating Standard Contractual Clauses where applicable. Production API gateways enforce pinned regional endpoints with fail-closed routing, preventing silent failover outside the customer's contracted US or EU region. No consumer AI tools are permitted for customer data."

### RAG Tenant Isolation & Pre-Retrieval ACLs

"Customer embeddings are logically isolated per tenant via [dedicated Pinecone namespaces / PostgreSQL Row-Level Security] encrypted with tenant-scoped KMS keys. Before any semantic vector search executes, the retrieval layer resolves the authenticated user's IdP/RBAC claims and applies pre-retrieval metadata filters so only authorized document chunks enter the LLM context window. Permission revocations sync within [X minutes]."

### Prompt Injection, DLP & Output Safety

"System instructions are strictly separated from untrusted user/document content using structured delimiters and input classification guardrails targeting OWASP LLM01 prompt injection. Outbound payloads pass through deterministic PII/secret scrubbing before inference. AI tool calls are constrained to least-privilege schemas with mandatory user confirmation before write operations, and outputs undergo schema validation and HTML sanitization."

### ISO/IEC 42001, EU AI Act & Human-in-the-Loop

"Our AI governance program operates under an AI Management System aligned with ISO/IEC 42001 and NIST AI RMF, covering formal AI system inventorying, pre-release hallucination/bias evaluations, and AI incident response runbooks. Per EU AI Act transparency controls, AI-assisted outputs are clearly labeled with verifiable source citations, and vendor personnel have zero default access to customer prompts without explicit, time-bound customer opt-in."

## Pre-Review AI Evidence Packet: 6 Artifacts to Stage Before Procurement Asks

Attaching primary evidence on day one eliminates 2–3 weeks of back-and-forth security calls. Stage these six documents inside your Trust Center or questionnaire knowledge base:
AI Data Flow & RAG Architecture Diagram showing PII stripping, regional LLM endpoints, and vector DB isolation.Signed Zero Data Retention (ZDR) Addenda or AWS/Azure enterprise configuration exports for every LLM sub-processor.AI Acceptable Use & Governance Policy mapped to ISO/IEC 42001 or NIST AI RMF control objectives.Updated Sub-Processor List detailing AI legal entities, model families, purposes, and processing regions.AI Red-Team / OWASP LLM Top 10 Test Summary covering prompt injection, ACL bypass, and output sanitization.Standard AI Customer DPA Addendum codifying zero training, deletion SLAs, and opt-in-only human support access.Review our own zero-training security posture See AI Notetaker security checklist
## Frequently Asked Questions

### What is an AI governance security questionnaire?

An AI governance security questionnaire is a specialized assessment sent by enterprise procurement and risk teams to evaluate how software vendors use Artificial Intelligence, machine learning models, and Large Language Models (LLMs). It verifies that customer data is not used for model training, inspects data retention by AI sub-processors, validates RAG tenant isolation, and evaluates compliance with ISO/IEC 42001 and the EU AI Act.

### What are the most critical questions asked on AI security reviews?

The top three critical questions are: (1) Are customer prompts, embeddings, or outputs ever used to train, fine-tune, or evaluate public or shared foundation models? (2) Which downstream LLM sub-processors (e.g., OpenAI Enterprise, Anthropic, Azure OpenAI, AWS Bedrock) are in scope, what regions process traffic, and do they enforce Zero Data Retention (ZDR)? and (3) How do RAG retrieval pipelines enforce document-level ACLs, prompt-injection defenses, and PII redaction?

### Does using OpenAI, Anthropic, or AWS Bedrock automatically satisfy enterprise ZDR requirements?

No. Standard API tiers often retain prompt/completion logs for 30 days for abuse monitoring unless an explicit Zero Data Retention (ZDR) addendum is executed or an opt-out configuration is verified. Similarly, AWS Bedrock cross-region inference profiles and Azure OpenAI global deployments can route prompts outside a customer's mandated residency boundary unless pinned to regional endpoints.

### How do enterprise CISOs test for RAG vector-database permission leakage?

CISOs check whether vector stores enforce tenant-level isolation (dedicated indexes, namespaces, or Postgres row-level security) AND document-level ACL metadata filtering prior to semantic retrieval. If embeddings are indexed without synchronized RBAC claims, a low-privilege user inside the same tenant can retrieve restricted executive or HR context through semantic search.

### How can vendors automate answers to AI security questionnaires?

Security Review Ready indexes your AI architecture diagrams, LLM zero-retention addenda, sub-processor DPAs, ISO 42001 policies, and SOC 2 reports to draft source-cited answers to incoming enterprise AI questionnaires without hallucinating controls.
Free 24-Hour Questionnaire Evaluation
### Need to answer enterprise AI security reviews faster?

Upload your AI architecture documentation, ZDR addenda, and SOC 2 reports. We return 100% source-cited draft answers in under 24 hours.
Start Free Questionnaire Pilot100% Verified CitationsZero Public AI TrainingNo Credit Card Required
