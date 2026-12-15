import curriculumDocument from "@/content/curriculum.md";
import type { ContentData, MarkdownDocument } from "@/lib/content-schema";

export const { modules: courseModules, lessonTemplate } =
  (curriculumDocument as MarkdownDocument<ContentData<"curriculum.md">>).data;
