import "./globals.css";

// TODO: replace with your actual Vercel URL (or custom domain once you have one)
const siteUrl = "https://lithira-portfolio-sand.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lithira Budvin — Firmware & Embedded Systems Engineer",
  description:
    "Portfolio of Lithira Budvin, Electronic & Telecommunication Engineering undergraduate specializing in firmware, embedded systems, and IoT product development.",
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Lithira Budvin — Firmware & Embedded Systems Engineer",
    description:
      "Portfolio of Lithira Budvin, Electronic & Telecommunication Engineering undergraduate specializing in firmware, embedded systems, and IoT product development.",
    url: siteUrl,
    siteName: "Lithira Budvin",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lithira Budvin — Firmware & Embedded Systems Engineer",
    description:
      "Portfolio of Lithira Budvin, Electronic & Telecommunication Engineering undergraduate specializing in firmware, embedded systems, and IoT product development.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "O7H1Pj6UMMtH3Om1k-gWqDcmao8Vx8b0pXfm7AwUf4Y",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
