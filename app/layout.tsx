import type { Metadata } from "next";
import { connection } from "next/server";
import "./globals.css";

const siteUrl = "https://myeyedocnow.com";
const pageTitle =
  "Dr. Dianna Cho, OD | Dry Eye Disease Specialist in Wayne, PA";
const pageDescription =
  "Personalized Dry Eye Disease diagnosis, treatment, and ocular surface care with Dr. Dianna Cho, OD. Serving Wayne, Radnor, and the Philadelphia Main Line.";

function getSocialPreviewOrigin() {
  const configuredOrigin =
    process.env.SOCIAL_PREVIEW_ORIGIN?.trim() || siteUrl;
  return new URL(configuredOrigin).origin;
}

function createPracticeStructuredData(socialImageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "The Dry Eye Doctor",
        publisher: { "@id": `${siteUrl}/#practice` },
        image: { "@id": `${siteUrl}/#primaryimage` },
      },
      {
        "@type": ["MedicalBusiness", "Optician"],
        "@id": `${siteUrl}/#practice`,
        name: "The Dry Eye Doctor",
        alternateName: "Dr. Dianna Cho, OD",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          "@id": `${siteUrl}/#logo`,
          url: `${siteUrl}/logo.svg`,
          contentUrl: `${siteUrl}/logo.svg`,
        },
        image: { "@id": `${siteUrl}/#primaryimage` },
        medicalSpecialty: "Optometry",
        knowsAbout: ["Dry Eye Disease", "Ocular surface disease"],
        telephone: "+14044353452",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Wayne",
          addressRegion: "PA",
          postalCode: "19087",
          addressCountry: "US",
        },
        employee: { "@id": `${siteUrl}/#dr-dianna-cho` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#dr-dianna-cho`,
        name: "Dr. Dianna Cho, OD",
        jobTitle: "Optometrist",
        worksFor: { "@id": `${siteUrl}/#practice` },
      },
      {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#primaryimage`,
        url: socialImageUrl,
        contentUrl: socialImageUrl,
        width: 1200,
        height: 630,
        caption: "The Dry Eye Doctor social preview",
      },
    ],
  };
}

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const socialPreviewOrigin = getSocialPreviewOrigin();
  const socialImageUrl = `${socialPreviewOrigin}/og-preview.png`;

  return {
    metadataBase: new URL(siteUrl),
    title: pageTitle,
    description: pageDescription,
    applicationName: "The Dry Eye Doctor",
    alternates: {
      canonical: "/",
    },
    icons: {
      icon: "/favicon.svg",
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      type: "website",
      url: socialPreviewOrigin,
      siteName: "The Dry Eye Doctor",
      images: [
        {
          url: socialImageUrl,
          width: 1200,
          height: 630,
          alt: "The Dry Eye Doctor social preview",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [socialImageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const socialImageUrl = `${getSocialPreviewOrigin()}/og-preview.png`;
  const practiceStructuredData = createPracticeStructuredData(socialImageUrl);

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(practiceStructuredData).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
