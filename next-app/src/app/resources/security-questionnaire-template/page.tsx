import type { Metadata } from "next";
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InlineCta } from "@/components/InlineCta";
import { ArticleVisual } from "@/components/ArticleVisual";
import {
  FileSpreadsheet,
  HelpCircle,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Security Questionnaire Template: 60 Free Qs [2027]",
  description:
    "Copy or use our free 60-question security questionnaire template covering access, encryption, IR, and SOC 2 evidence across 8 core risk domains.",
  alternates: {
    canonical: "/resources/security-questionnaire-template",
  },
  openGraph: {
    title: "Security Questionnaire Template: 60 Free Qs [2027]",
    description:
      "Copy or use our free 60-question security questionnaire template covering access, encryption, IR, and SOC 2 evidence across 8 core risk domains.",
    url: "https://securityreviewready.com/resources/security-questionnaire-template",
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
      name: "Security Questionnaire Template",
      item: "https://securityreviewready.com/resources/security-questionnaire-template",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://securityreviewready.com/resources/security-questionnaire-template#article",
  headline: "Security Questionnaire Template: 60 Free Qs [2027]",
  description:
    "Copy or use our free 60-question security questionnaire template covering access, encryption, IR, and SOC 2 evidence across 8 core risk domains.",
  datePublished: "2026-11-27T00:00:00Z",
  dateModified: "2026-12-26T00:00:00Z",
  author: { "@type": "Person", name: "Security Review Ready Team" },
  publisher: { "@type": "Organization", name: "Security Review Ready", url: "https://securityreviewready.com" },
  wordCount: 3150,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is included in this security questionnaire template?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This security questionnaire template includes 60 standardized vendor assessment questions across 8 core security domains: Governance (GOV-01 to GOV-08), Access Control (IAM-01 to IAM-08), Encryption (ENC-01 to ENC-07), Network and AppSec (NET-01 to NET-08), Incident Response (IR-01 to IR-07), Business Continuity (BCP-01 to BCP-07), Sub-processors (SUB-01 to SUB-07), and Compliance (CMP-01 to CMP-08).",
      },
    },
    {
      "@type": "Question",
      name: "How should vendors answer and submit evidence for this template?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Vendors should pair every control response with an explicit evidence citation, such as a SOC 2 Type II report section, ISO 27001 Statement of Applicability, Pen Test Executive Summary, or DPA Sub-processor Schedule, rather than relying on unverified Yes/No answers.",
      },
    },
    {
      "@type": "Question",
      name: "Why avoid Excel macros in vendor security questionnaire templates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Excel .xlsm macros and hidden conditional-formatting scoring tabs frequently break when vendors open files in Google Sheets, when email gateways quarantine macro-enabled workbooks, or when procurement pastes responses into a GRC tool. Flat text status tokens keep formulas intact.",
      },
    },
    {
      "@type": "Question",
      name: "Is this 60-question template compatible with CAIQ, SIG Lite, and SOC 2?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every row maps to common controls in SOC 2 Trust Services Criteria, ISO/IEC 27001:2022 Annex A, CSA CAIQ v4, and Shared Assessments SIG Lite, making it easy to cross-reference pre-existing audit artifacts.",
      },
    },
  ],
};

interface QuestionnaireRow {
  id: string;
  question: string;
  evidence: string;
}

interface DomainSection {
  id: string;
  title: string;
  range: string;
  summary: string;
  rows: QuestionnaireRow[];
}

const DOMAIN_SECTIONS: DomainSection[] = [
  {
    id: "governance",
    title: "1. Information Security Governance",
    range: "GOV-01 to GOV-08",
    summary:
      "Verifies executive ownership, formal policy maintenance, workforce vetting, and security awareness cadences.",
    rows: [
      {
        id: "GOV-01",
        question:
          "Does the organization maintain a documented Information Security Policy approved by executive leadership and reviewed at least annually?",
        evidence:
          "Information Security Policy header/changelog; pass if reviewed within the last 12 months with named executive sign-off.",
      },
      {
        id: "GOV-02",
        question:
          "Is there a designated security leader (CISO, VP of Security, or Head of Security) accountable for the third-party and internal risk program?",
        evidence:
          "Org chart or Security Governance Charter; pass if a named role holds direct reporting authority to executive leadership.",
      },
      {
        id: "GOV-03",
        question:
          "Are background checks (criminal, identity, and employment verification) completed prior to granting employees or contractors access to production systems?",
        evidence:
          "HR Onboarding SOP & SOC 2 CC1.4 control description; pass if 100% pre-hire screening is enforced before credential issuance.",
      },
      {
        id: "GOV-04",
        question:
          "Do all employees and contractors complete mandatory security and privacy awareness training upon hire and annually thereafter?",
        evidence:
          "LMS completion report (>=95% completion) or training curriculum outline; pass if annual tracking and enforcement exist.",
      },
      {
        id: "GOV-05",
        question:
          "Are engineers with production or repository access required to complete role-specific secure coding training (e.g. OWASP Top 10) annually?",
        evidence:
          "Engineering secure-SDLC training log; pass if annual secure coding modules are tracked for all committers.",
      },
      {
        id: "GOV-06",
        question:
          "Does the organization operate a formal risk assessment process at least annually to identify, score, and remediate technical and operational risks?",
        evidence:
          "Risk Register summary or Annual Risk Assessment sign-off; pass if risks have owners, severity scores, and target dates.",
      },
      {
        id: "GOV-07",
        question:
          "Are all personnel bound by written confidentiality agreements and an Acceptable Use Policy (AUP) prior to accessing customer data?",
        evidence:
          "NDA / Confidentiality clause reference and AUP attestation log; pass if signed during onboarding.",
      },
      {
        id: "GOV-08",
        question:
          "Does the organization maintain cyber liability and technology errors & omissions (E&O) insurance with coverage limits aligned to contract terms?",
        evidence:
          "Certificate of Insurance (COI) showing active policy dates and aggregate cyber coverage limits.",
      },
    ],
  },
  {
    id: "iam",
    title: "2. Access Control & Identity Management",
    range: "IAM-01 to IAM-08",
    summary:
      "Evaluates authentication strength, SSO/SAML enforcement, least privilege, and offboarding SLAs across workforce and customer tenants.",
    rows: [
      {
        id: "IAM-01",
        question:
          "Is phishing-resistant or hardware/app-based Multi-Factor Authentication (MFA) mandatory for all employees accessing corporate email, IdP, source code, and cloud infrastructure?",
        evidence:
          "IdP policy screenshot (Okta/Entra/Google Workspace) showing MFA enforced without SMS fallback for privileged access.",
      },
      {
        id: "IAM-02",
        question:
          "Does the product support enterprise Single Sign-On (SAML 2.0 or OIDC) and SCIM provisioning for customer user lifecycle management?",
        evidence:
          "Product SSO/SCIM documentation or admin portal configuration guide; verify whether SSO is gated behind enterprise tiers.",
      },
      {
        id: "IAM-03",
        question:
          "Is production infrastructure access restricted strictly via Role-Based Access Control (RBAC), least privilege, and short-lived just-in-time (JIT) elevation?",
        evidence:
          "Cloud IAM policy architecture & PAM/JIT workflow description; fail if shared root or standing admin keys are used.",
      },
      {
        id: "IAM-04",
        question:
          "How quickly is system and cloud access revoked when an employee or contractor is terminated or changes roles?",
        evidence:
          "Offboarding runbook & SOC 2 CC6.2 sampling; pass if involuntary terminations revoke IdP access immediately (<1 hour, max 24 hours).",
      },
      {
        id: "IAM-05",
        question:
          "Are user access reviews performed at least quarterly for privileged production accounts, databases, and critical SaaS repositories?",
        evidence:
          "Redacted quarterly access review ticket or attestation sign-off showing manager approval and orphan removal.",
      },
      {
        id: "IAM-06",
        question:
          "Are shared, generic, or hardcoded service accounts prohibited across interactive logins and production workloads?",
        evidence:
          "Access Control Policy § Account Management & secrets manager architecture (AWS Secrets Manager/Vault).",
      },
      {
        id: "IAM-07",
        question:
          "Do password policies enforce minimum length (>=12 characters), complexity/breached-password checks, and automatic session lockouts?",
        evidence:
          "IdP password policy settings & application session timeout config (e.g. 15–30 min idle timeout for admin consoles).",
      },
      {
        id: "IAM-08",
        question:
          "Are customer support engineers prohibited from accessing live customer data without explicit customer consent or a time-bound, audited break-glass ticket?",
        evidence:
          "Support impersonation policy & audit log schema recording actor, ticket ID, timestamp, and reason.",
      },
    ],
  },
  {
    id: "encryption",
    title: "3. Data Protection & Encryption",
    range: "ENC-01 to ENC-07",
    summary:
      "Confirms cryptographic standards in transit and at rest, key rotation, tenant isolation, and verifiable data sanitization.",
    rows: [
      {
        id: "ENC-01",
        question:
          "Is all customer data encrypted in transit over public and internal networks using TLS 1.2 or TLS 1.3 with strong forward-secret cipher suites?",
        evidence:
          "SSL Labs report (Grade A/A+) or load balancer TLS listener policy disabling TLS 1.0/1.1 and weak ciphers.",
      },
      {
        id: "ENC-02",
        question:
          "Is all customer data at rest, including primary databases, object storage, search indexes, and snapshots, encrypted using AES-256 or equivalent?",
        evidence:
          "Cloud KMS / RDS / S3 encryption configuration proof & SOC 2 CC6.7 control detail.",
      },
      {
        id: "ENC-03",
        question:
          "How are encryption keys generated, stored, rotated, and separated from the encrypted data stores (e.g. AWS KMS, GCP KMS, HSM)?",
        evidence:
          "Key Management Policy specifying annual automatic key rotation and strict separation of KMS admin vs data-plane roles.",
      },
      {
        id: "ENC-04",
        question:
          "Does the platform support Customer-Managed Encryption Keys (CMEK / BYOK) or isolated tenant encryption contexts for regulated workloads?",
        evidence:
          "Architecture diagram or CMEK technical spec; note N/A only for non-enterprise tiers if clearly documented.",
      },
      {
        id: "ENC-05",
        question:
          "How is logical tenant isolation enforced across shared multi-tenant databases, caches, and object storage buckets?",
        evidence:
          "Multi-tenancy architecture brief detailing row-level tenant_id enforcement, scoped auth tokens, and integration tests.",
      },
      {
        id: "ENC-06",
        question:
          "Is production customer data prohibited from being copied into non-production (dev, staging, QA) environments unless anonymized or synthetic?",
        evidence:
          "SDLC Data Masking Standard; fail if unmasked production dumps are restored to developer laptops or staging DBs.",
      },
      {
        id: "ENC-07",
        question:
          "Upon contract termination or deletion request, within how many days is customer data cryptographically erased or purged from active systems and backups?",
        evidence:
          "Data Retention & Deletion Policy + DPA § Return/Deletion; pass if active purge <=30 days and backup expiration <=90 days.",
      },
    ],
  },
  {
    id: "network",
    title: "4. Network & Application Security",
    range: "NET-01 to NET-08",
    summary:
      "Assesses perimeter segmentation, CI/CD security gates, vulnerability remediation SLAs, and independent penetration testing.",
    rows: [
      {
        id: "NET-01",
        question:
          "Does an independent CREST/OSCP-certified third party conduct an application and network penetration test at least annually and after major architectural changes?",
        evidence:
          "Pen Test Executive Summary / Letter of Attestation dated within 12 months showing scope and zero unresolved Critical/High issues.",
      },
      {
        id: "NET-02",
        question:
          "What are the defined remediation SLAs for vulnerabilities by severity (Critical, High, Medium, Low) across OS, containers, and application dependencies?",
        evidence:
          "Vulnerability Management Policy; standard pass criteria: Critical <=7–15 days, High <=30 days, Medium <=90 days.",
      },
      {
        id: "NET-03",
        question:
          "Are automated SAST, SCA (Software Composition Analysis), DAST, and secrets-scanning checks enforced in CI/CD pipelines before production deployment?",
        evidence:
          "CI/CD pipeline security gate screenshot or Secure SDLC policy blocking merges on critical CVEs or exposed secrets.",
      },
      {
        id: "NET-04",
        question:
          "Is production infrastructure segmented into isolated VPCs/subnets with default-deny firewall rules separating public ingress from private data tiers?",
        evidence:
          "Network architecture diagram & security group ruleset confirming databases have zero public IP exposure.",
      },
      {
        id: "NET-05",
        question:
          "Are Web Application Firewalls (WAF) and automated DDoS mitigation enabled in front of all customer-facing APIs and web endpoints?",
        evidence:
          "Cloudflare/AWS WAF configuration summary showing managed OWASP rulesets and rate limiting active in blocking mode.",
      },
      {
        id: "NET-06",
        question:
          "Are production endpoints, developer workstations, and container hosts protected by centralized Endpoint Detection and Response (EDR) agents?",
        evidence:
          "MDM + EDR deployment coverage metric (>=98% enrolled laptops) and server runtime protection tool name.",
      },
      {
        id: "NET-07",
        question:
          "Are all code changes subject to mandatory peer code review, branch protection, and separation of duties between author and production deployer?",
        evidence:
          "GitHub/GitLab branch protection rule settings enforcing >=1 independent reviewer approval and signed commits/PR history.",
      },
      {
        id: "NET-08",
        question:
          "Are centralized security logs (auth, admin actions, firewall, API access) aggregated into an immutable SIEM and retained for at least 365 days?",
        evidence:
          "Logging & Monitoring Policy specifying log sources, tamper-proof S3/SIEM storage, and 12-month hot/cold retention.",
      },
    ],
  },
  {
    id: "ir",
    title: "5. Incident Response & Breach Notification",
    range: "IR-01 to IR-07",
    summary:
      "Measures detection readiness, contractual breach notification timelines, tabletop validation, and forensic retention.",
    rows: [
      {
        id: "IR-01",
        question:
          "Does the organization maintain a written Incident Response Plan (IRP) defining severity tiers, escalation paths, containment steps, and communication roles?",
        evidence:
          "Incident Response Plan table of contents & last review date (must be updated within the past 12 months).",
      },
      {
        id: "IR-02",
        question:
          "What is the contractual commitment to notify affected customers following confirmation of a security incident impacting customer data?",
        evidence:
          "DPA § Security Incident Notification or MSA clause; pass if <=48–72 hours without undue delay.",
      },
      {
        id: "IR-03",
        question:
          "Are incident response tabletop exercises conducted at least annually with engineering, security, legal, and executive stakeholders?",
        evidence:
          "Tabletop exercise after-action report dated within 12 months listing participants and action items.",
      },
      {
        id: "IR-04",
        question:
          "Does the security team operate 24/7/365 alerting and on-call triage for high-severity SIEM, EDR, and cloud intrusion detections?",
        evidence:
          "SOC / On-call rotation schedule & PagerDuty/SIEM escalation SLA documentation.",
      },
      {
        id: "IR-05",
        question:
          "Has the organization experienced any material data breach or unauthorized customer data disclosure within the past 36 months?",
        evidence:
          "Written attestation from Security/Legal; if yes, require redacted post-mortem and completed remediation verification.",
      },
      {
        id: "IR-06",
        question:
          "Are forensic artifacts (cloud audit logs, container snapshots, memory captures) preserved in an isolated account with chain-of-custody controls?",
        evidence:
          "Forensic readiness section of IRP confirming write-once log buckets separated from production root accounts.",
      },
      {
        id: "IR-07",
        question:
          "Do post-incident reviews produce documented Root Cause Analyses (RCAs) shared with impacted enterprise customers upon request?",
        evidence:
          "Redacted RCA template & Post-Mortem Policy specifying delivery timelines (typically within 5–10 business days).",
      },
    ],
  },
  {
    id: "bcp",
    title: "6. Business Continuity & Disaster Recovery",
    range: "BCP-01 to BCP-07",
    summary:
      "Validates availability SLAs, automated backups, cross-region replication, and tested recovery objectives (RTO/RPO).",
    rows: [
      {
        id: "BCP-01",
        question:
          "Does the organization maintain documented Business Continuity (BCP) and Disaster Recovery (DRP) plans reviewed and tested annually?",
        evidence:
          "BCP/DRP Policy & most recent DR restoration test report showing pass/fail metrics and recovery timestamps.",
      },
      {
        id: "BCP-02",
        question:
          "What are the target Recovery Time Objective (RTO) and Recovery Point Objective (RPO) for production customer services?",
        evidence:
          "SLA / DR Spec; typical SaaS benchmarks: RTO <=4–24 hours, RPO <=1–4 hours depending on tier.",
      },
      {
        id: "BCP-03",
        question:
          "Are automated database and configuration backups encrypted, stored in a geographically separate region, and protected against ransomware deletion (immutable/object lock)?",
        evidence:
          "Backup architecture summary confirming cross-region replication and WORM/Object Lock or isolated backup vault.",
      },
      {
        id: "BCP-04",
        question:
          "Are backup restoration tests executed periodically (at least quarterly or semi-annually) to verify data integrity and recovery speed?",
        evidence:
          "Backup restore verification logs dated within the past 6 months with measured time-to-restore.",
      },
      {
        id: "BCP-05",
        question:
          "Is production hosted across multiple Availability Zones (Multi-AZ) with automated failover for compute and database tiers?",
        evidence:
          "Cloud deployment diagram showing Multi-AZ load balancing and automated RDS/cluster failover.",
      },
      {
        id: "BCP-06",
        question:
          "What historical uptime percentage was achieved over the past 12 months, and where is live service status published?",
        evidence:
          "Public status page URL (e.g. status.vendor.com) & 12-month SLA uptime report (>=99.9% target).",
      },
      {
        id: "BCP-07",
        question:
          "Do critical corporate dependencies (IdP, DNS, CI/CD, customer support) have documented continuity fallbacks if a primary SaaS provider fails?",
        evidence:
          "BCP critical-vendor dependency matrix & break-glass administrative access procedure.",
      },
    ],
  },
  {
    id: "subprocessors",
    title: "7. Third-Party & Sub-processor Risk",
    range: "SUB-01 to SUB-07",
    summary:
      "Tracks downstream data sharing, sub-processor governance, AI/LLM model boundaries, and vendor re-assessment.",
    rows: [
      {
        id: "SUB-01",
        question:
          "Does the organization maintain an up-to-date public list of all sub-processors that process or store customer data, including processing location and purpose?",
        evidence:
          "Trust Center / DPA § Subprocessors URL listing entity name, country, and service function.",
      },
      {
        id: "SUB-02",
        question:
          "Are customers notified in advance (typically 30 days) with an opportunity to object before onboarding a new sub-processor?",
        evidence:
          "DPA § Sub-processor Change Notification & RSS/email subscription mechanism.",
      },
      {
        id: "SUB-03",
        question:
          "Are all sub-processors contractually bound by Data Processing Addendums (DPAs) imposing security and privacy obligations at least as strict as the primary agreement?",
        evidence:
          "Vendor Risk Management Policy & standard sub-processor DPA flow-down attestation.",
      },
      {
        id: "SUB-04",
        question:
          "Does the vendor conduct formal security due diligence (reviewing SOC 2 / ISO 27001 / pen test) before onboarding critical vendors and annually thereafter?",
        evidence:
          "Third-Party Risk Management (TPRM) register sample & annual vendor review schedule.",
      },
      {
        id: "SUB-05",
        question:
          "If third-party AI or LLM APIs are used in the product, are enterprise zero-data-retention (ZDR) agreements enforced so customer data is never used for model training?",
        evidence:
          "AI Governance Policy & LLM provider Enterprise DPA confirming zero training and zero/ephemeral prompt retention.",
      },
      {
        id: "SUB-06",
        question:
          "Where is customer data physically hosted (AWS/GCP/Azure regions), and can customers pin data residency to US, EU, or UK regions?",
        evidence:
          "Infrastructure hosting specification & regional data residency matrix.",
      },
      {
        id: "SUB-07",
        question:
          "Are physical data center controls verified via the cloud provider's current SOC 2 Type II or ISO 27001 audit reports?",
        evidence:
          "AWS/GCP/Azure shared responsibility mapping & compliance artifact references.",
      },
    ],
  },
  {
    id: "compliance",
    title: "8. Compliance, Privacy & Audit Attestations",
    range: "CMP-01 to CMP-08",
    summary:
      "Confirms independent audit reports, privacy regulation compliance, data subject rights workflows, and audit cooperation.",
    rows: [
      {
        id: "CMP-01",
        question:
          "Does the organization hold a current, unqualified SOC 2 Type II report covering Security (and Availability/Confidentiality if applicable)?",
        evidence:
          "SOC 2 Type II report covering the last 12 months + Bridge Letter if the audit period ended >90 days ago.",
      },
      {
        id: "CMP-02",
        question:
          "Does the organization hold an active ISO/IEC 27001:2022 certification issued by an accredited registrar?",
        evidence:
          "ISO 27001 Certificate (verifying scope covers the production SaaS product) & Statement of Applicability summary.",
      },
      {
        id: "CMP-03",
        question:
          "Is a GDPR/UK-GDPR/CCPA-compliant Data Processing Addendum (DPA) incorporating Standard Contractual Clauses (SCCs) available for execution?",
        evidence:
          "Standard DPA PDF with EU SCCs / UK Addendum and CCPA Service Provider certifications.",
      },
      {
        id: "CMP-04",
        question:
          "If processing Protected Health Information (PHI) or payment card data, does the vendor sign a HIPAA BAA or maintain PCI DSS v4.0 Attestation of Compliance (AOC)?",
        evidence:
          "HIPAA BAA template / PCI DSS v4.0 AOC (or written confirmation that PHI/CHD are out of scope and prohibited).",
      },
      {
        id: "CMP-05",
        question:
          "Does the organization have documented workflows to fulfill Data Subject Access, Correction, and Deletion Requests (DSARs) within statutory deadlines (30 days)?",
        evidence:
          "Privacy Policy & DSAR handling SOP showing SLA tracking and verification steps.",
      },
      {
        id: "CMP-06",
        question:
          "Have any regulatory fines, enforcement actions, or governmental data-access orders impacted the organization in the past 3 years?",
        evidence:
          "Legal compliance attestation & Law Enforcement Request Policy requiring customer notice unless legally barred.",
      },
      {
        id: "CMP-07",
        question:
          "Does the organization perform Privacy Impact Assessments (DPIAs) before launching features that process sensitive personal data or automated profiling?",
        evidence:
          "DPIA template & Product Privacy Review gate inside the feature launch checklist.",
      },
      {
        id: "CMP-08",
        question:
          "Will the vendor provide annual security documentation updates and cooperate with reasonable customer audit rights as defined in the MSA/DPA?",
        evidence:
          "MSA / DPA § Audit Rights & Trust Center automated update link.",
      },
    ],
  },
];

const DOMAIN_CARDS = [
  {
    domain: "1. Information Security Governance",
    prefix: "GOV-01..08",
    count: "8 Questions",
    topics: "Executive-approved security policy, CISO ownership, pre-hire background checks, annual risk assessments, and cyber E&O insurance.",
  },
  {
    domain: "2. Access Control & IAM",
    prefix: "IAM-01..08",
    count: "8 Questions",
    topics: "Mandatory MFA, SAML/OIDC SSO & SCIM, JIT production RBAC, <1h offboarding SLA, quarterly access reviews, and support break-glass logs.",
  },
  {
    domain: "3. Data Protection & Encryption",
    prefix: "ENC-01..07",
    count: "7 Questions",
    topics: "TLS 1.2/1.3 in transit, AES-256 at rest, KMS rotation, CMEK/BYOK, multi-tenant isolation, staging anonymization, and purge SLAs.",
  },
  {
    domain: "4. Network & Application Security",
    prefix: "NET-01..08",
    count: "8 Questions",
    topics: "Annual third-party pen testing, CVE remediation SLAs, CI/CD SAST/SCA gates, VPC isolation, WAF/DDoS, EDR, and 365-day SIEM logs.",
  },
  {
    domain: "5. Incident Response & SLAs",
    prefix: "IR-01..07",
    count: "7 Questions",
    topics: "Documented IRP runbooks, 48–72h breach notification SLAs, annual tabletop drills, 24/7 SIEM triage, and customer RCA delivery.",
  },
  {
    domain: "6. Business Continuity & DR",
    prefix: "BCP-01..07",
    count: "7 Questions",
    topics: "Tested BCP/DRP, documented RTO/RPO, immutable cross-region backups, semi-annual restore validation, Multi-AZ, and uptime history.",
  },
  {
    domain: "7. Third-Party & Sub-processor Risk",
    prefix: "SUB-01..07",
    count: "7 Questions",
    topics: "Public sub-processor registry, 30-day notice window, DPA flow-down, TPRM reviews, AI/LLM zero-retention terms, and data residency.",
  },
  {
    domain: "8. Compliance & Audit Attestations",
    prefix: "CMP-01..08",
    count: "8 Questions",
    topics: "SOC 2 Type II + Bridge Letter, ISO/IEC 27001:2022, GDPR/CCPA DPAs with SCCs, HIPAA/PCI scope, DSAR workflows, and audit rights.",
  },
];

export default function SecurityQuestionnaireTemplatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="flex-1 pt-28 pb-20 page-transition">
        <div className="max-w-[1040px] mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-[#566155]">
            <Link href="/" className="hover:text-[#1A1C19] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/resources" className="hover:text-[#1A1C19] transition-colors">
              Resources
            </Link>
            <span>/</span>
            <span className="text-[#074E34] font-medium">Security Questionnaire Template</span>
          </nav>

          <header className="border-b border-[#E7E5DE] pb-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#EBF3EF] border border-[#C2DDD0] text-[#074E34] text-xs font-mono font-medium mb-4">
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Ungated Assessment Matrix · 2027 Edition
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold text-[#1A1C19] mb-5 leading-tight">
              Security Questionnaire Template: 60 Free Questions Across 8 Risk Domains
            </h1>
            <p className="text-[#1A1C19] text-base sm:text-lg max-w-3xl leading-relaxed mb-4">
              This security questionnaire template provides 60 standardized vendor assessment questions across 8
              security domains, Governance, Access Control, Encryption, Network &amp; AppSec, Incident Response,
              Business Continuity, Sub-processors, and Compliance, structured for Excel, Google Sheets, and procurement
              intake.
            </p>
            <p className="text-[#566155] text-base max-w-3xl leading-relaxed">
              Copy the full 60-question table below or export directly into your vendor review workflow. Each row
              includes the question ID, exact control requirement, expected buyer evidence (SOC 2, ISO 27001, or policy
              ref), and pass/fail evaluation guidance.
            </p>

            <div className="mt-6 grid sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-lg bg-[#EBF3EF]/70 border border-[#C2DDD0]">
                <span className="font-mono font-semibold text-[#074E34] block mb-0.5">60 CONTROLS · 8 DOMAINS</span>
                <span className="text-[#566155]">Mapped to SOC 2, ISO 27001:2022, CAIQ v4 &amp; SIG Lite</span>
              </div>
              <div className="p-3.5 rounded-lg bg-white border border-[#E7E5DE]">
                <span className="font-mono font-semibold text-[#1A1C19] block mb-0.5">ZERO EMAIL GATES</span>
                <span className="text-[#566155]">Copy every row directly into Excel, Sheets, or Jira</span>
              </div>
              <div className="p-3.5 rounded-lg bg-white border border-[#E7E5DE]">
                <span className="font-mono font-semibold text-[#1A1C19] block mb-0.5">EVIDENCE-FIRST DESIGN</span>
                <span className="text-[#566155]">Explicit pass/fail criteria &amp; artifact citations per row</span>
              </div>
            </div>
          </header>

          <ArticleVisual
            src="/images/excel-formula-preservation.svg"
            width={1040}
            height={375}
            alt="Clean Excel workbook layout showing Question ID, Domain, Response Dropdown, Evidence Citation, and Risk Tier columns"
            caption="Figure 1: Standardized security questionnaire Excel structure that preserves buyer validation dropdowns and scoring formulas."
          />

          {/* 8 Core Domains */}
          <section className="mb-14">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-2">
              The 8 Control Domains in This Template
            </h2>
            <p className="text-sm text-[#566155] mb-6 max-w-3xl leading-relaxed">
              Every domain below aligns with the control families procurement and security engineering teams audit during
              B2B SaaS onboarding. Question IDs follow fixed prefixes (<code className="font-mono text-[#074E34]">GOV</code>,{" "}
              <code className="font-mono text-[#074E34]">IAM</code>, <code className="font-mono text-[#074E34]">ENC</code>,{" "}
              <code className="font-mono text-[#074E34]">NET</code>, <code className="font-mono text-[#074E34]">IR</code>,{" "}
              <code className="font-mono text-[#074E34]">BCP</code>, <code className="font-mono text-[#074E34]">SUB</code>,{" "}
              <code className="font-mono text-[#074E34]">CMP</code>) so reviewers and vendors can cite exact rows in
              remediation threads.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {DOMAIN_CARDS.map((item) => (
                <div key={item.prefix} className="bg-white border border-[#E7E5DE] rounded-xl p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-[#1A1C19] text-sm">{item.domain}</h3>
                    <span className="font-mono text-xs text-[#28664A] font-medium bg-[#EBF3EF] px-2 py-0.5 rounded shrink-0">
                      {item.count}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#28664A] mb-1.5">{item.prefix}</p>
                  <p className="text-xs text-[#566155] leading-relaxed">{item.topics}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3 Unique Engineering Angles */}
          <section className="mb-14 bg-white border border-[#E7E5DE] rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-sans text-2xl font-semibold text-[#1A1C19] mb-3">
              Why This Template Outperforms Standard Vendor Spreadsheets
            </h2>
            <p className="text-sm text-[#566155] mb-6 leading-relaxed">
              Most downloadable security questionnaires create unnecessary friction for both buyers and sellers, either
              because they are locked behind marketing forms, omit proof requirements, or ship fragile Excel macros that
              break on paste. This 60-question structure eliminates all three failure modes.
            </p>

            <div className="space-y-6">
              <div className="border-b border-[#E7E5DE]/80 pb-5">
                <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#28664A] shrink-0" />
                  1. Why Ungated 60-Row Copyable Templates Beat Gated Lead Forms
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed mb-2">
                  Security engineers and procurement leads rarely need another marketing PDF locked behind a work-email
                  capture form. Gated downloads frequently deliver outdated `.docx` tables or protected workbooks that
                  require manual ungrouping before you can import them into Jira, ServiceNow, or Vanta. Keeping all 60
                  rows openly rendered in semantic HTML lets your team select, copy, and paste directly into Google
                  Sheets, Excel, or an internal{" "}
                  <Link
                    href="/resources/security-questionnaire-response-template"
                    className="text-[#074E34] underline decoration-[#C2DDD0] hover:decoration-[#074E34] font-medium"
                  >
                    security questionnaire response template
                  </Link>{" "}
                  in under 30 seconds. If you prefer a pre-built multi-tab workbook with data-validation dropdowns, use
                  our{" "}
                  <Link
                    href="/resources/templates/vendor-security-questionnaire-excel"
                    className="text-[#074E34] underline decoration-[#C2DDD0] hover:decoration-[#074E34] font-medium"
                  >
                    vendor security questionnaire Excel template
                  </Link>
                  .
                </p>
              </div>

              <div className="border-b border-[#E7E5DE]/80 pb-5">
                <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#28664A] shrink-0" />
                  2. The Mandatory Pre-Filled Evidence Column
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed mb-2">
                  A bare &ldquo;Yes / No&rdquo; column has almost zero audit value because vendors interpret controls
                  optimistically when no artifact is requested. Every row in this template pairs the assessment prompt
                  with an explicit <strong>Expected Evidence &amp; Pass Criteria</strong> specification, naming concrete
                  documents such as your <strong>Pen Test Executive Summary</strong>,{" "}
                  <strong>SOC 2 Type II Bridge Letter</strong>, <strong>DPA § Subprocessors</strong>,{" "}
                  <strong>Information Security Policy changelog</strong>, or <strong>Backup Restore Logs</strong>.
                  Reviewing artifacts alongside answers cuts follow-up email ping-pong in half and aligns directly with
                  how buyers verify a{" "}
                  <Link
                    href="/resources/soc-2-security-questionnaire"
                    className="text-[#074E34] underline decoration-[#C2DDD0] hover:decoration-[#074E34] font-medium"
                  >
                    SOC 2 security questionnaire
                  </Link>
                  .
                </p>
              </div>

              <div>
                <h3 className="font-sans text-base font-semibold text-[#1A1C19] mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#28664A] shrink-0" />
                  3. The Hidden Red/Amber/Green Scoring Macro Warning in Excel Templates
                </h3>
                <p className="text-sm text-[#566155] leading-relaxed">
                  Enterprise risk templates commonly embed VBA macros (`.xlsm`), hidden `_Scoring` lookup sheets, and
                  strict cell-locked Red/Amber/Green conditional formatting rules. In practice, three things go wrong:
                  corporate email gateways quarantine `.xlsm` attachments, Google Sheets or LibreOffice strips VBA
                  scoring scripts on import, and vendors pasting multi-line evidence overwrite data-validation dropdowns,
                  producing `#REF!` or `#VALUE!` errors in the buyer&rsquo;s summary tab. To prevent broken workbooks,
                  keep the response table flat (`Pass`, `Partial`, `Gap`, `N/A`), separate your weighted risk formulas
                  onto a read-only summary sheet that references raw text tokens, and always paste values
                  (`Ctrl+Shift+V`) when transferring answers.
                </p>
              </div>
            </div>
          </section>

          <ArticleVisual
            src="/images/vendor-risk-tiering-tree.svg"
            width={1040}
            height={395}
            alt="Decision tree showing which risk tier requires the full 60-question template vs SIG Full or fast attestation"
            caption="Figure 2: Scoping your 60-question template by vendor data sensitivity and access tier."
          />

          {/* Risk Tier Scoping Guidance */}
          <section className="mb-14 bg-[#EBF3EF]/50 border border-[#C2DDD0] rounded-xl p-6">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-2">
              How to Scope These 60 Questions by Vendor Risk Tier
            </h2>
            <p className="text-sm text-[#566155] leading-relaxed mb-4">
              Sending all 60 questions, or a 300-row SIG Full, to a low-risk marketing utility stalls procurement for
              weeks. Use the tiering model in Figure 2 to match review depth to blast radius:
            </p>
            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-white border border-[#E7E5DE] rounded-lg p-4">
                <p className="font-mono font-semibold text-[#074E34] mb-1">TIER 1 · CRITICAL / PII / PHI</p>
                <p className="text-[#566155] leading-relaxed">
                  Require all <strong>60 questions</strong> plus mandatory primary evidence (SOC 2 Type II, Pen Test
                  Executive Summary, DPA § Subprocessors, and DR test logs). Add SIG Full only for regulated core
                  banking or healthcare systems.
                </p>
              </div>
              <div className="bg-white border border-[#E7E5DE] rounded-lg p-4">
                <p className="font-mono font-semibold text-[#1A1C19] mb-1">TIER 2 · INTERNAL / B2B SAAS</p>
                <p className="text-[#566155] leading-relaxed">
                  Run a focused <strong>24-question subset</strong> covering `IAM-01..08`, `ENC-01..03`, `NET-01..02`,
                  `IR-01..02`, `SUB-01..05`, and `CMP-01..03` when the vendor holds employee SSO or internal operational
                  records without regulated customer PII.
                </p>
              </div>
              <div className="bg-white border border-[#E7E5DE] rounded-lg p-4">
                <p className="font-mono font-semibold text-[#1A1C19] mb-1">TIER 3 · ZERO DATA / PUBLIC</p>
                <p className="text-[#566155] leading-relaxed">
                  Skip full questionnaires. Verify only `GOV-08` (insurance if contractual), `CMP-01/02` (trust center
                  attestation), and `IAM-01/02` (SSO/MFA) via a 5-minute fast attestation check.
                </p>
              </div>
            </div>
          </section>

          {/* Complete 60-Question Tables */}
          <section id="full-template" className="mb-14">
            <div className="border-b border-[#E7E5DE] pb-4 mb-8">
              <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-[#1A1C19] mb-2">
                Full 60-Question Security Questionnaire Template
              </h2>
              <p className="text-sm text-[#566155] leading-relaxed">
                Copy any domain table below into your spreadsheet or vendor portal. Recommended response columns to add
                on the right: <code className="font-mono text-[#074E34]">Vendor Response (Yes/Partial/No/N/A)</code>,{" "}
                <code className="font-mono text-[#074E34]">Implementation Details</code>, and{" "}
                <code className="font-mono text-[#074E34]">Attached Evidence Link / Page Ref</code>.
              </p>
            </div>

            {DOMAIN_SECTIONS.map((domain) => (
              <div key={domain.id} id={domain.id} className="mb-10">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-sans text-xl font-semibold text-[#1A1C19]">{domain.title}</h3>
                  <span className="font-mono text-xs font-medium text-[#074E34] bg-[#EBF3EF] px-2.5 py-0.5 rounded border border-[#C2DDD0]">
                    {domain.range}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#566155] leading-relaxed mb-3">{domain.summary}</p>

                <div className="overflow-x-auto my-8 border border-[#E7E5DE] rounded-xl bg-white">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-24">
                          ID
                        </th>
                        <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE] w-1/2">
                          Assessment Question
                        </th>
                        <th className="text-left p-3.5 text-xs font-semibold uppercase tracking-wider text-[#074E34] bg-[#EBF3EF]/60 border-b border-[#E7E5DE]">
                          Expected Evidence &amp; Pass Criteria
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {domain.rows.map((row) => (
                        <tr key={row.id} className="hover:bg-[#FAF9F6]/60 transition-colors">
                          <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top font-mono font-semibold text-[#074E34] whitespace-nowrap">
                            {row.id}
                          </td>
                          <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top leading-relaxed">
                            {row.question}
                          </td>
                          <td className="p-3.5 text-sm text-[#1A1C19] border-b border-[#E7E5DE]/60 align-top text-[#566155] leading-relaxed">
                            {row.evidence}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </section>

          {/* Related Templates */}
          <section className="mb-14 bg-white border border-[#E7E5DE] rounded-xl p-6 shadow-sm">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-2">
              Related Questionnaire Templates &amp; Playbooks
            </h2>
            <p className="text-xs sm:text-sm text-[#566155] mb-4">
              Need an answer-bank format for sellers, a downloadable spreadsheet, or a SOC 2 mapping guide? Use the
              paired resources below.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-1">
              <Link
                href="/resources/security-questionnaire-response-template"
                className="p-4 bg-[#FAF9F6] border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors group"
              >
                <p className="text-sm font-medium text-[#1A1C19] flex items-center justify-between mb-1">
                  Response Template
                  <ArrowRight className="w-3.5 h-3.5 text-[#28664A] group-hover:translate-x-0.5 transition-transform" />
                </p>
                <p className="text-xs text-[#566155]">Pre-written vendor answer structures with evidence citations.</p>
              </Link>
              <Link
                href="/resources/templates/vendor-security-questionnaire-excel"
                className="p-4 bg-[#FAF9F6] border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors group"
              >
                <p className="text-sm font-medium text-[#1A1C19] flex items-center justify-between mb-1">
                  Vendor Questionnaire Excel
                  <ArrowRight className="w-3.5 h-3.5 text-[#28664A] group-hover:translate-x-0.5 transition-transform" />
                </p>
                <p className="text-xs text-[#566155]">68-question formatted `.xlsx` workbook layout.</p>
              </Link>
              <Link
                href="/resources/soc-2-security-questionnaire"
                className="p-4 bg-[#FAF9F6] border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors group"
              >
                <p className="text-sm font-medium text-[#1A1C19] flex items-center justify-between mb-1">
                  SOC 2 Questionnaire Guide
                  <ArrowRight className="w-3.5 h-3.5 text-[#28664A] group-hover:translate-x-0.5 transition-transform" />
                </p>
                <p className="text-xs text-[#566155]">How to map Trust Services Criteria to buyer questions.</p>
              </Link>
              <Link
                href="/resources/templates/caiq-v4-excel-template"
                className="p-4 bg-[#FAF9F6] border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors group"
              >
                <p className="text-sm font-medium text-[#1A1C19] flex items-center justify-between mb-1">
                  CAIQ v4 Template
                  <ArrowRight className="w-3.5 h-3.5 text-[#28664A] group-hover:translate-x-0.5 transition-transform" />
                </p>
                <p className="text-xs text-[#566155]">261 CSA STAR cloud controls workbook.</p>
              </Link>
              <Link
                href="/resources/templates/sig-lite-questionnaire-spreadsheet"
                className="p-4 bg-[#FAF9F6] border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors group"
              >
                <p className="text-sm font-medium text-[#1A1C19] flex items-center justify-between mb-1">
                  SIG Lite Spreadsheet
                  <ArrowRight className="w-3.5 h-3.5 text-[#28664A] group-hover:translate-x-0.5 transition-transform" />
                </p>
                <p className="text-xs text-[#566155]">125 Shared Assessments standard vendor questions.</p>
              </Link>
              <Link
                href="/resources/vendor-risk-questionnaire"
                className="p-4 bg-[#FAF9F6] border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors group"
              >
                <p className="text-sm font-medium text-[#1A1C19] flex items-center justify-between mb-1">
                  Vendor Risk Questionnaire
                  <ArrowRight className="w-3.5 h-3.5 text-[#28664A] group-hover:translate-x-0.5 transition-transform" />
                </p>
                <p className="text-xs text-[#566155]">Tiered TPRM intake and evaluation methodology.</p>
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
            source="Security Questionnaire Template Guide"
            heading="Need to answer a customer security questionnaire fast?"
            description="Upload your pending questionnaire and compliance documentation. We'll return 100% source-cited draft answers for free within 24 hours."
            buttonText="Start Free Questionnaire Pilot"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
