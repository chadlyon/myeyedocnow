import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://myeyedocnow.com"),
  title: "The Dry Eye Doctor | Dr. Dianna Cho, OD",
  description:
    "Thoughtful, personalized dry eye care for Wayne, Pennsylvania and the Main Line, with Dr. Dianna Cho, OD.",
  applicationName: "The Dry Eye Doctor",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "The Dry Eye Doctor | Dr. Dianna Cho, OD",
    description:
      "A more personal approach to dry eye care in Wayne and the Main Line.",
    type: "website",
    url: "https://myeyedocnow.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
