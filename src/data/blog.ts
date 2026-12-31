import { getCollection, type CollectionEntry } from 'astro:content';
import { apps } from './apps';

export type Article = CollectionEntry<'blog'>;

export interface Cluster {
  slug: Article['data']['app'];
  name: string;
  heading: string;
  intro: string;
  icon: string;
  tagline: string;
  /** App page on this site, when there is one. */
  page?: string;
  storeUrl: string;
}

const storeLink = (id: string, campaign: string) =>
  `https://apps.apple.com/app/apple-store/id${id}?pt=128082209&ct=${campaign}&mt=8`;

function fromApp(slug: Cluster['slug'], storeId: string): Cluster {
  const app = apps.find((item) => item.slug === slug)!;
  return {
    slug,
    name: app.name,
    heading: app.guides!.heading,
    intro: app.guides!.intro,
    icon: app.icon,
    tagline: app.tagline,
    page: `/${slug}/`,
    storeUrl: storeLink(storeId, `blog-${slug}`),
  };
}

/** Blog groups, in the order they show on /blog/. */
export const clusters: Cluster[] = [
  fromApp('sopora', '6778006318'),
  // Alimor has no page on this site yet, so its card leads to the App Store only.
  {
    slug: 'alimor',
    name: 'Alimor',
    heading: 'Food diary guides',
    intro: 'Clear answers on keeping a food and symptom diary, with filled-in examples to start from.',
    icon: '/blog/alimor-icon.png',
    tagline: 'Start with your next meal.',
    storeUrl: storeLink('6756018932', 'blog-alimor'),
  },
  fromApp('esynit', '6798789130'),
];

export const getCluster = (slug: string) => clusters.find((cluster) => cluster.slug === slug)!;

export const articlePath = (article: Article) => `/blog/${article.id}/`;

/** An app's articles, newest first. */
export async function getArticles(app: string): Promise<Article[]> {
  const articles = await getCollection('blog', (article) => article.data.app === app);
  return articles.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// English only: the language picker goes to the translated page given here, not to an article that does not exist.
export const blogAlternates = (path: string, translated = '/') => ({
  en: path,
  fr: `/fr${translated}`,
  es: `/es${translated}`,
  de: `/de${translated}`,
});
