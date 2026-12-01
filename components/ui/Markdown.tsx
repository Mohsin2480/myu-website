import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders admin-written markdown safely: raw HTML is never rendered (react-markdown escapes
 * it), unsafe URLs are stripped by the default URL transform, and images are dropped so
 * descriptions can't hotlink outside files.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-brand">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        disallowedElements={["img"]}
        unwrapDisallowed
        components={{
          a: ({ href, children: c }) => {
            const external = /^https?:\/\//.test(href ?? "");
            return (
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}>
                {c}
                {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </a>
            );
          },
          h1: ({ children: c }) => <h2>{c}</h2>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
