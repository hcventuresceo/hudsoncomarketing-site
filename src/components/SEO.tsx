import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

export function SEO({
  title = 'Hudson & Co. Growth Systems | More Jobs. Less Guesswork.',
  description = 'Hudson & Co. Growth Systems helps local service businesses get found, look professional, and turn interest into booked jobs — with websites, Google Business Profile setup, review systems, and branded materials.',
  path = '/',
  image = '/og-image.png',
}: SEOProps) {
  const baseUrl = 'https://www.hudsoncomarketing.com';
  const siteName = 'Hudson & Co. Growth Systems';

  useEffect(() => {
    document.title = title;

    const updateMetaTag = (property: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${property}"]`) as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, property);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMetaTag('description', description);
    updateMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', `${baseUrl}${path}`, true);
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', `${baseUrl}${image}`, true);
    updateMetaTag('og:site_name', siteName, true);
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', `${baseUrl}${image}`);
    updateMetaTag(
      'keywords',
      'local business marketing, Google Business Profile, review systems, branded materials, Hudson & Co Growth Systems',
    );
    updateMetaTag('author', 'Hudson & Co. Ventures Holdings LLC');

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${baseUrl}${path}`;
  }, [title, description, path, image]);

  return null;
}
