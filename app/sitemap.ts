import { slugList } from '@/lib/slugList';

export default function sitemap() {
  const baseUrl = 'https://howtogetridof.org';
  
  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
  ];

  // Dynamic problem pages
  const problemPages = slugList.map((slug) => ({
    url: `${baseUrl}/how-to-get-rid-of-${slug}.html`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...problemPages];
} 