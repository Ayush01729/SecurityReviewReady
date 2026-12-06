import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Security Questionnaire Automation | Security Review Ready",
  description:
    "Automate B2B SaaS security questionnaires (CAIQ, SIG, DDQ) in minutes with 100% verified source citations and human sign-off. Try your first sheet free.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Security Questionnaire Automation | Security Review Ready",
    description:
      "Complete CAIQ, SIG, DDQ, and custom vendor security questionnaires in minutes with 100% verified source citations and zero hallucinations.",
    url: "https://securityreviewready.com/",
    siteName: "Security Review Ready",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Questionnaire Automation | Security Review Ready",
    description:
      "Complete CAIQ, SIG, DDQ, and custom security questionnaires in minutes with 100% verified source citations.",
  },
};
import Link from "@/components/Link";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EnginePipelineVisual } from "@/components/EnginePipelineVisual";
import { EvidenceInspector } from "@/components/EvidenceInspector";
import { WorkflowComparison } from "@/components/WorkflowComparison";
import { HowItWorks } from "@/components/HowItWorks";
import { RoiCalculator } from "@/components/RoiCalculator";
import { SecurityPillars } from "@/components/SecurityPillars";
import { FrameworkMatrix } from "@/components/FrameworkMatrix";
import { AudienceRoles } from "@/components/AudienceRoles";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <Navbar />

      <main className="flex-grow page-transition">
        {/* Hero Section */}
        <Hero />

        {/* Parallel Ingestion & Dispatch Engine Visual Showcase */}
        <section className="pb-12 md:pb-16 max-w-[1240px] mx-auto px-6">
          <EnginePipelineVisual />
        </section>

        {/* Evidence & Verification Inspector Workbench */}
        <EvidenceInspector />

        {/* The Pain: The Cost of Questionnaire Silos */}
        <WorkflowComparison />

        {/* How It Works (3-Stage Grounded Workflow) */}
        <HowItWorks />

        {/* Interactive ROI & Time Saved Calculator */}
        <RoiCalculator />

        {/* Security & Data Privacy Pillars */}
        <SecurityPillars />

        {/* Supported Compliance Frameworks & File Formats */}
        <FrameworkMatrix />

        {/* Built for Founders, CTOs, and Scaling SaaS Teams */}
        <AudienceRoles />

        {/* Frequently Asked Questions */}
        <FaqAccordion />

        {/* Transparent Plan Scope & Pricing in Raw HTML */}
        <section id="pricing" className="py-14 max-w-[1240px] mx-auto px-6">
          <div className="border-t border-[#E7E5DE] pt-12">
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-[#1A1C19] mb-2">
              Transparent Plan Scope &amp; Pricing
            </h2>
            <p className="text-sm sm:text-base text-[#566155] mb-8 max-w-2xl">
              Test accuracy on a real customer spreadsheet before signing anything. Every tier runs closed-world RAG with paragraph citations, multi-tab Excel preservation, and zero LLM training on customer docs.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-white border border-[#E7E5DE] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#074E34] uppercase tracking-wider">Free 24-Hour Pilot</span>
                  <h3 className="font-sans text-xl font-semibold text-[#1A1C19] mt-2 mb-2">$0 First Workbook</h3>
                  <p className="text-sm text-[#566155] leading-relaxed mb-4">
                    Submit one live customer security questionnaire (CAIQ v4, SIG Lite, DDQ, or custom .xlsx) alongside your SOC 2 report or InfoSec policies for 24-hour evaluation.
                  </p>
                  <ul className="text-xs text-[#1A1C19] space-y-2 mb-6">
                    <li>• 1 complete customer spreadsheet (up to 300 rows)</li>
                    <li>• Page-level SOC 2 &amp; policy citations included</li>
                    <li>• Explicit evidence gap flags before export</li>
                    <li>• Zero annual contract or credit card required</li>
                  </ul>
                </div>
                <Link href="/demo" className="text-sm font-medium text-[#074E34] hover:underline">
                  Start your free 24-hour pilot &rarr;
                </Link>
              </div>

              <div className="p-6 rounded-xl bg-[#EBF3EF]/50 border border-[#28664A] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#074E34] uppercase tracking-wider">Small Teams &amp; Growth SaaS</span>
                  <h3 className="font-sans text-xl font-semibold text-[#1A1C19] mt-2 mb-2">Starting at $100 / month</h3>
                  <p className="text-sm text-[#566155] leading-relaxed mb-4">
                    Starting at $100/month for small teams and customizable based on team size—built for B2B SaaS engineering and sales teams automating recurring enterprise questionnaires without $15,000+ annual GRC lock-in.
                  </p>
                  <ul className="text-xs text-[#1A1C19] space-y-2 mb-6">
                    <li>• Customizable pricing based on team size &amp; review volume</li>
                    <li>• Unlimited SOC 2, ISO 27001, and policy uploads</li>
                    <li>• Multi-tab Excel formula &amp; dropdown preservation</li>
                    <li>• Mandatory 1-click human sign-off with zero lock-in</li>
                  </ul>
                </div>
                <Link href="/compare/security-questionnaire-software-pricing" className="text-sm font-medium text-[#074E34] hover:underline">
                  Compare 2026 software pricing &rarr;
                </Link>
              </div>

              <div className="p-6 rounded-xl bg-white border border-[#E7E5DE] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#074E34] uppercase tracking-wider">vCISO &amp; Multi-Client</span>
                  <h3 className="font-sans text-xl font-semibold text-[#1A1C19] mt-2 mb-2">Per-Practice Vaults</h3>
                  <p className="text-sm text-[#566155] leading-relaxed mb-4">
                    Built for fractional CISOs and security consultancies managing concurrent questionnaires across 5–15+ client environments with zero cross-tenant bleed.
                  </p>
                  <ul className="text-xs text-[#1A1C19] space-y-2 mb-6">
                    <li>• Isolated AES-256 evidence vaults per client</li>
                    <li>• Under 15-minute client vault onboarding</li>
                    <li>• Separate CAIQ, SIG, and DDQ client queues</li>
                    <li>• Audit-ready citation trails for executive review</li>
                  </ul>
                </div>
                <Link href="/solutions/vciso-questionnaire-workspace" className="text-sm font-medium text-[#074E34] hover:underline">
                  Explore vCISO workspace &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Resource Links — SEO internal linking hub */}
        <section className="py-14 max-w-[1240px] mx-auto px-6">
          <div className="border-t border-[#E7E5DE] pt-12">
            <h2 className="font-sans text-xl font-semibold text-[#1A1C19] mb-2">
              Security Questionnaire Automation Resources
            </h2>
            <p className="text-sm text-[#566155] mb-8 max-w-xl">
              Guides, framework references, and software comparisons for security and compliance teams.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { href: "/solutions/vciso-questionnaire-workspace", label: "vCISO Questionnaire Workspace", tag: "vCISO & Advisory" },
                { href: "/compare/security-questionnaire-software-pricing", label: "2026 Software Pricing Guide", tag: "Pricing Matrix" },
                { href: "/compare/conveyor-vs-safebase", label: "Conveyor vs SafeBase Comparison", tag: "Comparison" },
                { href: "/resources/templates/vendor-security-questionnaire-excel", label: "Vendor Questionnaire Excel Template", tag: "Free Template" },
                { href: "/solutions/sales-engineering-security-reviews", label: "Sales Engineering Fast-Track", tag: "Deal Acceleration" },
                { href: "/compare/hypercomply-alternative", label: "HyperComply Alternative", tag: "Comparison" },
                { href: "/resources/templates/caiq-v4-excel-template", label: "CAIQ v4 Excel Template", tag: "CSA STAR" },
                { href: "/resources/templates/sig-lite-questionnaire-spreadsheet", label: "SIG Lite Spreadsheet Template", tag: "Shared Assessments" },
                { href: "/resources/vciso-security-questionnaire-automation", label: "vCISO Questionnaire Automation Guide", tag: "vCISO & Consultants" },
                { href: "/resources/security-questionnaire-automation", label: "Security Questionnaire Automation Guide", tag: "Practitioner's Guide" },
                { href: "/resources/best-security-questionnaire-automation-software", label: "Best Security Questionnaire Software (2026)", tag: "8 Tools Compared" },
                { href: "/resources/ai-agents-for-security-questionnaires", label: "AI Agents for Security Questionnaires", tag: "AI & AEO" },
                { href: "/resources/ddq-automation", label: "DDQ Automation Guide", tag: "Due Diligence" },
                { href: "/resources/vendor-risk-questionnaire", label: "Vendor Risk Questionnaire (VRQ) Guide", tag: "Risk Frameworks" },
                { href: "/resources/security-questionnaire-examples", label: "Security Questionnaire Examples", tag: "50+ Examples" },
                { href: "/resources/caiq-v4-guide", label: "CAIQ v4 Framework Guide", tag: "CSA CCM 4.0" },
                { href: "/resources/sig-vs-sig-lite", label: "SIG vs SIG Lite Comparison", tag: "Framework" },
                { href: "/resources/vendor-security-questionnaire-guide", label: "Vendor Security Questionnaire Guide", tag: "30-Point Checklist" },
                { href: "/resources/how-to-answer-security-questionnaires-fast", label: "How to Answer Security Questionnaires Fast", tag: "5-Step Playbook" },
                { href: "/compare/vanta-questionnaire-alternative", label: "Vanta Questionnaire Alternative", tag: "Comparison" },
                { href: "/compare/conveyor-alternative", label: "Conveyor Alternative", tag: "Comparison" },
                { href: "/compare/whistic-alternative", label: "Whistic Alternative", tag: "Comparison" },
                { href: "/compare/wolfia-alternative", label: "Wolfia Alternative", tag: "Comparison" },
                { href: "/compare/safebase-alternative", label: "SafeBase Alternative", tag: "Comparison" },
                { href: "/compare/panorays-vs-riskiq", label: "Panorays vs RiskIQ Comparison", tag: "Comparison" },
                { href: "/resources/due-diligence-questionnaire-checklist", label: "Due Diligence Checklist (50-Point)", tag: "DDQ Checklist" },
                { href: "/resources/soc-2-security-questionnaire", label: "SOC 2 Security Questionnaire Guide", tag: "SOC 2 Guide" },
                { href: "/resources/speed-up-security-reviews", label: "Speed Up Security Reviews: 7 Methods", tag: "Speed & Efficiency" },
                { href: "/resources/security-questionnaire-response-template", label: "Security Questionnaire Response Templates", tag: "Free Templates" },
                { href: "/resources/third-party-risk-assessment-questionnaire", label: "Third-Party Risk Assessment Questionnaire", tag: "TPRM Guide" },
                { href: "/resources/enterprise-security-review-process", label: "Enterprise Security Review Process", tag: "Enterprise Guide" },
                { href: "/compare/onetrust-questionnaire-alternative", label: "OneTrust Questionnaire Alternative", tag: "Comparison" },
                { href: "/compare/panorays-vs-whistic", label: "Panorays vs Whistic Comparison", tag: "Comparison" },
                { href: "/resources/ai-notetakers-enterprise-security-review", label: "AI Notetaker Enterprise Security Review", tag: "AI Compliance" },
                { href: "/compare/panorays-vs-cybergrx", label: "Panorays vs CyberGRX Comparison", tag: "Comparison" },
                { href: "/compare/responsive-alternative", label: "Responsive Alternative", tag: "Comparison" },
                { href: "/compare/securityscorecard-questionnaire-alternative", label: "SecurityScorecard Alternative", tag: "Comparison" },
                { href: "/compare/securitypal-alternative", label: "SecurityPal Alternative", tag: "Comparison" },
                { href: "/compare/loopio-alternative", label: "Loopio Alternative", tag: "Comparison" },
                { href: "/resources/security-questionnaire-automation-startups", label: "Startups Questionnaire Software (<$500)", tag: "Startup Guide" },
                { href: "/resources/ai-governance-security-questionnaire-guide", label: "AI Governance Questionnaire Guide", tag: "AI Governance" },
                { href: "/resources/cloud-security-questionnaire-saas-guide", label: "Cloud Security Questionnaire Guide", tag: "Cloud Security" },
                { href: "/resources/security-questionnaire-template", label: "Security Questionnaire Template (Excel/PDF)", tag: "Free Template" },
                { href: "/resources/security-questionnaire-knowledge-base", label: "Security Knowledge Base Architecture", tag: "Architecture" },
                { href: "/resources/vciso-multi-client-security-workflow", label: "vCISO Multi-Client Security Workflow", tag: "vCISO Workflow" },
                { href: "/resources/how-vcisos-handle-vendor-questionnaires", label: "How vCISOs Handle Vendor Questionnaires", tag: "vCISO Playbook" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex flex-col gap-1.5 p-4 bg-white border border-[#E7E5DE] rounded-xl hover:border-[#28664A] transition-colors shadow-sm group"
                >
                  <span className="text-[10px] font-mono font-medium text-[#28664A] uppercase tracking-wide">{item.tag}</span>
                  <span className="text-sm font-medium text-[#1A1C19] group-hover:text-[#28664A] transition-colors leading-snug">{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Priority Early Access Waitlist Form */}
        <EarlyAccessForm />
      </main>

      <Footer />
    </div>
  );
}
