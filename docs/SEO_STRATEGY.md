# SEO strategy

- Use server-rendered public content with unique titles/descriptions, canonical URLs, Open Graph, and Twitter metadata across `/`, `/services`, `/products`, `/portfolio`, `/industries`, `/about`, `/blog`, `/careers`, `/faq`, and `/contact`.
- Provide `sitemap.xml` and `robots.txt` rules that include only published public content and exclude `/admin/*`, `/api/*`, and `preview/index.html` (or ensure preview files are excluded from production indexing).
- Add JSON-LD structured data only where content supports it accurately:
  - `Organization` & `WebSite` for InnoDareDevil (`Dare to Innovate. Build Beyond.`).
  - `SoftwareApplication` for live products (**IndiChat for Organization** at `https://www.indichat.info/organization`, **IndiChat** at `https://www.indichat.info/`, **ServerHeartbeat** at `https://server-heartbeat.innodaredevil.com/`, and **GitSQL** at `https://git-sql.innodaredevil.com/`).
  - `FAQPage` and `Article` where eligible from published MongoDB records.
  - Do not invent physical street addresses, aggregate star ratings, or unverified company metrics in structured data.
- Use descriptive slugs, semantic headings (`h1` once per page), descriptive alt text, clear internal cross-links (e.g., connecting services to relevant flagship products), and crawlable pagination/filter strategy.
- Prevent drafts, scheduled posts, unpublished projects, and private inquiry data from indexing. Define redirects for changed slugs.
- Optimize fonts, SVG/image assets, and interactive client islands; measure Core Web Vitals and Lighthouse scores after Next.js redesign migration.
