import { getCollection, type CollectionEntry } from "astro:content";

export type NoteEntry = CollectionEntry<"notes">;
export type Lang = "en" | "zh";

export interface Note {
  slug: string;
  en?: NoteEntry;
  zh?: NoteEntry;
  /** 用于排序和分组的主版本：优先英文 */
  primary: NoteEntry;
}

/** 预览时设置 SHOW_DRAFTS=1 可显示草稿 */
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === "1";

export async function getNotes(): Promise<Note[]> {
  const entries = await getCollection("notes", ({ data }) => showDrafts || !data.draft);
  const bySlug = new Map<string, Partial<Note>>();
  for (const entry of entries) {
    const [slug, file] = entry.id.split("/");
    const lang = file.replace(/\.md$/, "") as Lang;
    const note = bySlug.get(slug) ?? { slug };
    note[lang] = entry;
    bySlug.set(slug, note);
  }
  return [...bySlug.values()]
    .map((note) => ({ ...note, primary: (note.en ?? note.zh)! }) as Note)
    .sort(
      (a, b) =>
        (a.primary.data.series ?? "").localeCompare(b.primary.data.series ?? "") ||
        a.primary.data.order - b.primary.data.order,
    );
}

/** 按系列分组，系列顺序按该系列最早一篇的日期 */
export function groupBySeries(notes: Note[]) {
  const groups = new Map<string, Note[]>();
  for (const note of notes) {
    const key = note.primary.data.series ?? "";
    groups.set(key, [...(groups.get(key) ?? []), note]);
  }
  return [...groups.values()].sort(
    (a, b) =>
      Math.min(...a.map((n) => n.primary.data.date.getTime())) -
      Math.min(...b.map((n) => n.primary.data.date.getTime())),
  );
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export const formatDateZh = (date: Date) =>
  `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
