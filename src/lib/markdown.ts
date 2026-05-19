/**
 * Preprocess Obsidian-flavored markdown for web rendering.
 * Transforms wikilinks, callouts, and embedded tags.
 */

export function preprocessMarkdown(content: string): string {
  let result = content;

  // Transform Obsidian callouts: > [!type] ... → <div class="callout callout-type"> ...
  result = result.replace(
    /^>\s*\[!(\w+)\]\s*(.*)$(?:\n(?:>.*$)*)?/gm,
    (match, type, title) => {
      const lines = match.split("\n");
      const bodyLines = lines
        .map((line: string) => line.replace(/^>\s?/, ""))
        .filter((line: string) => !line.startsWith(`[!${type}]`));
      const body = bodyLines.join("\n").trim();
      return `<div class="callout callout-${type.toLowerCase()}">\n\n**${title || type}**\n\n${body}\n\n</div>`;
    }
  );

  // Transform [[link|text]] → [text](/link)
  result = result.replace(
    /\[\[([^\]|]+)\|([^\]]+)\]\]/g,
    (_, link, text) => `[${text}](${link.trim()})`
  );

  // Transform [[link]] → [link](/link)
  result = result.replace(
    /\[\[([^\]]+)\]\]/g,
    (_, link) => `[${link}](${link.trim()})`
  );

  // Clean up excessive blank lines
  result = result.replace(/\n{4,}/g, "\n\n\n");

  return result;
}

export const contentTypes = [
  { value: "PAGE", label: "页面" },
  { value: "PROJECT", label: "项目/论文" },
  { value: "WIKI_ENTRY", label: "Wiki 条目" },
  { value: "BOOK", label: "书籍" },
  { value: "INTEREST", label: "兴趣" },
  { value: "BLOG", label: "博客" },
] as const;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w一-鿿]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
