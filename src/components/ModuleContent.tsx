import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Heading {
  level: number;
  text: string;
}

export const ModuleContent = () => {
  const [searchParams] = useSearchParams();
  const path = searchParams.get("path");
  const [content, setContent] = useState<string | null>(null);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (path) {
      const fetchMarkdownContent = async () => {
        setIsLoading(true);
        setError(null);
        const baseUrl = "https://raw.githubusercontent.com/essentialsoft/ai-training-content/refs/heads/main";
        const url = `${baseUrl}${path}.md`;
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`Failed to fetch content (status: ${response.status})`);
          }
          const markdown = await response.text();
          setContent(markdown);
          setHeadings(extractHeadings(markdown));
        } catch (err) {
          if (err instanceof Error) {
            setError(err.message);
          } else {
            setError("An unknown error occurred.");
          }
        } finally {
          setIsLoading(false);
        }
      };

      fetchMarkdownContent();
    } else {
      setError("No content path provided in the URL.");
    }
  }, [path]);

  const extractHeadings = (markdown: string): Heading[] => {
    const headingRegex = /^(##|###) (.+)$/gm;
    const headings: Heading[] = [];
    let match;
    while ((match = headingRegex.exec(markdown)) !== null) {
      headings.push({ level: match[1].length, text: match[2] });
    }
    return headings;
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-foreground mb-4">Loading...</h1>
        <p className="text-muted-foreground">Fetching content, please wait.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Content</h1>
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-foreground mb-4">No Content</h1>
        <p className="text-muted-foreground">There is no content to display.</p>
      </div>
    );
  }

  return (
    <div className="flex gap-8 max-w-[1440px] mx-auto">
      {headings.length > 0 && (
        <aside className="w-64 flex-shrink-0">
          <div className="bg-muted/50 rounded-lg p-4 sticky top-24">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-semibold text-sm text-foreground">CONTENT NAVIGATION</span>
            </div>
            <nav className="space-y-2">
              <ul className="space-y-2">
                {headings.map((heading, index) => (
                  <li key={index} className={`${heading.level === 3 ? 'ml-4' : ''}`}>
                    <a
                      href={`#${heading.text.replace(/\s+/g, "-").toLowerCase()}`}
                      className="block text-sm text-foreground hover:text-primary transition-colors py-1"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>
      )}

      <main className="flex-1 max-w-4xl">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({node, ...props}) => <h1 className="text-4xl font-bold mt-8 mb-6 text-foreground" {...props} />,
            h2: ({ node, ...props }) => (
              <h2
                id={props.children?.toString().replace(/\s+/g, "-").toLowerCase()}
                className="text-3xl font-semibold mt-10 mb-6 pb-2 border-b border-border text-foreground"
                {...props}
              />
            ),
            h3: ({ node, ...props }) => (
              <h3
                id={props.children?.toString().replace(/\s+/g, "-").toLowerCase()}
                className="text-2xl font-semibold mt-8 mb-4 text-foreground"
                {...props}
              />
            ),
            h4: ({node, ...props}) => <h4 className="text-xl font-semibold mt-6 mb-4 text-foreground" {...props} />,
            p: ({node, ...props}) => <p className="text-base leading-7 text-muted-foreground mb-4" {...props} />,
            ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-4 space-y-2 text-muted-foreground" {...props} />,
            ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-4 space-y-2 text-muted-foreground" {...props} />,
            li: ({node, ...props}) => <li className="leading-7" {...props} />,
            a: ({node, ...props}) => <a className="text-primary hover:underline" {...props} />,
            blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-6" {...props} />,
            code: ({node, ...props}) => <code className="bg-muted text-muted-foreground rounded-md px-2 py-1 text-sm font-mono" {...props} />,
            pre: ({node, ...props}) => <pre className="bg-muted p-4 rounded-lg overflow-x-auto" {...props} />,
            table: ({node, ...props}) => <table className="w-full my-6 border-collapse border border-border" {...props} />,
            th: ({node, ...props}) => <th className="border border-border px-4 py-2 text-left font-semibold bg-muted" {...props} />,
            td: ({node, ...props}) => <td className="border border-border px-4 py-2" {...props} />,
            hr: ({node, ...props}) => <hr className="border-border my-8" {...props} />,
          }}
        >
          {content}
        </ReactMarkdown>
      </main>
    </div>
  );
};
