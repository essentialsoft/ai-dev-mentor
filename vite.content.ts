import { readFileSync } from "node:fs";
import { relative, resolve } from "node:path";
import MarkdownIt from "markdown-it";
import { normalizePath, type Plugin } from "vite";
import { parse } from "yaml";
import type { ZodType, ZodTypeAny } from "zod";
import { contentSchemas, lessonSchema, type ContentData, type ContentFile, type MarkdownDocument } from "./src/lib/content-schema";

const markdown = new MarkdownIt({ html: false });
const frontMatter = /^---[^\S\r\n]*\r?\n([\s\S]*?)\r?\n---[^\S\r\n]*(?:\r?\n|$)/;
const schemas: Record<string, ZodTypeAny> = contentSchemas;

function readDocument<Data>(
  file: string,
  source: string,
  schema: Pick<ZodType<Data>, "parse">,
): MarkdownDocument<Data> {
  const match = source.match(frontMatter);
  if (!match) {
    throw new Error(`${file} must begin with YAML front matter between --- lines.`);
  }

  try {
    return {
      data: schema.parse(parse(match[1])),
      html: markdown.render(source.slice(match[0].length)),
    };
  } catch (error) {
    throw new Error(`Invalid content in ${file}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function markdownContent(): Plugin {
  let directory: string;

  function loadFile<File extends ContentFile>(file: File): MarkdownDocument<ContentData<File>> {
    return readDocument<ContentData<File>>(
      file,
      readFileSync(resolve(directory, file), "utf8"),
      contentSchemas[file],
    );
  }

  return {
    name: "training-markdown",
    enforce: "pre",
    configResolved(config) {
      directory = resolve(config.root, "src/content");
    },
    transform(source, id) {
      const file = normalizePath(relative(directory, id));
      if (file.startsWith("../") || !file.endsWith(".md")) return;
      const schema = file.startsWith("lessons/") ? lessonSchema : schemas[file];
      if (!schema) return;

      const document = readDocument(file, source, schema);
      if (file === "software-development-path.md" || file === "gale-udemy-courses.md") {
        const roadmap = loadFile("software-development-path.md").data;
        const courses = loadFile("gale-udemy-courses.md").data.courses;
        const references = [
          ...roadmap.levels.flatMap((level) => [level, ...level.skills]),
          ...Object.values(roadmap.tracks).flatMap((track) => track.courseGroups),
        ];
        const missing = references.flatMap(({ courseIds }) => courseIds)
          .filter((id) => !Object.prototype.hasOwnProperty.call(courses, id));
        if (missing.length) {
          this.error(`Unknown Gale Udemy course IDs in software-development-path.md: ${[...new Set(missing)].join(", ")}`);
        }
      }

      return { code: `export default ${JSON.stringify(document)};`, map: null };
    },
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const { metadata } = loadFile("site.md").data;
        const values: Record<string, string> = {
          TITLE: metadata.title,
          DESCRIPTION: metadata.description,
          AUTHOR: metadata.author,
          SHARE_DESCRIPTION: metadata.shareDescription,
          SHARE_IMAGE: metadata.shareImage,
          TWITTER_ACCOUNT: metadata.twitterAccount,
        };
        return html.replace(/%SITE_([A-Z_]+)%/g, (placeholder, key: string) =>
          key in values ? escapeHtml(values[key]) : placeholder,
        );
      },
    },
  };
}
