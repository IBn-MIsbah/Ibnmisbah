import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

interface MarkdownContentProps {
  content: string;
  variant?: "dark" | "theme" | "hypercard";
  className?: string;
}

export function MarkdownContent({
  content,
  variant = "hypercard",
  className,
}: MarkdownContentProps) {
  const isDark = variant === "dark";
  const isHyper = variant === "hypercard";

  const components: Components = {
    h1: ({ children }) => (
      <h1
        className={cn(
          "text-2xl md:text-3xl font-bold tracking-tight mt-8 mb-4 first:mt-0",
          isHyper && "font-display text-black",
          isDark && "text-white",
          !isHyper && !isDark && "text-foreground",
        )}
      >
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        className={cn(
          "text-xl md:text-2xl font-bold tracking-tight mt-7 mb-3 pb-2 first:mt-0",
          isHyper && "font-display text-black border-b-2 border-black",
          isDark && "text-white border-b border-white/10",
          !isHyper && !isDark && "text-foreground border-b border-border",
        )}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        className={cn(
          "text-lg md:text-xl font-semibold tracking-tight mt-6 mb-2.5",
          isHyper && "font-mono text-black",
          isDark && "text-white",
          !isHyper && !isDark && "text-foreground",
        )}
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4
        className={cn(
          "text-base font-semibold mt-5 mb-2",
          isHyper && "font-mono text-black",
          isDark && "text-neutral-100",
          !isHyper && !isDark && "text-foreground",
        )}
      >
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p
        className={cn(
          "leading-relaxed my-3.5 first:mt-0 last:mb-0",
          isHyper && "text-neutral-900",
          isDark && "text-neutral-300",
          !isHyper && !isDark && "text-foreground/90",
        )}
      >
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul
        className={cn(
          "list-disc pl-6 my-3.5 space-y-1.5",
          isHyper && "text-neutral-900",
          isDark && "text-neutral-300",
          !isHyper && !isDark && "text-foreground/90",
        )}
      >
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol
        className={cn(
          "list-decimal pl-6 my-3.5 space-y-1.5",
          isHyper && "text-neutral-900",
          isDark && "text-neutral-300",
          !isHyper && !isDark && "text-foreground/90",
        )}
      >
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    blockquote: ({ children }) => (
      <blockquote
        className={cn(
          "pl-4 my-4 italic",
          isHyper && "border-l-4 border-black bg-[#fafaf7] py-2 pr-3 text-black not-italic",
          isDark && "border-l-2 border-blue-500/60 text-neutral-300",
          !isHyper && !isDark && "border-l-2 border-primary/50 text-muted-foreground",
        )}
      >
        {children}
      </blockquote>
    ),
    pre: ({ children }) => (
      <pre
        className={cn(
          "my-4 overflow-x-auto p-4 text-xs md:text-sm font-mono leading-relaxed [&_code]:bg-transparent [&_code]:p-0 [&_code]:border-0 [&_code]:text-inherit",
          isHyper && "border-2 border-black bg-[#fafaf7] text-black",
          isDark && "rounded-xl border bg-black/70 border-white/10 text-neutral-200",
          !isHyper && !isDark && "rounded-xl border bg-muted border-border text-foreground",
        )}
      >
        {children}
      </pre>
    ),
    code: ({ children, className: codeClassName }) => (
      <code
        className={cn(
          "px-1.5 py-0.5 text-[0.875em] font-mono",
          isHyper && "border border-black/30 bg-[#fafaf7] text-black",
          isDark && "rounded bg-white/10 text-blue-300",
          !isHyper && !isDark && "rounded bg-muted text-foreground",
          codeClassName,
        )}
      >
        {children}
      </code>
    ),
    a: ({ href, children }) => {
      const isExternal =
        typeof href === "string" && /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className={cn(
            "underline underline-offset-4 transition-colors",
            isHyper && "text-black font-semibold hover:bg-black hover:text-white px-0.5",
            isDark && "text-blue-400 hover:text-blue-300",
            !isHyper && !isDark && "text-primary hover:text-primary/80",
          )}
        >
          {children}
        </a>
      );
    },
    hr: () => (
      <hr
        className={cn(
          "my-6",
          isHyper && "border-t-2 border-dotted border-black",
          isDark && "border-t border-white/10",
          !isHyper && !isDark && "border-t border-border",
        )}
      />
    ),
    table: ({ children }) => (
      <div
        className={cn(
          "my-5 overflow-x-auto",
          isHyper && "border-2 border-black",
          isDark && "rounded-lg border border-white/10",
          !isHyper && !isDark && "rounded-lg border border-border",
        )}
      >
        <table className="w-full text-left text-sm border-collapse">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead
        className={cn(
          isHyper && "bg-black text-white font-mono text-xs uppercase",
          isDark && "border-b bg-white/5 border-white/10 text-white",
          !isHyper && !isDark && "border-b bg-muted/60 border-border text-foreground",
        )}
      >
        {children}
      </thead>
    ),
    th: ({ children }) => (
      <th className="px-4 py-2.5 font-semibold">{children}</th>
    ),
    td: ({ children }) => (
      <td
        className={cn(
          "px-4 py-2.5 border-t",
          isHyper && "border-black text-black",
          isDark && "border-white/10 text-neutral-300",
          !isHyper && !isDark && "border-border text-foreground/90",
        )}
      >
        {children}
      </td>
    ),
    img: ({ src, alt }) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={typeof src === "string" ? src : undefined}
        alt={alt ?? ""}
        className={cn(
          "my-5 max-w-full",
          isHyper && "border-2 border-black",
          isDark && "rounded-xl border border-white/10",
          !isHyper && !isDark && "rounded-xl border border-border",
        )}
      />
    ),
  };

  return (
    <div className={cn("text-sm md:text-base", className)}>
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </Markdown>
    </div>
  );
}
