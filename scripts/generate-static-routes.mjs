#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const distDir = path.join(projectRoot, 'dist');
const templatePath = path.join(distDir, 'index.html');
const metadataPath = path.join(projectRoot, 'src', 'content', 'routesMetadata.json');
const serviceFaqsPath = path.join(projectRoot, 'src', 'content', 'serviceFaqs.json');

if (!fs.existsSync(templatePath)) {
  console.error(`[static-routes] Error: ${templatePath} not found. Run 'vite build' first.`);
  process.exit(1);
}

if (!fs.existsSync(metadataPath)) {
  console.error(`[static-routes] Error: ${metadataPath} not found.`);
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');
const routes = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
const serviceFaqs = fs.existsSync(serviceFaqsPath)
  ? JSON.parse(fs.readFileSync(serviceFaqsPath, 'utf8'))
  : {};

const SITE_URL = 'https://vooolabs.in';

const CONTACT_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "How does VOOO LABS' 40%-30%-30% milestone schedule work?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every custom build starts with a 40% advance to design and deploy an interactive Live Frontend Prototype on staging for UI/UX sign-off. Milestone 2 (30%) covers backend APIs and databases. Milestone 3 (30%) covers QA, launch, and full private GitHub handover.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who owns the source code, domain, and cloud hosting accounts?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The client retains 100% legal ownership and copyright of all custom source code, database schemas, domains, and cloud infrastructure in their corporate name with zero recurring lock-in.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does VOOO LABS provide GEO and AEO alongside Google SEO?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Alongside Technical Google SEO and Google Maps Local SEO, we engineer Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) with JSON-LD entity graphs, llms.txt files, and structured answers so ChatGPT, Perplexity, Claude, and Google AI Overviews cite your business.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are typical delivery timelines and post-launch support terms?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Project time is decided after we see the project and shared clearly, in writing with the price, before work starts. No fixed-time guarantee for every project. Every launch includes a 30-day complimentary bug-fix support window.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who will handle my project?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You message VOOO LABS and our team handles your project step by step, with a proper bill for every payment from our own billing software.',
      },
    },
  ],
};

function buildBreadcrumbs(routePath, routeTitle) {
  const items = [{ name: 'Home', url: `${SITE_URL}/` }];
  if (routePath.startsWith('/services/')) {
    items.push({ name: 'Services', url: `${SITE_URL}/services` });
  } else if (routePath.startsWith('/seo-ai/')) {
    items.push({ name: 'SEO, GEO & AEO', url: `${SITE_URL}/seo-ai` });
  } else if (routePath === '/about/vrushabh-shinde') {
    items.push({ name: 'About VOOO LABS', url: `${SITE_URL}/about` });
  } else if (routePath.startsWith('/legal/') && routePath !== '/legal/terms') {
    items.push({ name: 'Legal Policies', url: `${SITE_URL}/legal/terms` });
  }
  if (routePath !== '/') {
    items.push({ name: routeTitle.split('|')[0].trim(), url: `${SITE_URL}${routePath}` });
  }
  return items;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

console.log(`[static-routes] Generating pre-rendered HTML shells for ${routes.length} public routes...`);

let generatedCount = 0;

for (const route of routes) {
  const { path: routePath, title, description, h1, summary } = route;
  const canonicalUrl = `${SITE_URL}${routePath === '/' ? '/' : routePath}`;

  if (title.length > 65) {
    console.warn(`[static-routes] Warning: Title for '${routePath}' exceeds 65 chars (${title.length}): "${title}"`);
  }

  let html = templateHtml;

  // Title & descriptions
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`
  );

  if (routePath === '/guides/small-business-website-cost-maharashtra') {
    html = html.replace(/<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/i, '<meta property="og:type" content="article" />');
  }

  if (routePath === '/about/vrushabh-shinde') {
    const founderImage = `${SITE_URL}/images/vrushabh-shinde.jpg`;
    html = html
      .replace(/<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/i, '<meta property="og:type" content="profile" />')
      .replace(/<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/i, `<meta property="og:image" content="${founderImage}" />`)
      .replace(/<meta\s+property="og:image:secure_url"\s+content="[\s\S]*?"\s*\/>/i, `<meta property="og:image:secure_url" content="${founderImage}" />`)
      .replace(/<meta\s+property="og:image:type"\s+content="[\s\S]*?"\s*\/>/i, '<meta property="og:image:type" content="image/jpeg" />')
      .replace(/<meta\s+property="og:image:width"\s+content="[\s\S]*?"\s*\/>/i, '<meta property="og:image:width" content="800" />')
      .replace(/<meta\s+property="og:image:height"\s+content="[\s\S]*?"\s*\/>/i, '<meta property="og:image:height" content="1000" />')
      .replace(/<meta\s+property="og:image:alt"\s+content="[\s\S]*?"\s*\/>/i, '<meta property="og:image:alt" content="Vrushabh Santosh Shinde, founder of VOOO LABS" />')
      .replace(/<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/i, `<meta name="twitter:image" content="${founderImage}" />`);
  }

  // Inject route-level WebPage + BreadcrumbList + optional FAQPage schema for static crawlers & LLMs
  const crumbs = buildBreadcrumbs(routePath, title);
  const routeGraph = [
    {
      '@type': routePath === '/about' ? 'AboutPage' : routePath === '/about/vrushabh-shinde' ? 'ProfilePage' : routePath === '/guides/small-business-website-cost-maharashtra' ? 'Article' : 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      author: { '@id': `${SITE_URL}/#organization` },
      datePublished: routePath === '/guides/small-business-website-cost-maharashtra' ? '2027-01-01' : '2026-01-15',
      dateModified: routePath === '/guides/small-business-website-cost-maharashtra' ? '2027-01-01' : '2026-12-28',
      ...((routePath === '/about' || routePath === '/about/vrushabh-shinde') ? { mainEntity: { '@id': `${SITE_URL}/#founder` } } : {}),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'header p'],
      },
    },
  ];

  if (routePath === '/about' || routePath === '/about/vrushabh-shinde') {
    routeGraph.push({
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: 'Vrushabh Santosh Shinde',
      alternateName: 'Vrushabh Shinde',
      jobTitle: 'Founder & Systems Architect',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      url: 'https://vooolabs.in/about/vrushabh-shinde',
      image: 'https://vooolabs.in/images/vrushabh-shinde.jpg',
      sameAs: [
        'https://www.linkedin.com/in/vrushabh-shinde-43338125b/',
        'https://vrushabhshinde-portfolio.netlify.app/',
        'https://www.instagram.com/vrushyxx/',
      ],
      knowsAbout: [
        'Custom Web Development',
        'Business Software Architecture',
        'TypeScript & React',
        'PostgreSQL',
        'Technical SEO',
        'Generative Engine Optimization (GEO)',
        'Answer Engine Optimization (AEO)',
      ],
    });
  }

  if (routePath.startsWith('/services') || routePath.startsWith('/seo-ai') || routePath.startsWith('/website-company-in-')) {
    routeGraph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: title.split('|')[0].trim(),
      serviceType: routePath.startsWith('/seo-ai')
        ? 'SEO, GEO, AEO & Search Discovery Engineering'
        : 'Custom Web & Business Software Engineering',
      url: canonicalUrl,
      description,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: [
        { '@type': 'State', name: 'Maharashtra' },
        { '@type': 'City', name: 'Pune' },
        { '@type': 'City', name: 'Mumbai' },
        { '@type': 'City', name: 'Nashik' },
        { '@type': 'City', name: 'Kolhapur' },
        { '@type': 'City', name: 'Satara' },
        { '@type': 'City', name: 'Sangli' },
        { '@type': 'City', name: 'Solapur' },
        { '@type': 'Country', name: 'India' },
      ],
    });
  }

  if (crumbs.length > 1) {
    routeGraph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: c.name,
        item: c.url,
      })),
    });
  }

  if (Array.isArray(serviceFaqs[routePath]) && serviceFaqs[routePath].length > 0) {
    routeGraph.push({
      '@type': 'FAQPage',
      mainEntity: serviceFaqs[routePath].map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (routePath === '/contact') {
    routeGraph.push(CONTACT_FAQ_SCHEMA);
  }

  const routeSchemaTag = `\n    <script id="static-route-schema" type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': routeGraph,
  })}</script>\n  </head>`;

  html = html.replace(/\s*<\/head>/i, routeSchemaTag);

  // Semantic crawler pre-mount fallback inside #root (visually hidden only prior to hydration)
  const semanticShell = `
    <div class="sr-only" style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;">
      <h1>${escapeHtml(h1)}</h1>
      <p>${escapeHtml(summary)}</p>
      <p>VOOO LABS is an online web and software studio serving businesses across Maharashtra, India. Custom business websites, web apps and client portals, CRM, ERP, GST and inventory software, and technical Google SEO, GEO and AEO — zero templates, zero lock-in, 100% code ownership.</p>
      ${(serviceFaqs[routePath] || []).map((item) => `<h2>${escapeHtml(item.question)}</h2><p>${escapeHtml(item.answer)}</p>`).join('')}
      <nav aria-label="Quick links">
        <a href="/">Home</a>
        <a href="/services">Services</a>
        <a href="/services/websites">Websites</a>
        <a href="/services/web-apps">Web Apps</a>
        <a href="/services/business-software">Software</a>
        <a href="/seo-ai">SEO, GEO &amp; AEO</a>
        <a href="/products">Products</a>
        <a href="/about">About</a>
        <a href="/about/vrushabh-shinde">Vrushabh Shinde, Founder of VOOO LABS</a>
        <a href="/contact">Contact</a>
      </nav>
    </div>`;

  const rootOpenTag = '<div id="root">';
  const rootIndex = html.indexOf(rootOpenTag);
  const bodyEndIndex = html.indexOf('</body>', rootIndex);

  if (rootIndex !== -1 && bodyEndIndex !== -1) {
    html = html.slice(0, rootIndex) + `${rootOpenTag}${semanticShell}</div>\n  ` + html.slice(bodyEndIndex);
  } else {
    html = html.replace(
      /<div id="root">[\s\S]*?<\/div>/i,
      `<div id="root">${semanticShell}</div>`
    );
  }

  if (routePath === '/') {
    fs.writeFileSync(templatePath, html, 'utf8');
  } else {
    const targetDir = path.join(distDir, routePath.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');

    const targetFile = path.join(distDir, `${routePath.replace(/^\//, '')}.html`);
    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, html, 'utf8');
  }

  generatedCount++;
  console.log(`  ✓ [${String(title.length).padStart(2)} chars] ${routePath.padEnd(28)} -> <h1>: "${h1}"`);
}

// Generate static 404.html shell with raw-HTML noindex, follow to prevent soft-404 indexation
let notFoundHtml = templateHtml;
notFoundHtml = notFoundHtml.replace(/<title>[\s\S]*?<\/title>/i, '<title>Page Not Found (404) | VOOO LABS</title>');
notFoundHtml = notFoundHtml.replace(
  /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
  '<meta name="description" content="The requested page could not be found on VOOO LABS website." />'
);
notFoundHtml = notFoundHtml.replace(
  /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
  '<meta name="robots" content="noindex, follow" />'
);
notFoundHtml = notFoundHtml.replace(/\s*<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i, '');
notFoundHtml = notFoundHtml.replace(/\s*<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i, '');
notFoundHtml = notFoundHtml.replace(
  /<div id="root"><\/div>/i,
  `<div id="root"><div class="sr-only" style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;"><h1>Sorry, We Could Not Find That Page.</h1></div></div>`
);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`[static-routes] Successfully generated ${generatedCount} static route HTML files + 404.html (noindex) with WebPage/Service/Breadcrumb/FAQ schemas.`);
