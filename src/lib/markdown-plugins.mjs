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
