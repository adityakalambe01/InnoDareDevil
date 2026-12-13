(function () {
  var current = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (!current || current === "preview") current = "index.html";

  function active(page) {
    return current === page ? " active" : "";
  }

  var headerSlot = document.getElementById("siteHeader");
  if (headerSlot) {
    headerSlot.className = "site-header";
    headerSlot.innerHTML =
      '<div class="container header-inner">' +
        '<a href="index.html" class="brand-lockup" aria-label="InnoDareDevil Home">' +
          '<span class="brand-square" aria-hidden="true">ID</span>' +
          '<span>InnoDareDevil</span>' +
        '</a>' +
        '<nav class="header-nav" aria-label="Primary Navigation">' +
          '<div class="nav-item-wrap">' +
            '<a href="services.html" class="nav-link' + active("services.html") + '">Services</a>' +
            '<button class="nav-chevron-btn" type="button" data-mega="services" aria-expanded="false" aria-label="Expand Services menu">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
            '</button>' +
          '</div>' +
          '<div class="nav-item-wrap">' +
            '<a href="products.html" class="nav-link' + (current === "products.html" || current === "indichat-organization.html" ? " active" : "") + '">Products</a>' +
            '<button class="nav-chevron-btn" type="button" data-mega="products" aria-expanded="false" aria-label="Expand Products menu">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
            '</button>' +
          '</div>' +
          '<a href="indichat-organization.html" class="nav-link' + active("indichat-organization.html") + '" style="color: var(--emerald); font-weight: 600;">IndiChat Org</a>' +
          '<a href="work.html" class="nav-link' + active("work.html") + '">Work</a>' +
          '<a href="about.html" class="nav-link' + active("about.html") + '">About</a>' +
          '<a href="insights.html" class="nav-link' + active("insights.html") + '">Insights</a>' +
        '</nav>' +
        '<div class="header-right">' +
          '<a href="contact.html" class="btn btn-indigo btn-sm header-cta">Start a Project →</a>' +
          '<button class="mobile-toggle" id="mobileToggle" type="button" aria-label="Toggle Menu" aria-expanded="false">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';
  }

  var megaSlot = document.getElementById("siteMegas");
  if (megaSlot) {
    megaSlot.innerHTML =
      '<div class="mega-backdrop" id="megaBackdrop"></div>' +
      '<div class="mega-drawer" id="mega-services" role="region" aria-label="Services Navigation">' +
        '<div class="container">' +
          '<div class="mega-grid">' +
            '<a href="services.html#product-engineering" class="mega-cell"><span class="mono-index">01</span><h4>Product &amp; MVP Engineering</h4><p>Full-stack Next.js, TypeScript, React, Node.js &amp; mobile engineering built for scale.</p></a>' +
            '<a href="services.html#saas" class="mega-cell"><span class="mono-index">02</span><h4>Multi-Tenant SaaS Platforms</h4><p>Workspace isolation, RBAC matrices, subscription control planes &amp; audit trails.</p></a>' +
            '<a href="services.html#ai" class="mega-cell"><span class="mono-index">03</span><h4>Applied AI, RAG &amp; Agents</h4><p>Citation-backed enterprise retrieval, LLM copilots &amp; bounded workflow automation.</p></a>' +
            '<a href="services.html#cloud" class="mega-cell"><span class="mono-index">04</span><h4>Cloud, DevOps &amp; Telemetry</h4><p>Docker/Kubernetes, programmable DNS, uptime probing &amp; CI/CD automation.</p></a>' +
            '<a href="services.html#realtime" class="mega-cell"><span class="mono-index">05</span><h4>Real-Time &amp; E2EE Architecture</h4><p>WebSockets, P2P WebRTC video/audio, co-editing canvases &amp; device-side encryption.</p></a>' +
            '<a href="services.html#squads" class="mega-cell"><span class="mono-index">06</span><h4>Dedicated Squads &amp; QA</h4><p>Senior engineering capacity under mutual NDA with Playwright QA &amp; 100% IP transfer.</p></a>' +
          '</div>' +
        '</div>' +
        '<div class="mega-bar"><div class="container mega-bar-inner">' +
          '<span><strong>Engineering Services First</strong> — Custom client architectures backed by NDA &amp; full source ownership.</span>' +
          '<a href="services.html" style="color: var(--indigo); font-weight: 700;">View Full Services Catalog →</a>' +
        '</div></div>' +
      '</div>' +
      '<div class="mega-drawer" id="mega-products" role="region" aria-label="Products Navigation">' +
        '<div class="container">' +
          '<div class="mega-products-split">' +
            '<div class="mega-org-panel">' +
              '<div>' +
                '<span class="tag-chip tag-dark-emerald">Flagship Highlight // indichat.info/organization</span>' +
                '<h3 style="font-family: var(--font-display); font-size: 1.45rem; margin-top: 14px;">IndiChat for Organization</h3>' +
                '<p style="margin-top: 8px; font-size: 0.9rem; color: var(--dark-secondary); line-height: 1.6;">5-in-1 private team app unifying Channels &amp; Huddles, Browser Video Meetings, Shared Docs &amp; Kanban Boards, and Consent-First 12-Digit Remote Help.</p>' +
              '</div>' +
              '<div style="display: flex; flex-wrap: wrap; gap: 10px;">' +
                '<a href="indichat-organization.html" class="btn btn-emerald btn-sm">Inspect Flagship Page →</a>' +
                '<a href="https://www.indichat.info/organization" target="_blank" rel="noopener noreferrer" class="btn btn-dark-outline btn-sm">Open Live Site ↗</a>' +
              '</div>' +
            '</div>' +
            '<div style="display: grid;">' +
              '<a href="products.html#indichat" class="mega-cell" style="border-right: none;"><span class="mono-index" style="color: var(--emerald);">v1.0 // MESSAGING</span><h4>IndiChat App</h4><p>E2EE Liquid Glass messaging, 24h Moments, Circles, P2P WebRTC calls &amp; ₹ Pay across 6+ OS.</p></a>' +
              '<a href="products.html#server-heartbeat" class="mega-cell" style="border-right: none;"><span class="mono-index" style="color: var(--emerald);">LIVE // SELF-HOSTED</span><h4>ServerHeartbeat</h4><p>HTTP/TCP/SSL &amp; /health probes, DNS propagation &amp; zone APIs, and cron watchdogs.</p></a>' +
              '<a href="products.html#git-sql" class="mega-cell" style="border-right: none; border-bottom: none;"><span class="mono-index" style="color: var(--emerald);">LIVE // WIRE v3.0</span><h4>GitSQL</h4><p>Relational SQL databases stored in your own GitHub repos with PostgreSQL Wire :5432/:6432.</p></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="mega-bar"><div class="container mega-bar-inner">' +
          '<span><strong>Proof of Craft</strong> — All four platforms engineered &amp; operated in-house by InnoDareDevil.</span>' +
          '<a href="products.html" style="color: var(--emerald); font-weight: 700;">Explore All Products →</a>' +
        '</div></div>' +
      '</div>' +
      '<div class="mobile-drawer" id="mobileDrawer" aria-label="Mobile Navigation">' +
        '<div style="display: grid; gap: 12px;">' +
          '<a href="index.html" style="padding: 10px 0; border-bottom: 1px solid var(--line-light); font-weight: 600;">Home</a>' +
          '<a href="services.html" style="padding: 10px 0; border-bottom: 1px solid var(--line-light); font-weight: 600;">Services</a>' +
          '<a href="indichat-organization.html" class="btn btn-emerald">Highlight: IndiChat Organization →</a>' +
          '<a href="products.html" style="padding: 10px 0; border-bottom: 1px solid var(--line-light); font-weight: 600;">All Products (IndiChat, ServerHeartbeat, GitSQL)</a>' +
          '<a href="work.html" style="padding: 10px 0; border-bottom: 1px solid var(--line-light); font-weight: 600;">Work &amp; Architecture</a>' +
          '<a href="about.html" style="padding: 10px 0; border-bottom: 1px solid var(--line-light); font-weight: 600;">About Company</a>' +
          '<a href="insights.html" style="padding: 10px 0; border-bottom: 1px solid var(--line-light); font-weight: 600;">Engineering Insights</a>' +
          '<a href="contact.html" class="btn btn-indigo">Start a Project →</a>' +
        '</div>' +
      '</div>';
  }

  var footerSlot = document.getElementById("siteFooter");
  if (footerSlot) {
    footerSlot.className = "site-footer";
    footerSlot.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<a href="index.html" class="brand-lockup" style="color: #fff;">' +
              '<span class="brand-square" aria-hidden="true" style="background: #18181b; border: 1px solid rgba(255,255,255,0.2);">ID</span>' +
              '<span>InnoDareDevil</span>' +
            '</a>' +
            '<p style="margin-top: 14px; font-size: 0.9rem; max-width: 320px; line-height: 1.65;">' +
              'Dare to Innovate. Build Beyond. Custom software, SaaS, AI &amp; cloud engineering proven by live production platforms.' +
            '</p>' +
            '<p style="margin-top: 14px; font-family: var(--font-mono); font-size: 0.72rem; color: var(--dark-muted);">' +
              'Official contact email, office details &amp; legal pages load from Admin Site Settings once confirmed.' +
            '</p>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Engineering Services</h4>' +
            '<ul class="footer-links">' +
              '<li><a href="services.html#product-engineering">Product &amp; MVP Engineering</a></li>' +
              '<li><a href="services.html#saas">Multi-Tenant SaaS Systems</a></li>' +
              '<li><a href="services.html#ai">Applied AI, RAG &amp; Agents</a></li>' +
              '<li><a href="services.html#cloud">Cloud, DevOps &amp; Telemetry</a></li>' +
              '<li><a href="services.html#realtime">Real-Time &amp; E2EE</a></li>' +
              '<li><a href="services.html#squads">Dedicated Squads &amp; QA</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Live Products</h4>' +
            '<ul class="footer-links">' +
              '<li><a href="indichat-organization.html" style="color: var(--emerald-mint); font-weight: 600;">IndiChat Organization (Highlight) →</a></li>' +
              '<li><a href="https://www.indichat.info/organization" target="_blank" rel="noopener noreferrer">indichat.info/organization ↗</a></li>' +
              '<li><a href="https://www.indichat.info/" target="_blank" rel="noopener noreferrer">IndiChat App ↗</a></li>' +
              '<li><a href="https://server-heartbeat.innodaredevil.com/" target="_blank" rel="noopener noreferrer">ServerHeartbeat ↗</a></li>' +
              '<li><a href="https://git-sql.innodaredevil.com/" target="_blank" rel="noopener noreferrer">GitSQL ↗</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Company</h4>' +
            '<ul class="footer-links">' +
              '<li><a href="index.html">Home</a></li>' +
              '<li><a href="work.html">Work &amp; Architecture</a></li>' +
              '<li><a href="about.html">About &amp; Principles</a></li>' +
              '<li><a href="insights.html">Engineering Insights</a></li>' +
              '<li><a href="about.html#faq">FAQ</a></li>' +
              '<li><a href="contact.html">Contact &amp; Scoping</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-meta">' +
          '<span>© 2026 InnoDareDevil · Dare to Innovate. Build Beyond.</span>' +
          '<span>Multipage UI Preview (<code style="font-family: var(--font-mono);">preview/</code>) · <a href="#top" style="color: #fff;">Back to top ↑</a></span>' +
        '</div>' +
      '</div>';
  }
})();
