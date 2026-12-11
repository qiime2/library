// Plain catalog text as HTML: escaped, `backticks` become inline code, and
// the word rachis is always set in monospace (but not in rachis-library etc.).
// Used by the Stacks page (/stacks) and the Spotlight.
export function fmt(text: string = ""): string {
  const escape = (t: string) =>
    t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return text
    .split("`")
    .map((part, i) =>
      i % 2
        ? `<code>${escape(part)}</code>`
        : escape(part).replace(/(?<![\w-])rachis(?![\w-])/g, "<code>rachis</code>"),
    )
    .join("");
}
