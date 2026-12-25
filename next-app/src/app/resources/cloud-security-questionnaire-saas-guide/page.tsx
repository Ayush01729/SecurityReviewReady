import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  Cloud,
  ShieldCheck,
  CheckCircle2,
  Database,
  Lock,
  HelpCircle,
  Server,
  Globe,
  FileCode2,
  KeyRound,
  ArrowRight,
  Network,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Cloud Security Questionnaire: SaaS Guide [2027]",
  description:
    "Pass any cloud security questionnaire fast. Covers AWS/GCP multi-tenancy, KMS encryption, data residency, IAM controls, and 15 sample answers.",
  alternates: {
    canonical: "/resources/cloud-security-questionnaire-saas-guide",
  },
  openGraph: {
    title: "Cloud Security Questionnaire: SaaS Guide [2027]",
    description:
      "Pass any cloud security questionnaire fast. Covers AWS/GCP multi-tenancy, KMS encryption, data residency, IAM controls, and 15 sample answers.",
    url: "https://securityreviewready.com/resources/cloud-security-questionnaire-saas-guide",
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
      name: "Cloud Security Questionnaire: SaaS Guide",
      item: "https://securityreviewready.com/resources/cloud-security-questionnaire-saas-guide",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://securityreviewready.com/resources/cloud-security-questionnaire-saas-guide#article",
  headline: "Cloud Security Questionnaire: SaaS Guide [2027]",
  description:
    "Pass any cloud security questionnaire fast. Covers AWS/GCP multi-tenancy, KMS encryption, data residency, IAM controls, and 15 sample answers.",
  datePublished: "2026-11-27T00:00:00Z",
  dateModified: "2026-12-26T00:00:00Z",
  author: { "@type": "Person", name: "Security Review Ready Team" },
  publisher: { "@type": "Organization", name: "Security Review Ready", url: "https://securityreviewready.com" },
  wordCount: 2450,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a cloud security questionnaire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A cloud security questionnaire is a technical evaluation document that enterprise procurement and IT security teams send to prospective SaaS vendors to verify how their cloud infrastructure (AWS, GCP, Azure), data storage, tenant isolation, and identity management protect customer data before production onboarding.",
      },
    },
    {
      "@type": "Question",
      name: "What are the most common questions on a SaaS cloud security questionnaire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most cloud security questionnaires focus on five areas: (1) Multi-tenant data isolation (logical row-level security vs. physical separation), (2) Encryption in transit (TLS 1.2/1.3) and at rest (AES-256 via KMS or customer-managed keys), (3) Geographic data residency and backup locations, (4) Identity governance (SSO, hardware MFA, OIDC workload federation), and (5) Continuous vulnerability scanning, penetration testing, and 24-to-72-hour breach notification SLAs.",
      },
    },
    {
      "@type": "Question",
      name: "Is a SOC 2 Type II report enough to pass a cloud security questionnaire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually not by itself. While a SOC 2 Type II report proves operational compliance over an audit window, enterprise cloud architects still ask implementation-level questions about VPC topology, KMS key rotation, Terraform drift detection, and regional data pinning. Pairing SOC 2 controls with sanitized Infrastructure-as-Code (IaC) evidence and CSA CAIQ v4 mappings clears technical review much faster.",
      },
    },
    {
      "@type": "Question",
      name: "How should a multi-tenant startup answer questions about single-tenant deployment or BYOK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "State clearly that the standard SaaS platform uses logical multi-tenant isolation rather than overclaiming single-tenancy. Document your compensating controls, such as tenant-scoped JWT claims, PostgreSQL Row-Level Security (RLS), and per-tenant KMS encryption contexts, and clarify whether dedicated VPC deployment or Customer-Managed Keys (CMK/BYOK) are available on an enterprise tier.",
      },
    },
    {
      "@type": "Question",
      name: "How can SaaS vendors answer cloud security questionnaires faster?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Centralize your cloud architecture specs, AWS/GCP shared responsibility matrices, sanitized Terraform configurations, and SOC 2 Type II reports in Security Review Ready. The platform maps incoming CAIQ or custom cloud workbook rows to verified evidence and generates source-cited draft answers in under 24 hours.",
      },
    },
  ],
};

const cloudQaRows = [
  {
    domain: "Multi-Tenant Isolation",
    question: "How is customer data logically or physically isolated from other tenants in your cloud environment?",
    answer:
      "All customer data is logically isolated using mandatory tenant_id scoping enforced at the API authorization middleware and database layer via PostgreSQL Row-Level Security (RLS). Object storage uses tenant-prefixed S3/GCS paths paired with scoped IAM session policies so cross-tenant reads fail closed.",
    evidence: "Architecture Diagram v3.2; RLS Migration Policy; SOC 2 CC6.1",
  },
  {
    domain: "Dedicated Tenancy",
    question: "Do you offer single-tenant cloud deployments or dedicated database instances?",
    answer:
      "Our default SaaS tier operates on logically isolated multi-tenant infrastructure in AWS us-east-1. For regulated enterprise accounts, we offer single-tenant data-plane deployment (dedicated RDS instance, isolated S3 bucket, and optional AWS PrivateLink) on an Enterprise agreement.",
    evidence: "Enterprise Deployment Spec; Terraform VPC Module; CAIQ IVS-04",
  },
  {
    domain: "Encryption at Rest",
    question: "What encryption standard and key management service protect customer data at rest?",
    answer:
      "All databases, block volumes, snapshots, and object buckets are encrypted at rest using AES-256-GCM managed through AWS KMS (or GCP Cloud KMS) backed by FIPS 140-3 Level 3 HSMs. Data encryption keys (DEKs) are rotated automatically on an annual schedule.",
    evidence: "Terraform aws_kms_key Config; AWS Config Encrypted-Volumes Rule; SOC 2 CC6.7",
  },
  {
    domain: "BYOK / CMK",
    question: "Can customers bring their own encryption keys (BYOK) or revoke key access?",
    answer:
      "Standard plans use vendor-managed AWS KMS keys with envelope encryption. Enterprise tier customers can enable Customer-Managed Keys (CMK/BYOK) via cross-account KMS key policies, enabling instant cryptographic revocation directly from the customer's AWS account.",
    evidence: "KMS Cross-Account Key Policy; BYOK Runbook; CAIQ CEK-03",
  },
  {
    domain: "Encryption in Transit",
    question: "How is data encrypted in transit across public endpoints and internal microservices?",
    answer:
      "All external traffic requires TLS 1.2 or TLS 1.3 with AEAD cipher suites (ECDHE-RSA/ECDSA) and HSTS enforced at the load balancer; legacy TLS 1.0/1.1 is disabled. Internal service-to-service traffic inside the Kubernetes cluster uses mutual TLS (mTLS) via service mesh.",
    evidence: "ALB Listener Policy (Terraform); SSL Labs Grade A+ Scan; SOC 2 CC6.7",
  },
  {
    domain: "Human IAM & MFA",
    question: "How do you govern administrative access to production cloud accounts and enforce MFA?",
    answer:
      "Direct root account usage is disabled and monitored via CloudTrail alarms. Engineers authenticate through Okta SAML SSO with mandatory FIDO2/WebAuthn hardware MFA and receive time-bound (4-hour) least-privilege IAM roles via AWS IAM Identity Center.",
    evidence: "Okta MFA Policy Export; IAM Identity Center Permission Sets; SOC 2 CC6.2",
  },
  {
    domain: "Workload & CI/CD IAM",
    question: "Do your CI/CD pipelines or application workloads rely on long-lived static cloud credentials?",
    answer:
      "No. GitHub Actions deployment workflows authenticate to AWS/GCP exclusively via OIDC federation using short-lived STS tokens scoped to specific repository branches. Kubernetes pods assume dedicated IAM roles via IRSA (IAM Roles for Service Accounts) with zero static access keys.",
    evidence: "GitHub OIDC Trust Policy; EKS IRSA Manifests; CAIQ IAM-09",
  },
  {
    domain: "VPC Segmentation",
    question: "How is your cloud network segmented between public ingress, application compute, and data stores?",
    answer:
      "Production runs in an isolated VPC with public subnets restricted to managed load balancers and NAT gateways. Application containers run in private subnets, and relational databases and caches reside in isolated database subnets with zero public IP addresses and explicit Security Group allowlists.",
    evidence: "Terraform VPC CIDR & Route Tables; AWS Security Hub Report; CAIQ IVS-07",
  },
  {
    domain: "WAF & DDoS",
    question: "What controls protect cloud APIs against Layer 7 attacks and volumetric DDoS?",
    answer:
      "Public endpoints sit behind AWS WAF and AWS Shield (or Cloudflare/GCP Cloud Armor) enforcing OWASP Core Rule Set filtering, per-IP and per-tenant rate limiting, bot mitigation, and automated L3/L4 DDoS absorption.",
    evidence: "WAF Managed Rule Group Terraform; DDoS Runbook; SOC 2 CC6.6",
  },
  {
    domain: "Container Scanning",
    question: "How are container images and cloud dependencies scanned before production deployment?",
    answer:
      "Every pull request and container build is scanned with Trivy and Snyk in CI/CD, plus continuous runtime scanning in AWS ECR. Builds containing Critical or High CVEs with available fixes are automatically blocked from merging or deploying.",
    evidence: "CI Pipeline Gate YAML; ECR Enhanced Scanning Export; SOC 2 CC7.1",
  },
  {
    domain: "Secrets Management",
    question: "Where are API tokens, database credentials, and signing keys stored and rotated?",
    answer:
      "Application secrets are stored encrypted in AWS Secrets Manager (or GCP Secret Manager) and injected into memory at runtime, never committed to Git or baked into container images. Database credentials rotate automatically every 30 days, and pre-commit secret scanning blocks accidental leaks.",
    evidence: "Secrets Manager Rotation Config; GitHub Secret Scanning Log; CAIQ CEK-02",
  },
  {
    domain: "US / EU Data Residency",
    question: "Can you guarantee customer data remains pinned inside US or EU cloud regions?",
    answer:
      "Yes. Customers select either our US (AWS us-east-1) or EU (AWS eu-central-1, Frankfurt) data plane at provisioning. Database instances, object buckets, search indexes, and automated snapshots are locked to that region via AWS Organizations Service Control Policies (SCPs) denying cross-region replication.",
    evidence: "AWS SCP Region-Lock Policy; Sub-processor Regional Matrix; GDPR SCCs",
  },
  {
    domain: "Logging & Drift",
    question: "How do you detect unauthorized cloud configuration changes or suspicious API activity?",
    answer:
      "AWS CloudTrail, VPC Flow Logs, and Kubernetes audit logs stream to an immutable, WORM-locked central logging account monitored by AWS GuardDuty and our SIEM. Terraform drift detection runs daily to alert on out-of-band console modifications.",
    evidence: "CloudTrail Multi-Region Config; GuardDuty Alerting SLA; SOC 2 CC7.2",
  },
  {
    domain: "Backups & Deletion",
    question: "What are your cloud backup schedules, RPO/RTO targets, and tenant data deletion guarantees?",
    answer:
      "Production databases take automated encrypted snapshots every 24 hours with continuous point-in-time recovery (PITR) logs retained for 35 days (RPO <= 15 minutes, RTO <= 4 hours). Upon contract termination, tenant records are purged from active stores within 30 days and aged out of immutable backups within 35 days.",
    evidence: "RDS Backup Retention Terraform; DR Tabletop Test Log; SOC 2 A1.2",
  },
  {
    domain: "Incident Notification",
    question: "What is your contractual SLA for notifying enterprise customers of a cloud security incident?",
    answer:
      "Our security incident response plan mandates customer notification within 48 hours of confirming unauthorized access to customer data (and within 72 hours for GDPR supervisory obligations), accompanied by root-cause timelines and affected-scope telemetry.",
    evidence: "Incident Response Plan v4.1; MSA Security Addendum; CAIQ SEF-04",
  },
];

export default function CloudSecurityQuestionnairePage() {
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
            <span className="text-[#074E34] font-medium">Cloud Security Questionnaire</span>
          </nav>

          {/* Hero / Intro */}
          <header className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <Cloud className="w-3.5 h-3.5" />
              Cloud Architecture &amp; CAIQ Playbook · 2027 Edition
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-4 leading-tight">
              Cloud Security Questionnaire: SaaS Guide for Enterprise Reviews (2027)
            </h1>
            <p className="text-[#1A1C19] text-base sm:text-lg max-w-3xl leading-relaxed mb-4">
              A cloud security questionnaire evaluates how a SaaS vendor secures cloud infrastructure (AWS, GCP, Azure) across multi-tenant data isolation, cryptography/KMS key management, IAM least privilege, vulnerability scanning, and data residency before production onboarding.
            </p>
            <p className="text-[#566155] text-base max-w-3xl leading-relaxed mb-6">
              Enterprise IT buyers pair cloud security questionnaires with CSA CAIQ v4 controls and Shared Responsibility proof. Below are the 5 cloud architecture domains buyers audit, 15 sample cloud Q&amp;As, and how to cite AWS/GCP + SOC 2 controls accurately.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#566155]">
              <span>By Security Review Ready Team</span>
              <span>•</span>
              <span>Updated December 26, 2026</span>
              <span>•</span>
              <span>Covers AWS, GCP, Azure &amp; CSA CAIQ v4</span>
            </div>
          </header>

          {/* Figure 1 */}
          <ArticleVisual
            src="/images/cloud-shared-responsibility-matrix.svg"
            width={1040}
            height={375}
            alt="Cloud Shared Responsibility Matrix comparing AWS/GCP infrastructure controls vs SaaS application controls"
            caption="Figure 1: Correctly documenting AWS/GCP physical security inheritance vs SaaS IAM and KMS responsibilities."
          />

          {/* Section 1: 5 Core Domains */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              5 Cloud Architecture Domains Enterprise Buyers Audit
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-6">
              Unlike general corporate risk reviews, a cloud security questionnaire inspects the exact runtime boundaries of your production workloads. Security architects typically cross-reference your answers against your{" "}
              <Link href="/resources/soc-2-security-questionnaire" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                SOC 2 security questionnaire evidence
              </Link>{" "}
              and the{" "}
              <Link href="/resources/caiq-v4-guide" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                CSA CAIQ v4 framework
              </Link>{" "}
              to confirm where hyperscaler responsibility ends and your SaaS engineering team&apos;s controls begin.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  title: "1. Multi-Tenant Data Isolation",
                  desc: "How customer records, object blobs, and vector embeddings stay segregated inside shared compute and storage. Buyers audit Row-Level Security (RLS), tenant-scoped authorization checks, and IAM prefix policies that prevent cross-tenant lateral reads.",
                  icon: <Server className="w-5 h-5 text-[#28664A]" />,
                },
                {
                  title: "2. Cryptography & KMS Key Management",
                  desc: "Verification of TLS 1.2/1.3 enforcement for public and internal traffic alongside AES-256-GCM encryption at rest. Security teams also probe KMS envelope encryption, key rotation cadence, and whether Customer-Managed Keys (BYOK/CMK) are supported.",
                  icon: <Lock className="w-5 h-5 text-[#28664A]" />,
                },
                {
                  title: "3. Identity, Access Governance & Workload IAM",
                  desc: "Controls covering SAML/OIDC SSO, hardware FIDO2 MFA, ephemeral privilege elevation for SREs, and automated offboarding. Modern reviewers equally scrutinize non-human identities, expect questions on IRSA, GitHub OIDC, and zero static AWS keys.",
                  icon: <ShieldCheck className="w-5 h-5 text-[#28664A]" />,
                },
                {
                  title: "4. VPC Segmentation & Vulnerability Management",
                  desc: "Proof that databases and internal APIs sit in private subnets without public IPs, shielded by WAF rules and strict Security Groups. Buyers also inspect CI/CD container scanning gates (Trivy/Snyk), SAST, and annual gray-box penetration tests.",
                  icon: <Network className="w-5 h-5 text-[#28664A]" />,
                },
              ].map((domain, idx) => (
                <div key={idx} className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    {domain.icon}
                    <h3 className="font-semibold text-[#1A1C19] text-sm">{domain.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">{domain.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-5 h-5 text-[#28664A]" />
                <h3 className="font-semibold text-[#1A1C19] text-sm">
                  5. Cloud Data Residency, Backups &amp; Incident Telemetry
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                Regional pinning guarantees (US vs. EU cloud regions), immutable backup retention, tested RPO/RTO recovery metrics, and WORM-locked CloudTrail/SIEM telemetry. Buyers want clear contractual commitments covering data deletion timelines (typically 30 days post-termination) and 24-to-72-hour breach notification SLAs.
              </p>
            </div>
          </section>

          {/* Section 2: 15-Row Cloud Security Questionnaire Q&A Table */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              15 Sample Cloud Security Questionnaire Answers (With Evidence Citations)
            </h2>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Generic answers like &ldquo;Encrypted in AWS&rdquo; or &ldquo;Handled by Google Cloud&rdquo; trigger immediate follow-up rounds. Use the 15 practitioner-grade model answers below to document exact implementation mechanisms and attach verifiable artifacts. If your buyer accepts standardized cloud workbooks, start from our{" "}
              <Link href="/resources/templates/caiq-v4-excel-template" className="text-[#074E34] underline underline-offset-2 font-medium hover:text-[#28664A]">
                CAIQ v4 Excel template across 261 CCM controls
              </Link>{" "}
              to pre-map your architecture answers.
            </p>

            <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white shadow-sm">
              <table className="w-full border-collapse min-w-[780px]">
                <thead>
                  <tr>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[15%]">
                      Domain
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[25%]">
                      Question
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[42%]">
                      Model SaaS Answer
                    </th>
                    <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-[18%]">
                      Evidence Reference
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cloudQaRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FAF9F6]/70 transition-colors">
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-semibold">
                        {row.domain}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top">
                        {row.question}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                        {row.answer}
                      </td>
                      <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-mono text-xs text-[#566155]">
                        {row.evidence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Figure 2 */}
          <ArticleVisual
            src="/images/srr-parallel-pipeline.png"
            width={2384}
            height={1458}
            alt="Security Review Ready indexing AWS architecture specs, Terraform policies, and SOC 2 evidence together"
            caption="Figure 2: Combining cloud architecture documentation and SOC 2 controls to answer CAIQ and custom cloud sheets."
          />

          {/* Angle 1: Single-tenant / BYOK honesty */}
          <section className="mb-14">
            <div className="flex items-center gap-2.5 mb-3">
              <KeyRound className="w-5 h-5 text-[#074E34]" />
              <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
                1. Answering &ldquo;Do You Support Single-Tenant or BYOK?&rdquo; Honestly as a Multi-Tenant Startup
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Early- and growth-stage B2B SaaS teams frequently fail enterprise technical diligence not because their architecture is insecure, but because a sales-assisted answer claims &ldquo;Yes&rdquo; to single-tenant isolation or Bring Your Own Key (BYOK) without having the Terraform automation or KMS key-policy plumbing in production. When a solutions architect follows up for proof during a live review call, contradicting a signed spreadsheet stalls the deal for weeks.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              Enterprise InfoSec teams routinely approve well-architected multi-tenant SaaS platforms when compensating controls are stated clearly and accurately:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-5">
              <div className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-2">
                  Proving Strong Multi-Tenant Isolation
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#566155]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                    <span>
                      Cite database-enforced isolation (e.g. PostgreSQL Row-Level Security bound to session variables set from verified JWT claims) rather than application-level <code className="font-mono text-xs bg-[#FAF9F6] px-1 py-0.5 rounded border border-[#E7E5DE]">WHERE tenant_id = ?</code> filters alone.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                    <span>
                      Document automated integration tests in CI that attempt cross-tenant IDOR reads on every pull request.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                    <span>
                      Explain tenant-scoped object prefixes in S3/GCS and separate Redis keyspaces or cache namespaces so cached payloads never bleed across organizations.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-2">
                  Clarifying KMS vs. True BYOK / Dedicated VPC
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#566155]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                    <span>
                      If you use vendor-managed AWS/GCP KMS keys, say so explicitly and highlight envelope encryption with per-tenant KMS Encryption Contexts (<code className="font-mono text-xs bg-[#FAF9F6] px-1 py-0.5 rounded border border-[#E7E5DE]">aws:kms:EncryptionContext</code>).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                    <span>
                      Distinguish between <strong>BYOK / CMK</strong> (customer controls the AWS KMS key policy and can revoke decryption) and <strong>HYOK</strong> (key never leaves customer HSM), most SaaS apps only support CMK.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0 mt-0.5" />
                    <span>
                      If single-tenant deployment is roadmap-only or requires an Enterprise ACV minimum, state that transparently as a scoped commercial option rather than a baseline feature.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Angle 2: Citing Terraform/IaC alongside SOC 2 */}
          <section className="mb-14">
            <div className="flex items-center gap-2.5 mb-3">
              <FileCode2 className="w-5 h-5 text-[#074E34]" />
              <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
                2. Citing Terraform &amp; IaC Evidence Alongside Your SOC 2 Report
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              A common bottleneck in cloud vendor assessments is relying exclusively on a{" "}
              <Link href="/resources/soc-2-security-questionnaire" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                SOC 2 Type II report
              </Link>{" "}
              to answer infrastructure questions. While SOC 2 attests that change management and logical access controls operated over a prior 6-to-12-month period, its Trust Services Criteria (such as CC6.1 or CC6.7) intentionally omit cloud-specific configuration parameters. A CISO reviewing a cloud questionnaire still needs to know your exact KMS rotation state, whether public S3 ACLs are blocked at the AWS account level, and how Kubernetes pods obtain IAM permissions.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-5">
              Pairing your SOC 2 control citations with sanitized Infrastructure-as-Code (Terraform, Pulumi, OpenTofu) and cloud posture exports turns subjective claims into machine-verifiable evidence:
            </p>

            <div className="bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm mb-5">
              <h3 className="font-semibold text-[#1A1C19] text-sm mb-3">
                High-Signal IaC &amp; Cloud Posture Artifacts to Index in Your Knowledge Base
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm text-[#566155]">
                <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                  <p className="font-semibold text-[#1A1C19] mb-1">KMS &amp; Storage Encryption (CC6.7 / CEK-03)</p>
                  <p>
                    Reference Terraform <code className="font-mono text-xs">aws_kms_key</code> with{" "}
                    <code className="font-mono text-xs">enable_key_rotation = true</code> and{" "}
                    <code className="font-mono text-xs">aws_s3_bucket_public_access_block</code> with all four public-block flags set to <code className="font-mono text-xs">true</code>.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                  <p className="font-semibold text-[#1A1C19] mb-1">Database Network Isolation (CC6.6 / IVS-07)</p>
                  <p>
                    Cite <code className="font-mono text-xs">aws_db_instance</code> attributes:{" "}
                    <code className="font-mono text-xs">publicly_accessible = false</code>,{" "}
                    <code className="font-mono text-xs">storage_encrypted = true</code>, and private <code className="font-mono text-xs">db_subnet_group_name</code> bindings.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                  <p className="font-semibold text-[#1A1C19] mb-1">Passwordless CI/CD &amp; Workload IAM (CC6.2 / IAM-09)</p>
                  <p>
                    Point to GitHub Actions <code className="font-mono text-xs">id-token: write</code> OIDC trust policies and EKS IRSA annotations, proving zero static IAM user keys exist in CI secrets.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#FAF9F6] border border-[#E7E5DE]">
                  <p className="font-semibold text-[#1A1C19] mb-1">Policy-as-Code &amp; Drift Checks (CC7.1 / CCC-04)</p>
                  <p>
                    Include <code className="font-mono text-xs">tfsec</code>, <code className="font-mono text-xs">Checkov</code>, or OPA Conftest CI gate definitions plus AWS Config conformance pack pass rates.
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs text-[#566155] leading-relaxed">
                <strong>Operational hygiene tip:</strong> Always sanitize AWS account IDs, internal ARNs, private VPC CIDR blocks, and internal repository names when exporting IaC snippets or posture screenshots for external buyers. Keeping pre-redacted architecture briefs alongside your{" "}
                <Link href="/resources/caiq-v4-guide" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                  CAIQ v4 control library
                </Link>{" "}
                prevents accidental reconnaissance disclosure.
              </p>
            </div>
          </section>

          {/* Angle 3: US vs EU Data Residency */}
          <section className="mb-14">
            <div className="flex items-center gap-2.5 mb-3">
              <Database className="w-5 h-5 text-[#074E34]" />
              <h2 className="font-sans text-2xl font-semibold text-[#1A1C19]">
                3. US vs. EU Cloud Data Residency &amp; Cross-Border Transfer Answers
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              European and regulated North American buyers treat &ldquo;Where is our data hosted?&rdquo; as a multi-part technical and legal question. Answering simply &ldquo;AWS EU-Central-1&rdquo; is no longer sufficient if application logs, LLM inference calls, CDN caches, or customer support tickets replicate back to a US control plane.
            </p>
            <p className="text-sm sm:text-base text-[#566155] leading-relaxed mb-4">
              To pass GDPR and enterprise cross-border data transfer audits cleanly, structure your cloud residency answers around three explicit layers:
            </p>
            <div className="space-y-4">
              <div className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-1.5">
                  Layer A: Data-Plane Pinning (Primary Stores, Search, AI &amp; Backups)
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Specify exact cloud regions for every stateful component, for example, AWS <code className="font-mono text-xs">us-east-1</code> / <code className="font-mono text-xs">us-west-2</code> for US workspaces and <code className="font-mono text-xs">eu-central-1</code> (Frankfurt) or GCP <code className="font-mono text-xs">europe-west3</code> for EU workspaces. Explicitly confirm that automated RDS snapshots, S3/GCS replicas, search indexes, and regional AI/LLM endpoints remain restricted to the selected region via AWS Organizations Service Control Policies (SCPs) or GCP Organization Policy constraints.
                </p>
              </div>
              <div className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-1.5">
                  Layer B: Control-Plane Metadata &amp; Telemetry Boundaries
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  Be transparent about what stays in a global control plane (such as workspace routing IDs, billing contacts, or SSO SAML issuer metadata) versus tenant content. Confirm that PII and customer payloads are scrubbed from centralized APM traces and error tracking tools (Datadog, Sentry) before cross-region telemetry ingestion.
                </p>
              </div>
              <div className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                <h3 className="font-semibold text-[#1A1C19] text-sm mb-1.5">
                  Layer C: Remote Support Access &amp; Legal Transfer Mechanisms
                </h3>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed">
                  EU buyers almost always ask whether US-based engineers can view EU production databases during an outage. Document your break-glass access workflow (customer approval or ticket-linked JIT session via Teleport/IAM Identity Center, full session recording, and zero local data downloads) alongside your legal transfer posture: executed Standard Contractual Clauses (SCCs), UK International Data Transfer Addendum, EU-U.S. Data Privacy Framework (DPF) certification if applicable, and an up-to-date regional sub-processor list.
                </p>
              </div>
            </div>
          </section>

          {/* Pre-Submission Checklist */}
          <section className="bg-[#EBF3EF]/60 border border-[#C2DDD0] rounded-xl p-6 sm:p-8 mb-14">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-4">
              Pre-Submission Cloud Questionnaire Verification Checklist
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-5">
              Before returning a completed cloud workbook or{" "}
              <Link href="/resources/templates/caiq-v4-excel-template" className="text-[#074E34] font-medium underline underline-offset-2 hover:text-[#28664A]">
                CAIQ v4 spreadsheet
              </Link>{" "}
              to a prospective enterprise buyer, verify these six consistency checks across engineering and GRC:
            </p>
            <div className="grid sm:grid-cols-2 gap-3.5 text-sm text-[#1A1C19]">
              {[
                "Every control claim maps to a named artifact (SOC 2 section, Terraform module, or AWS Config rule), never leave unsupported 'Yes' cells.",
                "Multi-tenant vs. single-tenant wording matches your Master Services Agreement (MSA) and Trust Center disclosures.",
                "TLS versions, KMS rotation intervals, and backup RPO/RTO numbers match actual production settings.",
                "EU/US sub-processor regions align with your Data Processing Addendum (DPA) and privacy notice.",
                "All AWS account IDs, ARNs, and internal hostnames are redacted from attached architecture diagrams.",
                "Breach notification SLAs (24h, 48h, or 72h) match your legal security addendum word-for-word.",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-white/90 border border-[#E7E5DE] rounded-lg p-3.5">
                  <CheckCircle2 className="w-4 h-4 text-[#074E34] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#1A1C19] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium">
              <Link href="/how-it-works" className="inline-flex items-center gap-1.5 text-[#074E34] hover:text-[#28664A]">
                See how evidence-cited automation works <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/security" className="inline-flex items-center gap-1.5 text-[#074E34] hover:text-[#28664A]">
                Review our security &amp; zero-retention architecture <ArrowRight className="w-3.5 h-3.5" />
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
            source="Cloud Security Questionnaire Guide"
            heading="Automate your next SaaS cloud security review in 24 hours"
            description="Upload your AWS/GCP architecture documentation, sanitized Terraform policies, and SOC 2 report. We return 100% source-cited draft answers for your review, completely free."
            buttonText="Start Free Questionnaire Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
