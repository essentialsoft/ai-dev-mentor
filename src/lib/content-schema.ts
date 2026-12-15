import { z } from "zod";

const text = z.string().trim().min(1);
const textList = z.array(text);
const link = text.refine((value) => /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(value), "Use an HTTP(S), mailto, site-relative, or anchor link");
const id = z.number().int().positive();
const difficulty = z.enum(["Beginner", "Intermediate", "Advanced", "Expert"]);
const card = z.object({ title: text, description: text });
const iconCard = card.extend({ icon: text });
const namedCard = z.object({ name: text, description: text });
const action = z.object({ label: text, href: link, ariaLabel: text.optional() });
const courseId = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase course slug");
const courseIds = z.array(courseId);
const courseGroup = z.object({ title: text.optional(), courseIds });
const track = z.object({
  title: text,
  icon: text,
  optional: z.boolean().optional(),
  topics: textList,
  courseGroups: z.array(courseGroup.extend({ title: text })),
});
const careerGuideSection = z.object({
  title: text,
  items: z.array(z.object({ title: text, byLevel: z.record(text, textList.min(1)) })).min(1),
});

export const lessonSchema = z.object({
  id,
  duration: text,
  prerequisites: text,
  objectives: textList,
  content: z.array(z.object({ section: text, topics: textList })),
  practicalExercises: textList,
});

export const contentSchemas = {
  "site.md": z.object({
    brand: text,
    metadata: z.object({
      title: text,
      description: text,
      author: text,
      shareDescription: text,
      shareImage: link,
      twitterAccount: text,
    }),
    navigation: z.array(z.object({
      label: text,
      href: text.regex(/^\/(?!\/)/, "Use a site-relative link beginning with /"),
      icon: text,
      highlight: z.boolean().optional(),
    })),
    login: z.object({
      title: text,
      description: text,
      formTitle: text,
      formDescription: text,
      features: z.array(card),
    }),
    notFound: z.object({ title: text, description: text, returnLabel: text }),
  }),
  "home.md": z.object({
    hero: z.object({
      badge: text,
      lead: text,
      emphasis: text,
      trailing: text,
      primaryAction: text,
      secondaryAction: text,
      features: z.array(iconCard),
    }),
    curriculum: card.extend({ callToAction: text, viewModule: text, comingSoon: text }),
  }),
  "about.md": z.object({
    title: text,
    mission: card,
    featuresTitle: text,
    features: z.array(iconCard),
    stats: z.array(z.object({ number: text, label: text })),
    learning: z.object({
      title: text,
      topicsTitle: text,
      topics: textList,
      approachTitle: text,
      approaches: z.array(iconCard),
    }),
    journey: z.object({ title: text, steps: z.array(card.extend({ difficulty })) }),
    callToAction: card.extend({ label: text }),
  }),
  "training-resources.md": z.object({
    title: text,
    tagline: text,
    actionsTitle: text,
    actions: z.array(card),
    freeTraining: z.object({
      title: text,
      subtitle: text,
      startLabel: text,
      items: z.array(namedCard.extend({ type: text, link })),
    }),
    licensedTraining: card.extend({ licenseLabel: text, items: z.array(namedCard) }),
    enterpriseTools: card.extend({
      tools: z.array(z.object({ name: text, purpose: text, contact: text })),
    }),
    certification: card.extend({
      steps: z.array(card.extend({ instructions: textList })),
    }),
    hr: action,
    support: card.extend({ items: z.array(iconCard.extend({ action })) }),
  }),
  "learning-path.md": z.object({
    title: text,
    hubLabel: text,
    relatedModulesLabel: text,
    knowledgeAreas: z.array(z.object({
      id,
      title: text,
      icon: text,
      position: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
      courseModules: z.array(id),
      resources: z.object({
        udemy: textList.optional(),
        github: z.array(z.object({ name: text, url: link })).optional(),
        pluralsight: textList.optional(),
        youtube: textList.optional(),
        papers: textList.optional(),
      }),
    })),
    connections: z.array(z.object({ from: id, to: id })),
    quickActions: z.array(iconCard.extend({ action: action.optional(), status: text.optional() })),
  }),
  "curriculum.md": z.object({
    modules: z.array(card.extend({
      id,
      icon: text,
      difficulty,
      topics: textList,
      available: z.boolean().default(false),
    })),
    lessonTemplate: z.object({
      author: text,
      date: text,
      aboutLabel: text,
      objectivesLabel: text,
      objectivesDescription: text,
      resources: z.array(card),
      startLabel: text,
      downloadLabel: text,
    }),
  }),
  "software-development-path.md": z.object({
    title: text,
    attribution: text,
    pageTitle: text,
    labels: z.object({
      career: text,
      tracks: text,
      track: text,
      expectation: text,
      courses: text,
      optional: text,
    }),
    levels: z.array(z.object({
      id: text,
      role: text,
      focus: text,
      expectation: text.optional(),
      courseIds: courseIds.default([]),
      skills: z.array(z.object({ id: text, title: text, topics: textList, courseIds: courseIds.default([]) })),
    })).min(1),
    tracks: z.object({
      foundations: track,
      frontend: track,
      backend: track,
      "full-stack": track,
      "applied-ai": track,
    }),
  }),
  "gale-udemy-courses.md": z.object({
    courses: z.record(courseId, z.object({ title: text, duration: text, focus: text })),
  }),
  "esi-career-guide.md": z.object({
    career: z.array(careerGuideSection),
  }),
};

export type ContentFile = keyof typeof contentSchemas;
export type ContentData<File extends ContentFile> = z.infer<(typeof contentSchemas)[File]>;
export type LessonData = z.infer<typeof lessonSchema>;
export type CourseGroup = z.infer<typeof courseGroup>;
export type MarkdownDocument<Data> = { data: Data; html: string };
