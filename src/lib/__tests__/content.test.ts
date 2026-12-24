import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { prisma } from '@/lib/prisma';
import {
  getHeroContent,
  getHowItWorksContent,
  getPublishedFaqs,
  getPublishedTestimonials,
} from '@/lib/content';
import { DEFAULT_HERO_PAIRS, PREVIOUS_ROTATING_HERO_HEADLINES } from '@/lib/hero-content';
import { HOME_HEADLINE } from '@/lib/offers';
import { HOME_FAQS } from '@/lib/home-faq';

vi.mock('@/lib/prisma', () => ({
  prisma: {
    siteContent: {
      findUnique: vi.fn(),
    },
    faqItem: {
      findMany: vi.fn(),
    },
    testimonial: {
      findMany: vi.fn(),
    },
  },
}));

describe('Content Queries', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllEnvs();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('getHeroContent', () => {
    it('should return a saved rotating list from the DB', async () => {
      const mockContent = {
        id: '1',
        key: 'home-hero',
        value: {
          headline: 'Ignored once pairs exist',
          subheadline: 'Also ignored',
          pairs: [
            { headline: 'Test Headline', subheadline: 'Test Subheadline' },
            { headline: 'Second', subheadline: 'Second line' },
          ],
          primaryCtaLabel: 'Primary CTA',
          primaryCtaUrl: '/test',
          secondaryCtaLabel: 'Secondary CTA',
          secondaryCtaUrl: 'mailto:test@example.com',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(prisma.siteContent.findUnique).mockResolvedValue(mockContent as any);

      const result = await getHeroContent();

      expect(result.headline).toBe('Test Headline');
      expect(result.subheadline).toBe('Test Subheadline');
      expect(result.pairs).toHaveLength(2);
      expect(result.primaryCtaLabel).toBe('Primary CTA');
    });

    it('should use the built-in pairs when the stored row is the old single headline', async () => {
      vi.mocked(prisma.siteContent.findUnique).mockResolvedValue({
        id: '1',
        key: 'home-hero',
        value: {
          headline: "Stop losing hours to tools that don't talk to each other.",
          subheadline:
            "CerpaMedia helps business owners get practical web apps, AI, and automation — with a clear plan first, fixed scope when you build, and you own the accounts and code.",
          primaryCtaLabel: 'Keep me',
          primaryCtaUrl: '/consult',
          secondaryCtaLabel: '',
          secondaryCtaUrl: '',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      } as any);

      const result = await getHeroContent();

      expect(result.headline).toBe(DEFAULT_HERO_PAIRS[0].headline);
      expect(result.pairs.map((pair) => pair.headline)).toEqual(
        DEFAULT_HERO_PAIRS.map((pair) => pair.headline),
      );
      expect(result.primaryCtaLabel).toBe('Keep me');
      expect(result.primaryCtaUrl).toBe('/consult');
    });

    it('should ignore a customized single headline when no rotating list is saved', async () => {
      vi.mocked(prisma.siteContent.findUnique).mockResolvedValue({
        id: '1',
        key: 'home-hero',
        value: {
          headline: 'A headline someone wrote in the old editor',
          subheadline: 'And their supporting line.',
          primaryCtaLabel: 'Talk',
          primaryCtaUrl: '/contact',
          secondaryCtaLabel: '',
          secondaryCtaUrl: '',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      } as any);

      const result = await getHeroContent();

      expect(result.headline).toBe(DEFAULT_HERO_PAIRS[0].headline);
      expect(result.pairs).toHaveLength(DEFAULT_HERO_PAIRS.length);
      expect(result.primaryCtaLabel).toBe('Talk');
      expect(result.primaryCtaUrl).toBe('/contact');
    });

    it('should return fallback on DB error', async () => {
      vi.mocked(prisma.siteContent.findUnique).mockRejectedValue(new Error('DB error'));

      const result = await getHeroContent();

      expect(result.headline).toBe(DEFAULT_HERO_PAIRS[0].headline);
      expect(result.pairs).toHaveLength(DEFAULT_HERO_PAIRS.length);
    });

    it('should return fallback if content not found', async () => {
      vi.mocked(prisma.siteContent.findUnique).mockResolvedValue(null);

      const result = await getHeroContent();

      expect(result.headline).toBe(DEFAULT_HERO_PAIRS[0].headline);
      expect(result.pairs).toHaveLength(DEFAULT_HERO_PAIRS.length);
      expect(result.primaryCtaLabel).toBe("");
      expect(result.primaryCtaUrl).toBe("");
      expect(result.secondaryCtaLabel).toBe("");
      expect(result.secondaryCtaUrl).toBe("");
    });

    it('replaces the previous rotating headlines without a preview overlay', async () => {
      vi.mocked(prisma.siteContent.findUnique).mockResolvedValue({
        id: '1',
        key: 'home-hero',
        value: {
          pairs: PREVIOUS_ROTATING_HERO_HEADLINES.map((headline) => ({
            headline,
            subheadline: 'Old supporting line.',
          })),
          primaryCtaLabel: 'Book a call',
          primaryCtaUrl: '/consult',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      } as any);

      const result = await getHeroContent();

      expect(result.headline).toBe(HOME_HEADLINE);
      expect(result.pairs).toHaveLength(1);
      expect(result.primaryCtaLabel).toBe('Book a call');
    });

    it('on a Vercel preview overlays the proposed hero and keeps CMS links', async () => {
      vi.stubEnv('VERCEL_ENV', 'preview');
      vi.mocked(prisma.siteContent.findUnique).mockResolvedValue({
        id: '1',
        key: 'home-hero',
        value: {
          pairs: [
            { headline: 'Live CMS headline', subheadline: 'Live CMS supporting line.' },
          ],
          primaryCtaLabel: 'Book a call',
          primaryCtaUrl: '/consult',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      } as any);

      const result = await getHeroContent();

      expect(result.headline).toBe(DEFAULT_HERO_PAIRS[0].headline);
      expect(result.headline).not.toBe('Live CMS headline');
      expect(result.primaryCtaLabel).toBe('Book a call');
      expect(result.primaryCtaUrl).toBe('/consult');
      vi.unstubAllEnvs();
    });
  });

  describe('getHowItWorksContent', () => {
    it('should return how-it-works content from DB', async () => {
      const mockContent = {
        id: '2',
        key: 'home-how-it-works',
        value: {
          steps: [
            { title: 'Step 1', description: 'Description 1' },
            { title: 'Step 2', description: 'Description 2' },
          ],
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(prisma.siteContent.findUnique).mockResolvedValue(mockContent as any);

      const result = await getHowItWorksContent();

      expect(result.steps).toHaveLength(2);
      expect(result.steps[0].title).toBe('Step 1');
    });

    it('should return fallback on error', async () => {
      vi.mocked(prisma.siteContent.findUnique).mockRejectedValue(new Error('DB error'));

      const result = await getHowItWorksContent();

      expect(result.steps).toHaveLength(3);
      expect(result.steps[0].title).toBe('Clarity before code');
    });
  });

  describe('getPublishedFaqs', () => {
    it('should return published FAQs', async () => {
      const mockFaqs = [
        {
          id: '1',
          question: 'Q1',
          answer: 'A1',
          sortOrder: 0,
        },
        {
          id: '2',
          question: 'Q2',
          answer: 'A2',
          sortOrder: 1,
        },
      ];

      vi.mocked(prisma.faqItem.findMany).mockResolvedValue(mockFaqs as any);

      const result = await getPublishedFaqs();

      expect(result).toHaveLength(2);
      expect(result[0].question).toBe('Q1');

      expect(prisma.faqItem.findMany).toHaveBeenCalledWith({
        where: {
          published: true,
          deletedAt: null,
        },
        orderBy: [
          { sortOrder: 'asc' },
          { createdAt: 'asc' },
        ],
        select: expect.any(Object),
      });
    });

    it('should return the approved homepage FAQs on error', async () => {
      vi.mocked(prisma.faqItem.findMany).mockRejectedValue(new Error('DB error'));

      const result = await getPublishedFaqs();

      expect(result).toHaveLength(HOME_FAQS.length);
      expect(result[0].question).toBe(HOME_FAQS[0].question);
    });

    it('should return the approved homepage FAQs when none are published', async () => {
      vi.mocked(prisma.faqItem.findMany).mockResolvedValue([]);

      const result = await getPublishedFaqs();

      expect(result).toEqual(HOME_FAQS);
    });
  });

  describe('getPublishedTestimonials', () => {
    it('should return published testimonials', async () => {
      const mockTestimonials = [
        {
          id: '1',
          name: 'John Doe',
          role: 'CEO',
          quote: 'Great service',
          link: 'https://example.com',
          sortOrder: 0,
        },
      ];

      vi.mocked(prisma.testimonial.findMany).mockResolvedValue(mockTestimonials as any);

      const result = await getPublishedTestimonials();

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('John Doe');

      expect(prisma.testimonial.findMany).toHaveBeenCalledWith({
        where: {
          published: true,
          deletedAt: null,
        },
        orderBy: [
          { sortOrder: 'asc' },
          { createdAt: 'asc' },
        ],
        select: expect.any(Object),
      });
    });

    it('should return empty array on error', async () => {
      vi.mocked(prisma.testimonial.findMany).mockRejectedValue(new Error('DB error'));

      const result = await getPublishedTestimonials();

      expect(result).toEqual([]);
    });
  });
});
