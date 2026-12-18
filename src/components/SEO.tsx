import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'https://sm3-creative.com';
const DEFAULT_IMAGE = `${SITE}/og-image.png`;
const LOGO = `${SITE}/favicon.ico`;

interface PageSeo {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

const PAGES: Record<string, PageSeo> = {
  '/': {
    title: 'SM3 Creative | Digital Agency in Eswatini — Brand, Design & Strategy',
    description:
      "SM3 Creative is Eswatini's full-service digital agency in Manzini. Brand identity, web design, social media, content and marketing strategy that turn ideas into digital supremacy.",
    path: '/',
  },
  '/about': {
    title: 'About SM3 Creative | Our Philosophy & Values',
    description:
      'When it is emotional and personalised, it gets results. Learn how SM3 Creative reduces spend, increases leads and grows revenue for brands across Eswatini.',
    path: '/about',
  },
  '/services': {
    title: 'Services | Social, Web, Content & Marketing Strategy — SM3 Creative',
    description:
      'Social media management, web design & development, content creation, marketing strategies and consulting from SM3 Creative in Eswatini.',
    path: '/services',
  },
  '/projects': {
    title: 'Projects & Case Studies | SM3 Creative Work',
    description:
      'Explore recent work from SM3 Creative: brand identity, digital platforms, events and institutional websites across Eswatini and the region.',
    path: '/projects',
  },
  '/workflow': {
    title: 'Creative Design Workflow | How SM3 Creative Works',
    description:
      'From client briefing to final artwork — the efficient creative design workflow SM3 Creative uses to deliver exceptional results.',
    path: '/workflow',
  },
  '/contact': {
    title: 'Contact SM3 Creative | Free Consultation in Eswatini',
    description:
      'Book a free consultation with SM3 Creative. Phone (+268) 7812 1769, email marketing@sm3-creative.com. Based in Bosco, Manzini, Eswatini.',
    path: '/contact',
  },
  '/privacy': {
    title: 'Privacy Policy | SM3 Creative',
    description: 'Privacy policy for the SM3 Creative website and services.',
    path: '/privacy',
  },
  '/admin': {
    title: 'Admin | SM3 Creative',
    description: 'Content management for SM3 Creative.',
    path: '/admin',
    noindex: true,
  },
};

function setMeta(name: string, content: string, property = false) {
  const attr = property ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

function setJsonLd(id: string, data: object) {
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

/** Updates document head SEO tags on every route change. */
export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGES[pathname] || PAGES['/'];
    const fullUrl = `${SITE}${page.path}`;

    document.title = page.title;
    setMeta('description', page.description);
    setMeta(
      'robots',
      page.noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    setMeta('author', 'SM3 Creative');
    setMeta('geo.region', 'SZ-H');
    setMeta('geo.placename', 'Manzini, Eswatini');

    setMeta('og:title', page.title, true);
    setMeta('og:description', page.description, true);
    setMeta('og:url', fullUrl, true);
    setMeta('og:image', DEFAULT_IMAGE, true);
    setMeta('og:image:width', '1200', true);
    setMeta('og:image:height', '630', true);
    setMeta('og:image:alt', 'SM3 Creative — Digital Agency in Eswatini', true);
    setMeta('og:type', 'website', true);
    setMeta('og:site_name', 'SM3 Creative', true);
    setMeta('og:locale', 'en_SZ', true);

    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', page.title);
    setMeta('twitter:description', page.description);
    setMeta('twitter:image', DEFAULT_IMAGE);
    setMeta('twitter:image:alt', 'SM3 Creative — Digital Agency in Eswatini');

    setCanonical(fullUrl);

    setJsonLd('sm3-webpage', {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${fullUrl}#webpage`,
      url: fullUrl,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#organization` },
      inLanguage: 'en',
    });

    if (page.path !== '/' && !page.noindex) {
      setJsonLd('sm3-breadcrumb', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: page.title.split('|')[0].trim(), item: fullUrl },
        ],
      });
    } else {
      document.getElementById('sm3-breadcrumb')?.remove();
    }

    if (pathname === '/services') {
      setJsonLd('sm3-services', {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'SM3 Creative Services',
        itemListElement: [
          'Social Media Management',
          'Web Design & Development',
          'Content Creation & Management',
          'Marketing Strategies',
          'Consulting',
        ].map((name, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: {
            '@type': 'Service',
            name,
            provider: { '@type': 'Organization', name: 'SM3 Creative', url: SITE, logo: LOGO },
            areaServed: { '@type': 'Country', name: 'Eswatini' },
          },
        })),
      });
    } else {
      document.getElementById('sm3-services')?.remove();
    }

    if (pathname === '/contact') {
      setJsonLd('sm3-contact', {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: page.title,
        url: fullUrl,
        mainEntity: {
          '@type': 'Organization',
          name: 'SM3 Creative',
          telephone: '+268-7812-1769',
          email: 'marketing@sm3-creative.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Bosco',
            addressLocality: 'Manzini',
            addressCountry: 'SZ',
          },
        },
      });
    } else {
      document.getElementById('sm3-contact')?.remove();
    }
  }, [pathname]);

  return null;
}
