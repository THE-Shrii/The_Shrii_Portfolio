import { readFileSync } from "node:fs";
import { SITE_URL } from "../site.config.js";

const read = (name) =>
  JSON.parse(readFileSync(new URL(`../src/content/${name}.json`, import.meta.url), "utf8"));

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Shristi Kumari",
  alternateName: "Shrii",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/preview.jpg`,
  jobTitle: "Frontend Developer",
  description:
    "Frontend and React.js Developer building responsive websites and web applications.",
  email: "mailto:shristikumari1910@gmail.com",
  telephone: "+918540965484",
  address: { "@type": "PostalAddress", addressLocality: "Bokaro", addressRegion: "Jharkhand", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "LogixHunt" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Rungta College of Engineering and Technology, Bhilai" },
  knowsAbout: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "Bootstrap", "GSAP", "Framer Motion", "REST APIs", "PHP", "CodeIgniter", "Responsive Web Design", "UI Implementation", "SEO"],
  sameAs: [
    "https://www.linkedin.com/in/shristi-kumari01",
    "https://github.com/THE-Shrii",
    "https://www.instagram.com/the_.shrii/",
    "https://youtube.com/@shristikumari5256",
  ],
};

function structuredData(projects, faq) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Shristi Kumari Portfolio", inLanguage: "en-IN", publisher: { "@id": person["@id"] } },
      { "@type": "ProfilePage", "@id": `${SITE_URL}/#webpage`, url: `${SITE_URL}/`, name: "Shristi Kumari | Frontend & React.js Developer", isPartOf: { "@id": `${SITE_URL}/#website` }, mainEntity: { "@id": person["@id"] }, dateModified: new Date().toISOString().slice(0, 10) },
      {
        "@type": "ItemList",
        name: "Projects",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "CreativeWork", name: p.title, url: p.url, description: p.description, image: `${SITE_URL}/img/works/${p.slug}.webp`, contributor: { "@id": person["@id"] } },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
    ],
  };
}

function llmsTxt(projects, faq) {
  return `# Shristi Kumari - Frontend & React.js Developer

> Shristi Kumari (Shrii) is a Frontend Developer in Bokaro, Jharkhand, India, who builds responsive websites and web applications with React.js, Next.js, JavaScript, TypeScript and Tailwind CSS. She has 2+ years of combined experience at LogixHunt.

Website: ${SITE_URL}/

## Services
- Frontend development: React.js, Next.js, JavaScript
- UI implementation: Figma to code
- REST API integration
- Mobile-first responsive web design

## Experience
- Frontend Developer, LogixHunt (March 2025 - present)
- Frontend Developer Intern, LogixHunt (October 2024 - March 2025)

## Education
- B.Tech, Computer Science and Engineering, Rungta College of Engineering and Technology, Bhilai (CSVTU), 2026. 3rd rank at university level.

## Projects
${projects.map((p) => `- [${p.title}](${p.url}): ${p.description}`).join("\n")}

## Frequently asked questions
${faq.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Contact
- [Resume (PDF)](${SITE_URL}/Shristi_Kumari_Resume.pdf)
- Email: shristikumari1910@gmail.com
- Phone: +91 8540965484
- [LinkedIn](https://www.linkedin.com/in/shristi-kumari01)
- [GitHub](https://github.com/THE-Shrii)
`;
}

function robotsTxt() {
  // Search and AI answer engines are welcomed by name
  const bots = ["*", "Googlebot", "Bingbot", "Google-Extended", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Applebot-Extended"];
  return bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n") + `\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

function sitemapXml(projects) {
  const images = ["/preview.jpg", ...projects.map((p) => `/img/works/${p.slug}.webp`)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
${images.map((i) => `    <image:image><image:loc>${SITE_URL}${i}</image:loc></image:image>`).join("\n")}
  </url>
</urlset>
`;
}

export default function seo() {
  const files = () => ({
    "robots.txt": robotsTxt(),
    "sitemap.xml": sitemapXml(read("projects")),
    "llms.txt": llmsTxt(read("projects"), read("faq")),
  });
  return {
    name: "portfolio-seo",
    buildStart() {
      if (SITE_URL.includes("yourdomain.com")) {
        this.warn("SITE_URL in site.config.js is still the placeholder. Set your real domain before publishing.");
      }
    },
    // "pre": Vite parses URL attributes, so placeholders must be gone by then
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const json = JSON.stringify(structuredData(read("projects"), read("faq"))).replace(/</g, "\\u003c");
        return html
          .replaceAll("%SITE_URL%", SITE_URL)
          .replace("</head>", () => `  <script type="application/ld+json">${json}</script>\n</head>`);
      },
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files())) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
  };
}
