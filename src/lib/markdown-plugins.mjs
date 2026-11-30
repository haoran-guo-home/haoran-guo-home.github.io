/**
 * Notes 用的两个小插件：
 * 1. remarkDisplayDollar：单独成段、写在一行里的 $$...$$ 按行间公式显示（Typora 等编辑器的习惯）。
 * 2. rehypeMathNoBreak：公式后紧跟的标点不单独换到下一行。
 */

function walk(node, fn) {
  fn(node);
  if (node.children) node.children.forEach((child) => walk(child, fn));
}

export function remarkDisplayDollar() {
  return (tree, file) => {
    const source = String(file.value ?? "");
    walk(tree, (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type !== "paragraph" || child.children?.length !== 1) return child;
        const math = child.children[0];
        if (math.type !== "inlineMath" || !math.position) return child;
        if (source.slice(math.position.start.offset, math.position.start.offset + 2) !== "$$") return child;
        return {
          type: "math",
          value: math.value,
          position: child.position,
          data: {
            hName: "pre",
            hProperties: { className: ["math", "math-display"] },
            hChildren: [{ type: "element", tagName: "code", properties: { className: ["language-math", "math-display"] }, children: [{ type: "text", value: math.value }] }],
          },
        };
      });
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
