// TODO: keep this in sync with the siteUrl in layout.js
const siteUrl = "https://lithira-portfolio-sand.vercel.app";

export default function sitemap() {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
