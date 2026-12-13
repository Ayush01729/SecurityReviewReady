import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://securityreviewready.com";
  const currentDate = "2026-12-13T00:00:00.000Z";

  const routes = [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/how-it-works`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/demo`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/security`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: currentDate,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/security-questionnaire-automation`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/best-security-questionnaire-automation-software`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/ai-agents-for-security-questionnaires`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/security-questionnaire-examples`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/vendor-security-questionnaire-guide`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/resources/caiq-v4-guide`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/resources/sig-vs-sig-lite`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/resources/how-to-answer-security-questionnaires-fast`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/conveyor-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/whistic-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/panorays-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/wolfia-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    },
    {
      url: `${baseUrl}/compare/safebase-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/vanta-questionnaire-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    },
    {
      url: `${baseUrl}/resources/ddq-automation`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/vendor-risk-questionnaire`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/vciso-security-questionnaire-automation`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    },
    {
      url: `${baseUrl}/compare/conveyor-vs-safebase`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/compare/hypercomply-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/compare/security-questionnaire-software-pricing`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/panorays-vs-riskiq`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources/templates/vendor-security-questionnaire-excel`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/templates/caiq-v4-excel-template`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/templates/sig-lite-questionnaire-spreadsheet`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/solutions/vciso-questionnaire-workspace`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    },
    {
      url: `${baseUrl}/resources/vciso-multi-client-security-workflow`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/how-vcisos-handle-vendor-questionnaires`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/solutions/sales-engineering-security-reviews`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/due-diligence-questionnaire-checklist`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/soc-2-security-questionnaire`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/speed-up-security-reviews`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/security-questionnaire-response-template`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/third-party-risk-assessment-questionnaire`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources/enterprise-security-review-process`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare/onetrust-questionnaire-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/compare/panorays-vs-whistic`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.90,
    },
    {
      url: `${baseUrl}/resources/ai-notetakers-enterprise-security-review`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    },
    {
      url: `${baseUrl}/compare/panorays-vs-cybergrx`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/compare/responsive-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/compare/securityscorecard-questionnaire-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/compare/securitypal-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/compare/loopio-alternative`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    },
    {
      url: `${baseUrl}/resources/security-questionnaire-automation-startups`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    },
    {
      url: `${baseUrl}/resources/ai-governance-security-questionnaire-guide`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.90,
    },
    {
      url: `${baseUrl}/resources/cloud-security-questionnaire-saas-guide`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.90,
    },
    {
      url: `${baseUrl}/resources/security-questionnaire-template`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    },
    {
      url: `${baseUrl}/resources/security-questionnaire-knowledge-base`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.90,
    },
  ];

  return routes;
}
