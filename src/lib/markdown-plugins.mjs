/**
 * Notes 用的两个小插件：
 * 1. remarkDisplayDollar：用 $$...$$ 写的公式一律按行间公式显示；与文字写在同一段时，拆成「文字 / 公式 / 文字」。
 * 2. rehypeMathNoBreak：公式后紧跟的标点不单独换到下一行。
 */

function walk(node, fn) {
  fn(node);
  if (node.children) node.children.forEach((child) => walk(child, fn));
}

const LEAD_PUNCT = /^\s*([.,;:!?，。；：、！？])/;

const displayMath = (value, position) => ({
  type: "math",
  value,
  position,
  data: {
    hName: "pre",
    hProperties: { className: ["math", "math-display"] },
    hChildren: [{ type: "element", tagName: "code", properties: { className: ["language-math", "math-display"] }, children: [{ type: "text", value }] }],
  },
});

/** 去掉段落片段首尾的换行和空白；只剩空白时返回空数组 */
const trimInline = (nodes) => {
  const list = nodes.filter((n) => n.type !== "break");
  if (list[0]?.type === "text") list[0] = { ...list[0], value: list[0].value.replace(/^\s+/, "") };
  const last = list.length - 1;
  if (list[last]?.type === "text") list[last] = { ...list[last], value: list[last].value.replace(/\s+$/, "") };
  const kept = list.filter((n) => !(n.type === "text" && n.value === ""));
  return kept.length ? kept : [];
};

export function remarkDisplayDollar() {
  return (tree, file) => {
    const source = String(file.value ?? "");
    const isDouble = (n) =>
      n.type === "inlineMath" &&
      n.position &&
      source.slice(n.position.start.offset, n.position.start.offset + 2) === "$$";

    walk(tree, (node) => {
      if (!node.children) return;
      const out = [];
      for (const child of node.children) {
        if (child.type !== "paragraph" || !child.children?.some(isDouble)) {
          out.push(child);
          continue;
        }
        // 段落里每个 $$...$$ 都拆成独立的行间公式，前后文字各自成段
        let buffer = [];
        let afterMath = false;
        const flush = () => {
          const kids = trimInline(buffer);
          if (kids.length) {
            // 公式后面接着写的文字：标记出来，排版时贴近公式
            const data = afterMath ? { hProperties: { className: ["math-cont"] } } : undefined;
            out.push({ type: "paragraph", children: kids, ...(data ? { data } : {}) });
          }
          buffer = [];
        };
        child.children.forEach((n, k) => {
          if (!isDouble(n)) {
            buffer.push(n);
            return;
          }
          flush();
          let value = n.value;
          const next = child.children[k + 1];
          if (next?.type === "text") {
            const m = next.value.match(LEAD_PUNCT);
            if (m) {
              value += /[\u3000-\uffff]/.test(m[1]) ? `\\text{${m[1]}}` : m[1];
              next.value = next.value.slice(m[0].length);
            }
          }
          out.push(displayMath(value, n.position));
          afterMath = true;
        });
        flush();
      }
      node.children = out;
    });
  };
}

const PUNCT = /^[.,;:!?，。；：、！？）)\]]/;

export function rehypeMathNoBreak() {
  return (tree) => {
    walk(tree, (node) => {
      if (!node.children) return;
      if ((node.properties?.className ?? []).includes("math-nowrap")) return;
      for (let i = 0; i < node.children.length - 1; i += 1) {
        const math = node.children[i];
        const next = node.children[i + 1];
        const isKatex = math.type === "element" && (math.properties?.className ?? []).includes("katex");
        if (!isKatex || next.type !== "text" || !PUNCT.test(next.value)) continue;
        const mark = next.value.match(PUNCT)[0];
        next.value = next.value.slice(mark.length);
        node.children[i] = {
          type: "element",
          tagName: "span",
          properties: { className: ["math-nowrap"] },
          children: [math, { type: "text", value: mark }],
        };
      }
    });
  };
}

const textOf = (node) =>
  node.type === "text" ? node.value : (node.children ?? []).map(textOf).join("");

const isBlank = (node) => node.type === "text" && node.value.trim() === "";

/**
 * 3. rehypeNoteBlocks：笔记段落样式标记
 *    - 以「**标签：**」开头的段落（全局图景、引入、动机、几何直觉等）加 note-callout，显示为浅底说明框；
 *    - 只含一张图片的段落加 note-figure；紧跟其后、整段为斜体的段落加 note-caption。
 */
export function rehypeNoteBlocks() {
  return (tree) => {
    walk(tree, (node) => {
      if (!node.children) return;
      let prevFigure = false;
      for (const child of node.children) {
        if (isBlank(child)) continue;
        if (child.type !== "element" || child.tagName !== "p") {
          prevFigure = false;
          continue;
        }
        const kids = child.children.filter((c) => !isBlank(c));
        const addClass = (name) => {
          const cls = child.properties.className ?? [];
          child.properties.className = [...cls, name];
        };
        const first = kids[0];
        if (first?.type === "element" && first.tagName === "strong" && /[:：]\s*$/.test(textOf(first))) {
          addClass("note-callout");
        }
        if (kids.length === 1 && first?.type === "element" && first.tagName === "img") {
          addClass("note-figure");
          prevFigure = true;
          continue;
        }
        if (prevFigure && kids.length === 1 && first?.type === "element" && first.tagName === "em") {
          addClass("note-caption");
        }
        prevFigure = false;
      }
    });
  };
}
