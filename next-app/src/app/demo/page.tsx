import type { Metadata } from "next";
import DemoClient from "./DemoClient";

export const metadata: Metadata = {
  title: "Book a 15-Min Demo | Security Review Ready",
  description:
    "Schedule a 15-minute walkthrough to see SOC 2 page citations, multi-tab Excel preservation, and human-approved questionnaire automation live.",
  alternates: {
    canonical: "/demo",
  },
  openGraph: {
    title: "Book a 15-Min Demo | Security Review Ready",
    description:
      "See how Security Review Ready completes 200-question buyer spreadsheets in under 24 hours with exact page-level citations.",
    url: "https://securityreviewready.com/demo",
    siteName: "Security Review Ready",
    type: "website",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://securityreviewready.com" },
    { "@type": "ListItem", position: 2, name: "Book a Demo", item: "https://securityreviewready.com/demo" },
  ],
};

export default function BookDemoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <DemoClient />
    </>
  );
}
