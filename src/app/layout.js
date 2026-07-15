import "./globals.css";

export const metadata = {
  title: "Lithira Budvin — Firmware & Embedded Systems Engineer",
  description:
    "Portfolio of Lithira Budvin, Electronic & Telecommunication Engineering undergraduate specializing in firmware, embedded systems, and IoT product development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
