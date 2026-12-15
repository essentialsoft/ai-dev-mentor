import siteDocument from "@/content/site.md";
import type { ContentData, MarkdownDocument } from "@/lib/content-schema";

export const siteContent = (siteDocument as MarkdownDocument<ContentData<"site.md">>).data;
