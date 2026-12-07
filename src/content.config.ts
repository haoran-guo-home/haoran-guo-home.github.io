import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const publicationLinksSchema = z.object({
  paper: z.string().url().optional(),
  preprint: z.string().url().optional(),
  code: z.string().url().optional(),
  slides: z.string().url().optional(),
  project: z.string().url().optional(),
  doi: z.string().url().optional(),
});

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    year: z.number().int(),
    category: z.enum(["publication", "working-paper", "work-in-progress"]),
    venue: z.string().optional(),
    status: z.string().optional(),
    abstract: z.string().optional(),
    /**
     * 条目下方圆点列表；若提供 highlight，则以栗色显示奖项名等前缀（字重与说明行一致）。
     */
    bullets: z
      .array(
        z.object({
          text: z.string(),
          highlight: z.string().optional(),
        }),
      )
      .optional(),
    /** 媒体报道等多条外链，展示在条目圆点列表末尾 */
    mediaLinks: z
      .array(
        z.object({
          label: z.string(),
          href: z.string().url(),
          tail: z.string().optional(),
        }),
      )
      .optional(),
    links: publicationLinksSchema.optional().default({}),
    featured: z.boolean().optional().default(false),
    /** 手动排序：数字小的在前；不写的排在有数字的后面 */
    sortOrder: z.number().int().optional(),
    hidden: z.boolean().optional().default(false),
  }),
});

/**
 * 知识点笔记：每篇笔记一个文件夹，`en.md` 为英文版，`zh.md` 为中文版（可只写其一）。
 * 例：src/content/notes/martingale-basics/en.md
 */
const notes = defineCollection({
  loader: glob({ pattern: "**/{en,zh}.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    /** 所属系列名称（中英文文件各写各自语言的名称）；可不写 */
    series: z.string().optional(),
    /** 系列之间的排序序号（小的在前）；可不写 */
    seriesOrder: z.number().int().optional(),
    /** 排序序号，用于排序和上一篇 / 下一篇 */
    order: z.number().int(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    /** true 时不在线上显示 */
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = {
  publications,
  notes,
};
