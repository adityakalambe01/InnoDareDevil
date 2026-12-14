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
          '<span class="brand-mark" aria-hidden="true">ID</span>' +
          '<span>Inno<span style="color: var(--indigo);">Dare</span><span style="color: var(--crimson-deep);">Devil</span></span>' +
        '</a>' +
        '<nav class="header-nav" aria-label="Primary Navigation">' +
          '<div class="nav-item-wrap">' +
            '<a href="services.html" class="nav-link' + active("services.html") + '">Services</a>' +
            '<button class="nav-chevron-btn" type="button" data-mega="services" aria-expanded="false" aria-label="Toggle Services menu">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
            '</button>' +
          '</div>' +
          '<div class="nav-item-wrap">' +
            '<a href="products.html" class="nav-link' + active("products.html") + '">Products</a>' +
            '<button class="nav-chevron-btn" type="button" data-mega="products" aria-expanded="false" aria-label="Toggle Products menu">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
            '</button>' +
          '</div>' +
          '<a href="indichat-organization.html" class="nav-link nav-org' + active("indichat-organization.html") + '">' +
            '<span class="dot-pulse" aria-hidden="true"></span>IndiChat Org' +
          '</a>' +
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
      '<div class="mega-drawer" id="mega-services" role="region" aria-label="Services Menu">' +
        '<div class="container">' +
          '<div class="mega-grid">' +
            '<a href="services.html#product-engineering" class="mega-card"><div class="icon-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 16 4-4-4-4M6 8l-4 4 4 4m8.5-12-5 16"/></svg></div><div><h4>Product &amp; MVP Engineering</h4><p>Next.js, TypeScript, React, Node.js &amp; mobile launches built for speed and clarity.</p></div></a>' +
            '<a href="services.html#saas" class="mega-card"><div class="icon-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></svg></div><div><h4>Multi-Tenant SaaS Platforms</h4><p>Workspace isolation, RBAC permission boundaries, billing flows &amp; audit logs.</p></div></a>' +
            '<a href="services.html#ai" class="mega-card"><div class="icon-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v2h2a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-2v2a4 4 0 0 1-8 0v-2H6a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3h2V6a4 4 0 0 1 4-4Z"/></svg></div><div><h4>Applied AI, RAG &amp; Agents</h4><p>Citation-backed enterprise search, custom copilots &amp; bounded automation.</p></div></a>' +
            '<a href="services.html#cloud" class="mega-card"><div class="icon-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg></div><div><h4>Cloud, DevOps &amp; Telemetry</h4><p>Docker, Kubernetes, programmable DNS automation, uptime probes &amp; CI/CD.</p></div></a>' +
            '<a href="services.html#realtime" class="mega-card"><div class="icon-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><div><h4>Real-Time &amp; E2EE Architecture</h4><p>WebSockets, P2P WebRTC video/audio, co-editing &amp; device-side encryption.</p></div></a>' +
            '<a href="services.html#squads" class="mega-card"><div class="icon-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div><h4>Dedicated Squads &amp; QA</h4><p>Senior engineering squads under NDA with Playwright testing &amp; 100% IP transfer.</p></div></a>' +
          '</div>' +
        '</div>' +
        '<div class="mega-bar"><div class="container mega-bar-inner">' +
          '<span><strong>Engineering Services First</strong> — Custom client builds backed by NDA &amp; full source ownership.</span>' +
          '<a href="services.html" style="color: var(--indigo); font-weight: 700;">Explore Full Services Page →</a>' +
        '</div></div>' +
      '</div>' +
      '<div class="mega-drawer" id="mega-products" role="region" aria-label="Products Menu">' +
        '<div class="container">' +
          '<div class="mega-products-split">' +
            '<div class="mega-org-panel">' +
              '<div>' +
                '<span class="pill pill-dark-emerald"><span class="dot-pulse"></span>Flagship Highlight // indichat.info/organization</span>' +
                '<h3 style="font-family: var(--font-display); font-size: 1.45rem; margin-top: 14px;">IndiChat for Organization</h3>' +
                '<p style="margin-top: 8px; font-size: 0.9rem; color: var(--dark-secondary); line-height: 1.6;">One private E2EE app unifying Channels &amp; Huddles, Browser Video Meetings, Live Docs &amp; Kanban Boards, and Consent-First 12-Digit Remote Help.</p>' +
              '</div>' +
              '<div style="display: flex; flex-wrap: wrap; gap: 10px;">' +
                '<a href="indichat-organization.html" class="btn btn-emerald btn-sm">Open Spotlight Page →</a>' +
                '<a href="https://www.indichat.info/organization" target="_blank" rel="noopener noreferrer" class="btn btn-dark-glass btn-sm">Visit Live App ↗</a>' +
              '</div>' +
            '</div>' +
            '<div style="display: grid; gap: 10px;">' +
              '<a href="products.html#indichat" class="mega-card"><div class="icon-badge icon-badge-emerald"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><div><h4>IndiChat Messaging &amp; Calling</h4><p>v1.0 E2EE Liquid Glass chats, Moments, Circles, WebRTC calls &amp; ₹ Pay across 6+ OS.</p></div></a>' +
              '<a href="products.html#server-heartbeat" class="mega-card"><div class="icon-badge icon-badge-sky"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></div><div><h4>ServerHeartbeat</h4><p>Self-hosted HTTP/TCP/SSL &amp; /health probes, DNS zone APIs &amp; cron watchdogs.</p></div></a>' +
              '<a href="products.html#git-sql" class="mega-card"><div class="icon-badge icon-badge-emerald"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></div><div><h4>GitSQL</h4><p>GitHub-backed relational SQL databases with PostgreSQL Wire :5432/:6432 &amp; RBAC.</p></div></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="mega-bar"><div class="container mega-bar-inner">' +
          '<span><strong>Proof of Craft</strong> — All four platforms engineered &amp; operated in-house by InnoDareDevil.</span>' +
          '<a href="products.html" style="color: var(--emerald); font-weight: 700;">Browse Product Catalog →</a>' +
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
              '<span class="brand-mark" aria-hidden="true">ID</span>' +
              '<span>Inno<span style="color: var(--indigo-light);">Dare</span><span style="color: #f87171;">Devil</span></span>' +
            '</a>' +
            '<p style="margin-top: 14px; font-size: 0.9rem; max-width: 330px; line-height: 1.65;">' +
              'Dare to Innovate. Build Beyond. Custom software, SaaS, AI &amp; cloud engineering proven by our live platforms.' +
            '</p>' +
            '<p style="margin-top: 14px; font-family: var(--font-mono); font-size: 0.72rem; color: var(--dark-muted);">' +
              'Official contact email, offices &amp; legal pages load from Admin Site Settings once confirmed.' +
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
