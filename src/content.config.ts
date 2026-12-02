import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const eventsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    endDate: z.date().optional(),
    time: z.string().optional(),
    location: z.string(),
    image: z.string().startsWith('/uploads/events/'),
    summary: z.string(),
    tags: z.array(z.string()).optional(),
    registrationLink: z.string().url().optional(),
    registrationRequired: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const newsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    pubDate: z.date(),
    description: z.string(),
    author: z.string().default("IHK Varazdin"),
    image: z.object({
      url: z.string().startsWith('/uploads/news/'),
      alt: z.string()
    }).optional(),
    tags: z.array(z.string()).default(["general"]),
    draft: z.boolean().default(false),
  }),
});

const siteInfoCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/siteInfo' }),
  schema: z.object({
    title: z.string(),
  }),
});

const gamesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    homeTeam: z.string(),
    awayTeam: z.string(),
    date: z.date(),
    time: z.string(),
    location: z.string(),
    isNextGame: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  events: eventsCollection,
  news: newsCollection,
  siteInfo: siteInfoCollection,
  games: gamesCollection,
};
