import type { Metadata } from "next";
import "./globals.css";

const practiceStructuredData = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "Optician"],
  name: "Dr. Dianna Cho, OD",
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
  url: "https://myeyedocnow.com",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://myeyedocnow.com"),
  title: "Dr. Dianna Cho, OD | Dry Eye Specialist in Wayne, PA",
  description:
    "Personalized dry eye diagnosis, treatment, and ocular surface care with Dr. Dianna Cho, OD. Serving Wayne, Radnor, and the Philadelphia Main Line.",
  applicationName: "The Dry Eye Doctor",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Dr. Dianna Cho, OD | Dry Eye Specialist in Wayne, PA",
    description:
      "Personalized dry eye diagnosis, treatment, and ocular surface care with Dr. Dianna Cho, OD. Serving Wayne, Radnor, and the Philadelphia Main Line.",
    type: "website",
    url: "https://myeyedocnow.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Dianna Cho, OD | Dry Eye Specialist in Wayne, PA",
    description:
      "Personalized dry eye diagnosis, treatment, and ocular surface care with Dr. Dianna Cho, OD. Serving Wayne, Radnor, and the Philadelphia Main Line.",
    images: ["/opengraph-image"],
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
