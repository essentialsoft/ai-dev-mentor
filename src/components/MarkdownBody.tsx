import { cn } from "@/lib/utils";

export function MarkdownBody({ html, className }: { html: string; className?: string }) {
  if (!html.trim()) return null;

  // The Vite content loader renders Markdown with raw HTML disabled.
  return (
    <div
      className={cn(
        "space-y-4 [&_a]:text-primary [&_a]:underline [&_strong]:font-semibold [&_strong]:text-foreground [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
