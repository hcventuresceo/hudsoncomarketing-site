import { useEffect } from 'react';
import { FAQ_ITEMS, faqAnswerText } from '../data/faq';
import { useRouter } from '../lib/router';

export function StructuredData() {
  const { path } = useRouter();

  useEffect(() => {
    const existing = document.getElementById('schema-faq');
    if (path !== '/faq') {
      existing?.remove();
      return;
    }

    const payload = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faqAnswerText(item),
        },
      })),
    };

    const script = existing ?? document.createElement('script');
    script.id = 'schema-faq';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(payload);
    if (!existing) document.head.appendChild(script);
  }, [path]);

  return null;
}
