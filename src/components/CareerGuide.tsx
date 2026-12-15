import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import guideDocument from "@/content/esi-career-guide.md";
import type { ContentData, MarkdownDocument } from "@/lib/content-schema";

type Guide = ContentData<"esi-career-guide.md">;
type GuideSection = Guide["career"][number];
const { data: guide } = guideDocument as MarkdownDocument<Guide>;

function sectionsForLevel(sections: GuideSection[], levelId: string) {
  return sections.map(({ title, items }) => ({
    title,
    entries: items
      .filter(({ byLevel }) => byLevel[levelId])
      .map(({ title, byLevel }) => ({ title, statements: byLevel[levelId] })),
  })).filter(({ entries }) => entries.length > 0);
}

function GuideSections({ sections }: { sections: ReturnType<typeof sectionsForLevel> }) {
  return (
    <Accordion type="multiple" className="rounded-lg border">
      {sections.map(({ title, entries }) => (
        <AccordionItem key={title} value={title} className="px-3 last:border-b-0 sm:px-4">
          <AccordionTrigger className="min-h-11 gap-3 py-2.5 text-left text-sm">
            {title}
          </AccordionTrigger>
          <AccordionContent>
            <dl className="divide-y text-muted-foreground">
              {entries.map(({ title, statements }) => (
                <div key={title} className="space-y-1 py-3 first:pt-1 last:pb-0">
                  <dt className="font-medium text-foreground">{title}</dt>
                  <dd className="leading-relaxed">
                    {statements.length === 1 ? (
                      <p>{statements[0]}</p>
                    ) : (
                      <ul className="list-disc space-y-1 pl-5">
                        {statements.map((statement) => <li key={statement}>{statement}</li>)}
                      </ul>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function CareerLevelExpectations({ id, title, levelId, summary }: {
  id: string;
  title: string;
  levelId: string;
  summary?: string;
}) {
  const sections = sectionsForLevel(guide.career, levelId);
  if (!summary && sections.length === 0) return null;

  return (
    <section aria-labelledby={id} className="mt-4 space-y-3 border-t pt-4">
      <div>
        <h3 id={id} className="text-sm font-semibold">{title}</h3>
        {summary && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{summary}</p>}
      </div>
      {sections.length > 0 && <GuideSections key={levelId} sections={sections} />}
    </section>
  );
}
