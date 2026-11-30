import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import remarkCjkFriendly from "remark-cjk-friendly";
import { rehypeMathNoBreak, rehypeNoteBlocks, remarkDisplayDollar } from "./src/lib/markdown-plugins.mjs";
import rehypeKatex from "rehype-katex";

/** 与 `src/data/site.ts` 的站点域名保持一致，供 sitemap / 绝对 URL 使用 */
const defaultSiteUrl = "https://haoran-guo-home.github.io";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isProjectPage = repositoryName !== "" && !repositoryName.endsWith(".github.io");

export default defineConfig({
  site: process.env.SITE_URL ?? defaultSiteUrl,
  base: isProjectPage ? `/${repositoryName}` : "/",
  integrations: [sitemap()],
  /** Notes 中的 $...$ / $$...$$ 公式在构建时用 KaTeX 渲染；remark-cjk-friendly 修正中文标点旁 **加粗** 不生效的问题 */
  markdown: {
    remarkPlugins: [remarkMath, remarkDisplayDollar, remarkCjkFriendly],
    rehypePlugins: [rehypeKatex, rehypeMathNoBreak, rehypeNoteBlocks],
  },
});
