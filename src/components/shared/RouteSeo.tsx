import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTE_SEO_MAP, type RouteMetadata } from '../../content/routesMetadata';
import serviceFaqs from '../../content/serviceFaqs.json';

type ServiceFaqRoute = keyof typeof serviceFaqs;

interface BreadcrumbItem {
  name: string;
  url: string;
}

const SITE_URL = 'https://vooolabs.in';
const DEFAULT_IMAGE = `${SITE_URL}/og-preview.png`;
const FOUNDER_IMAGE = `${SITE_URL}/images/vrushabh-shinde.jpg`;

const ROUTE_SEO: Record<string, RouteMetadata> = ROUTE_SEO_MAP;

const ROUTE_BREADCRUMBS: Record<string, BreadcrumbItem[]> = {
  '/services': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services` },
  ],
  '/services/websites': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services` },
    { name: 'Business Websites', url: `${SITE_URL}/services/websites` },
  ],
  '/services/web-apps': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services` },
    { name: 'Custom Web Apps & Portals', url: `${SITE_URL}/services/web-apps` },
  ],
  '/services/pwa-software': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services` },
    { name: 'PWA Software', url: `${SITE_URL}/services/pwa-software` },
  ],
  '/services/android-apps': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services` },
    { name: 'Android Apps', url: `${SITE_URL}/services/android-apps` },
  ],
  '/services/business-software': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services` },
    { name: 'Custom Business Software', url: `${SITE_URL}/services/business-software` },
  ],
  '/seo-ai': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'SEO, GEO & AEO', url: `${SITE_URL}/seo-ai` },
  ],
  '/seo-ai/google-seo': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'SEO, GEO & AEO', url: `${SITE_URL}/seo-ai` },
    { name: 'Technical Google SEO', url: `${SITE_URL}/seo-ai/google-seo` },
  ],
  '/seo-ai/ai-search': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'SEO, GEO & AEO', url: `${SITE_URL}/seo-ai` },
    { name: 'ChatGPT, GEO & AI Search (AEO)', url: `${SITE_URL}/seo-ai/ai-search` },
  ],
  '/seo-ai/google-maps': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'SEO, GEO & AEO', url: `${SITE_URL}/seo-ai` },
    { name: 'Google Maps Local Authority', url: `${SITE_URL}/seo-ai/google-maps` },
  ],
  '/seo-ai/google-ads': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'SEO, GEO & AEO', url: `${SITE_URL}/seo-ai` },
    { name: 'Targeted Google Search Ads', url: `${SITE_URL}/seo-ai/google-ads` },
  ],
  '/about': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'About VOOO LABS', url: `${SITE_URL}/about` },
  ],
  '/about/vrushabh-shinde': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'About VOOO LABS', url: `${SITE_URL}/about` },
    { name: 'Vrushabh Shinde', url: `${SITE_URL}/about/vrushabh-shinde` },
  ],
  '/about/co-founders': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'About VOOO LABS', url: `${SITE_URL}/about` },
    { name: 'Co-Founders', url: `${SITE_URL}/about/co-founders` },
  ],
  '/website-company-in-pune': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Website Company in Pune', url: `${SITE_URL}/website-company-in-pune` },
  ],
  '/website-company-in-mumbai': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Website Company in Mumbai', url: `${SITE_URL}/website-company-in-mumbai` },
  ],
  '/website-company-in-nashik': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Website Company in Nashik', url: `${SITE_URL}/website-company-in-nashik` },
  ],
  '/website-company-in-kolhapur': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Website Company in Kolhapur', url: `${SITE_URL}/website-company-in-kolhapur` },
  ],
  '/website-company-in-satara': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Website Company in Satara', url: `${SITE_URL}/website-company-in-satara` },
  ],
  '/website-company-in-sangli': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Website Company in Sangli', url: `${SITE_URL}/website-company-in-sangli` },
  ],
  '/website-company-in-solapur': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Website Company in Solapur', url: `${SITE_URL}/website-company-in-solapur` },
  ],
  '/guides/small-business-website-cost-maharashtra': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Small Business Website Cost Guide', url: `${SITE_URL}/guides/small-business-website-cost-maharashtra` },
  ],
  '/guides/website-vs-instagram-google-profile-maharashtra': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Website vs Instagram vs Google Profile Guide', url: `${SITE_URL}/guides/website-vs-instagram-google-profile-maharashtra` },
  ],
  '/contact': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Contact Studio', url: `${SITE_URL}/contact` },
  ],
  '/legal/terms': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Scope & Delivery Terms', url: `${SITE_URL}/legal/terms` },
  ],
  '/legal/refunds': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Legal Policies', url: `${SITE_URL}/legal/terms` },
    { name: 'Milestone Refund Policy', url: `${SITE_URL}/legal/refunds` },
  ],
  '/legal/ip-ownership': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Legal Policies', url: `${SITE_URL}/legal/terms` },
    { name: 'IP & Source Code Transfer', url: `${SITE_URL}/legal/ip-ownership` },
  ],
  '/legal/privacy': [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Legal Policies', url: `${SITE_URL}/legal/terms` },
    { name: 'Data Privacy & NDA', url: `${SITE_URL}/legal/privacy` },
  ],
};

function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMetaTag(attrName: 'name' | 'property', attrValue: string) {
  const element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (element) element.remove();
}

function setCanonical(url: string | null) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!url) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setRouteJsonLd(
  breadcrumbs: BreadcrumbItem[] | undefined,
  meta: RouteMetadata,
  canonicalUrl: string,
  resolvedPath: string,
  isNotFound: boolean
) {
  const SCRIPT_ID = 'route-breadcrumb-schema';
  const existingStatic = document.getElementById('static-route-schema');
  if (existingStatic) existingStatic.remove();

  let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;

  if (isNotFound) {
    if (script) script.remove();
    return;
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': resolvedPath === '/about' ? 'AboutPage' : resolvedPath === '/about/vrushabh-shinde' ? 'ProfilePage' : resolvedPath.startsWith('/guides/') ? 'Article' : 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      author: { '@id': `${SITE_URL}/#organization` },
      datePublished: resolvedPath.startsWith('/guides/') ? '2027-01-01' : '2026-01-15',
      dateModified: resolvedPath.startsWith('/guides/') ? '2027-01-01' : '2026-12-28',
      ...((resolvedPath === '/about' || resolvedPath === '/about/vrushabh-shinde') ? { mainEntity: { '@id': `${SITE_URL}/#founder` } } : {}),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'header p'],
      },
    },
  ];

  if (resolvedPath === '/about' || resolvedPath === '/about/vrushabh-shinde') {
    graph.push({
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

  if (resolvedPath.startsWith('/services') || resolvedPath.startsWith('/seo-ai') || resolvedPath.startsWith('/website-company-in-')) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: meta.title.split('|')[0].trim(),
      serviceType: resolvedPath.startsWith('/seo-ai')
        ? 'SEO, GEO, AEO & Search Discovery Engineering'
        : 'Custom Web & Business Software Engineering',
      url: canonicalUrl,
      description: meta.description,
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

  if (breadcrumbs && breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  const matchedServiceFaqs = serviceFaqs[resolvedPath as ServiceFaqRoute];
  if (matchedServiceFaqs && matchedServiceFaqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: matchedServiceFaqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (resolvedPath === '/contact') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: "How does VOOO LABS' 40%-30%-30% milestone schedule work?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every custom build starts with a 40% advance to design and deploy an interactive Live Frontend Prototype on private staging for UI/UX sign-off. Milestone 2 (30%) covers backend APIs and databases. Milestone 3 (30%) covers QA, production launch, and full private GitHub handover.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who owns the source code, domain, and cloud hosting accounts?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You hold 100% legal ownership and copyright of all custom source code, database schemas, domains, and cloud infrastructure in your corporate name with zero recurring license lock-in.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does VOOO LABS provide GEO and AEO along with Google SEO?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Alongside Technical Google SEO and Google Maps Local SEO, we engineer Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) with JSON-LD @graph schemas, llms.txt documentation, and structured answers so ChatGPT, Perplexity, Claude, and Google AI Overviews cite your business.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are typical delivery timelines and post-launch support terms?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Project time is decided after we see the project and is shared clearly, in writing with the price, before work starts. We do not promise the same fixed time for every project. Every launch includes a 30-day complimentary bug-fix support window so your team settles in smoothly.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who will work directly on my project?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'VOOO LABS is an online company serving businesses across Maharashtra. Our team handles your project step by step, with a proper bill for every payment from our own billing software. Project time is decided after we see the project.',
          },
        },
      ],
    });
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  if (!script) {
    script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

export default function RouteSeo() {
  const location = useLocation();

  useEffect(() => {
    const rawPath = location.pathname;
    const normalizedPath = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
    const resolvedPath = normalizedPath === '/legal' ? '/legal/terms' : normalizedPath;

    const matchedMeta = ROUTE_SEO[resolvedPath];
    const isNotFound = !matchedMeta;

    const meta: RouteMetadata = matchedMeta || {
      path: rawPath,
      title: 'Page Not Found (404) | VOOO LABS',
      description: 'The requested page could not be found on VOOO LABS website.',
      h1: 'Sorry, We Could Not Find That Page.',
      summary: 'The link may have moved, expired, or been mistyped. Explore our core services or contact VOOO LABS directly.',
    };

    const canonicalUrl = `${SITE_URL}${resolvedPath === '/' ? '/' : resolvedPath}`;

    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);

    if (isNotFound) {
      setMetaTag('name', 'robots', 'noindex, follow');
      setCanonical(null);
      removeMetaTag('property', 'og:url');
    } else {
      setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      setCanonical(canonicalUrl);
      setMetaTag('property', 'og:url', canonicalUrl);
    }

    const isFounderPage = resolvedPath === '/about/vrushabh-shinde';
    const shareImage = isFounderPage ? FOUNDER_IMAGE : DEFAULT_IMAGE;
    setMetaTag('property', 'og:type', isFounderPage ? 'profile' : resolvedPath.startsWith('/guides/') ? 'article' : 'website');
    setMetaTag('property', 'og:site_name', 'VOOO LABS');
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:image', shareImage);
    setMetaTag('property', 'og:image:secure_url', shareImage);
    setMetaTag('property', 'og:image:type', isFounderPage ? 'image/jpeg' : 'image/png');
    setMetaTag('property', 'og:image:alt', isFounderPage ? 'Vrushabh Santosh Shinde, founder of VOOO LABS' : 'VOOO LABS');
    setMetaTag('property', 'og:image:width', isFounderPage ? '800' : '1200');
    setMetaTag('property', 'og:image:height', isFounderPage ? '1000' : '630');

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    removeMetaTag('name', 'twitter:site');
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', shareImage);

    setRouteJsonLd(ROUTE_BREADCRUMBS[resolvedPath], meta, canonicalUrl, resolvedPath, isNotFound);
  }, [location.pathname]);

  return null;
}
