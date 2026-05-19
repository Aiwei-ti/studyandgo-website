import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { preprocessMarkdown } from "@/lib/markdown";
import type { Components } from "react-markdown";

const components: Components = {
  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    }
    return <a href={href} {...props}>{children}</a>;
  },
};

export default function MarkdownRenderer({ content }: { content: string }) {
  const processed = preprocessMarkdown(content);

  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={components}
      >
        {processed}
      </ReactMarkdown>
    </div>
  );
}
