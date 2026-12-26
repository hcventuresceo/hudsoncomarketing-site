import { useEffect } from 'react';

export function StructuredData() {
  useEffect(() => {
    const baseUrl = 'https://www.hudsoncomarketing.com';

    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Hudson & Co. Ventures Holdings LLC',
      alternateName: ['Hudson & Co. Growth Systems', 'Hudson & Co Marketing'],
      url: `${baseUrl}/`,
      logo: `${baseUrl}/logo.png`,
      image: `${baseUrl}/og-image.png`,
      description:
        'Growth systems and branded materials for local service businesses.',
      sameAs: [
        'https://www.instagram.com/hcv_marketing/',
        'https://www.instagram.com/hudsoncomarketing',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Sales',
        email: 'admin@hudsoncoventures.com',
        url: `${baseUrl}/booking`,
      },
    };

    const serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Hudson & Co. Growth Systems',
      url: `${baseUrl}/`,
      image: `${baseUrl}/og-image.png`,
      logo: `${baseUrl}/logo.png`,
      areaServed: 'US',
      description:
        'Websites, Google Business Profile setup, review systems, and branded materials for local service businesses.',
    };

    const insertSchema = (id: string, schema: object) => {
      let script = document.getElementById(id) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    };

    insertSchema('schema-organization', organizationSchema);
    insertSchema('schema-service-business', serviceSchema);
  }, []);

  return null;
}
