import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const siteUrl = "https://securityreviewready.com";

export const viewport: Viewport = {
  themeColor: "#28664A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Security Questionnaire Automation | Security Review Ready",
    template: "%s",
  },
  description:
    "Automate B2B SaaS security questionnaires (CAIQ, SIG, DDQ) in minutes with 100% verified source citations and human sign-off. Try your first sheet free.",
  authors: [{ name: "Security Review Ready Team" }],
  openGraph: {
    siteName: "Security Review Ready",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Security Review Ready: Security Questionnaire Engine for B2B Teams",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico`, sizes: "32x32" },
      { url: `${basePath}/icon-48.png`, sizes: "48x48", type: "image/png" },
      { url: `${basePath}/icon-96.png`, sizes: "96x96", type: "image/png" },
      { url: `${basePath}/icon-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${basePath}/icon.svg`, type: "image/svg+xml" },
    ],
    shortcut: `${basePath}/favicon.ico`,
    apple: [
      { url: `${basePath}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: `${basePath}/site.webmanifest`,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://securityreviewready.com/#website",
      "url": "https://securityreviewready.com/",
      "name": "Security Review Ready",
      "alternateName": ["SecurityReviewReady", "SRR"],
      "description":
        "AI security questionnaire engine for B2B SaaS teams to complete customer security reviews faster with verified citations.",
      "hasPart": [
        {
          "@type": "WebPage",
          "@id": "https://securityreviewready.com/how-it-works",
          "url": "https://securityreviewready.com/how-it-works",
          "name": "How It Works",
          "description": "3-stage AI security questionnaire engine architecture, evidence ingestion, and human verification."
        },
        {
          "@type": "WebPage",
          "@id": "https://securityreviewready.com/demo",
          "url": "https://securityreviewready.com/demo",
          "name": "Book a Demo",
          "description": "Schedule a personalized 15-minute walkthrough of the Security Review Ready evidence citation engine."
        },
        {
          "@type": "WebPage",
          "@id": "https://securityreviewready.com/resources",
          "url": "https://securityreviewready.com/resources",
          "name": "Resources and Guides",
          "description": "Security review playbooks, CAIQ v4 checklists, and vendor questionnaire templates."
        },
        {
          "@type": "WebPage",
          "@id": "https://securityreviewready.com/compare",
          "url": "https://securityreviewready.com/compare",
          "name": "Compare Alternatives",
          "description": "Side-by-side feature and citation accuracy comparisons against Conveyor and Whistic."
        },
        {
          "@type": "WebPage",
          "@id": "https://securityreviewready.com/security",
          "url": "https://securityreviewready.com/security",
          "name": "Security and Governance",
          "description": "SOC 2 Type II audit, AES-256 KMS encryption, and zero public AI model training architecture."
        },
        {
          "@type": "AboutPage",
          "@id": "https://securityreviewready.com/about",
          "url": "https://securityreviewready.com/about",
          "name": "About Security Review Ready",
          "description": "Security Review Ready is security questionnaire automation software that drafts page-cited answers for CAIQ, SIG, DDQ, and custom Excel sheets from your SOC 2 reports and policies for B2B SaaS teams and fractional CISOs."
        }
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://securityreviewready.com/#organization",
      "name": "Security Review Ready",
      "url": "https://securityreviewready.com/",
      "logo": "https://securityreviewready.com/icon.svg",
      "description":
        "Security Review Ready is security questionnaire automation software that drafts page-cited answers for CAIQ, SIG, DDQ, and custom Excel sheets from your SOC 2 reports and policies for B2B SaaS teams and fractional CISOs.",
      "email": "team@securityreviewready.com",
      "sameAs": [
        "https://twitter.com/securityreviewready",
        "https://linkedin.com/company/securityreviewready",
        "https://github.com/securityreviewready",
        "https://www.capterra.com/p/10294485/Security-Review-Ready/",
        "https://www.producthunt.com/products/security-review-ready",
        "https://www.saashub.com/security-review-ready"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "email": "team@securityreviewready.com",
        "url": "https://securityreviewready.com/#early-access"
      }
    }
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM context and documentation" />
        <link rel="ard" href="/.well-known/ard.json" />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="bg-[#FAF9F6] text-[#1A1C19] font-sans antialiased min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
