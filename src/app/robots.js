// TODO: keep this in sync with the siteUrl in layout.js
const siteUrl = "https://lithira-portfolio-sand.vercel.app";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
