import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://myeyedocnow.com";
const socialImageUrl = `${siteUrl}/og-preview.png`;
const pageTitle = "Dr. Dianna Cho, OD | Dry Eye Specialist in Wayne, PA";
const pageDescription =
  "Personalized dry eye diagnosis, treatment, and ocular surface care with Dr. Dianna Cho, OD. Serving Wayne, Radnor, and the Philadelphia Main Line.";

const practiceStructuredData = {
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
      knowsAbout: ["Dry eye", "Ocular surface disease"],
      telephone: "+14044353452",
      address: {
        "@type": "PostalAddress",
        streetAddress: "85 Old Eagle School Rd Ste 203",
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

export const metadata: Metadata = {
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
    url: siteUrl,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
