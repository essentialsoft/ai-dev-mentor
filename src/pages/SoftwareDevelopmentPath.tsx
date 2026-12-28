import { useEffect, type CSSProperties } from "react";
import { useSearchParams } from "react-router-dom";
import { ExternalLink, GitBranch, GraduationCap, Route } from "lucide-react";
import { MarkdownBody } from "@/components/MarkdownBody";
import { Navigation } from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import esiModulesDocument from "@/content/esi-modules.md";
import roadmapDocument from "@/content/software-development-path.md";
import coursesDocument from "@/content/udemy-courses.md";
import { contentIcon } from "@/lib/content-icons";
import type { ContentData, CourseGroup, MarkdownDocument } from "@/lib/content-schema";
import { cn } from "@/lib/utils";
import "./SoftwareDevelopmentPath.css";

const { data: roadmap, html: careerGuideDetails } = roadmapDocument as MarkdownDocument<ContentData<"software-development-path.md">>;
const { data: { courses: udemyCourses } } = coursesDocument as MarkdownDocument<ContentData<"udemy-courses.md">>;
const { data: { sourceBaseUrl, modules: esiModules } } = esiModulesDocument as MarkdownDocument<ContentData<"esi-modules.md">>;
const { courseAccess, levels: developmentLevels, tracks } = roadmap;
type TrackId = keyof typeof tracks;

function ResourceCard({ title, description, href, details, isEsiModule = false }: {
  title: string;
  description: string;
  href: string;
  details?: string;
  isEsiModule?: boolean;
}) {
  return (
    <li className="min-w-0 space-y-2 rounded-lg border bg-muted/30 p-3">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <Badge variant={isEsiModule ? "secondary" : "outline"}>
          {isEsiModule ? roadmap.labels.esiModule : roadmap.labels.inReview}
        </Badge>
        {details && <p className="text-xs font-medium text-muted-foreground">{details}</p>}
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block rounded-sm pr-5 text-sm font-semibold leading-snug text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {title}
        <ExternalLink aria-hidden="true" className="absolute right-0 top-0.5 size-3.5" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </li>
  );
}

function TopicDetails({ id, context, title, topics, careerGuide, descriptionHtml, moduleIds, courseGroups }: {
  id: string;
  context: string;
  title: string;
  topics?: string[];
  careerGuide?: Pick<typeof developmentLevels[number], "summary" | "requiredCertification">;
  descriptionHtml?: string;
  moduleIds: string[];
  courseGroups: CourseGroup[];
}) {
  const trainingGroups = [
    {
      title: undefined,
      moduleIds,
      courseIds: courseGroups.flatMap(({ title, courseIds }) => title ? [] : courseIds),
    },
    ...courseGroups.filter(({ title }) => title).map((group) => ({ ...group, moduleIds: [] })),
  ].filter(({ moduleIds, courseIds }) => moduleIds.length > 0 || courseIds.length > 0);
  const hasUdemyCourses = trainingGroups.some(({ courseIds }) => courseIds.length > 0);

  return (
    <Card id={id} className="mt-3 border-primary/20 p-4 sm:p-5">
      <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-7">
        <div className="lg:w-64 lg:shrink-0">
          <p className="text-xs font-medium text-muted-foreground">{context}</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">{title}</h2>
        </div>
        {topics && (
          <ul aria-label="Concepts to study" className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li key={topic} className="rounded-md bg-muted px-3 py-2 text-sm text-foreground">{topic}</li>
            ))}
          </ul>
        )}
      </div>

      {careerGuide && (
        <div className="mt-4 space-y-2 text-sm">
          <p>{careerGuide.summary}</p>
          <dl className="flex flex-wrap items-baseline gap-x-2">
            <dt className="font-semibold">{roadmap.labels.requiredCertification}</dt>
            <dd>{careerGuide.requiredCertification}</dd>
          </dl>
        </div>
      )}

      {descriptionHtml && (
        <MarkdownBody html={descriptionHtml} className="mt-4 border-t pt-4 text-sm leading-relaxed text-muted-foreground [&_a]:underline-offset-4" />
      )}

      {trainingGroups.length > 0 && (
        <section aria-labelledby={`${id}-training`} className="mt-4 border-t pt-4">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 id={`${id}-training`} className="flex items-center gap-2 text-sm font-semibold">
              <GraduationCap aria-hidden="true" className="size-4 text-primary" />
              {roadmap.labels.training}
            </h3>
            {hasUdemyCourses && (
              <p className="text-sm text-muted-foreground">
                {courseAccess.intro}{" "}
                <a
                  href={courseAccess.href}
                  aria-label={courseAccess.ariaLabel}
                  className="rounded-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {courseAccess.label}
                </a>.
              </p>
            )}
          </div>
          <div className="mt-3 space-y-5">
            {trainingGroups.map(({ title: groupTitle, moduleIds: groupModuleIds, courseIds }) => (
              <div key={groupTitle ? `topic-${groupTitle}` : "training"} className="space-y-2">
                {groupTitle && <h4 className="text-sm font-semibold">{groupTitle}</h4>}
                <ul aria-label={groupTitle} className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-3">
                  {groupModuleIds.map((moduleId) => {
                    const trainingModule = esiModules[moduleId];
                    return (
                      <ResourceCard
                        key={moduleId}
                        title={trainingModule.title}
                        description={trainingModule.description}
                        isEsiModule
                        href={`${sourceBaseUrl}/${moduleId}.md`}
                      />
                    );
                  })}
                  {courseIds.map((courseId) => {
                    const course = udemyCourses[courseId];
                    return (
                      <ResourceCard
                        key={courseId}
                        title={course.title}
                        description={course.focus}
                        details={`${roadmap.labels.courseProvider} · ${course.duration}`}
                        href={`https://www.udemy.com/course/${courseId}/`}
                      />
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </Card>
  );
}

function CareerDiagram({ levelId, skillId, onSelect }: {
  levelId: string | null;
  skillId: string | null;
  onSelect: (levelId: string, skillId: string | null) => void;
}) {
  const activeLevel = developmentLevels.find(({ id }) => id === levelId?.toLowerCase()) ?? developmentLevels[0];
  const activeSkill = activeLevel.skills.find(({ id }) => id === skillId);
  const training = activeSkill ?? activeLevel;

  return (
    <>
      <div className="roadmap-surface rounded-xl border p-3 sm:p-5 lg:p-6" style={{ "--career-level-count": developmentLevels.length } as CSSProperties}>
        <ol aria-label={roadmap.labels.career} className="career-levels grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-[repeat(var(--career-level-count),minmax(0,1fr))] lg:gap-4">
          {developmentLevels.map((level) => (
            <li key={level.id}>
              <button
                type="button"
                aria-pressed={level.id === activeLevel.id && !activeSkill}
                aria-controls="career-topics"
                data-current={level.id === activeLevel.id}
                title={`Show ${level.role} overview`}
                onClick={() => onSelect(level.id, null)}
                className="relative flex h-full min-h-11 w-full flex-col items-center justify-center gap-1 rounded-lg border bg-card px-1 py-2 text-center transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[current=true]:border-primary data-[current=true]:border-b-2 data-[current=true]:text-primary aria-pressed:bg-accent sm:px-2 lg:min-h-16"
              >
                <span className="text-sm font-bold">{level.id.toUpperCase()}</span>
                <span className="text-xs font-medium leading-tight text-foreground">{level.role}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-3 grid grid-cols-1 items-start gap-4 lg:grid-cols-[repeat(var(--career-level-count),minmax(0,1fr))]">
          {developmentLevels.map((level) => (
            <ul
              key={level.id}
              aria-label={`${level.id.toUpperCase()} skills`}
              className={cn("career-skill-list", level.id === activeLevel.id ? "grid" : "hidden lg:grid")}
            >
              {level.skills.map((skill) => {
                const active = level.id === activeLevel.id && skill.id === activeSkill?.id;
                return (
                  <li key={skill.id} data-active={active}>
                    <button
                      type="button"
                      aria-pressed={active}
                      aria-controls="career-topics"
                      onClick={() => onSelect(level.id, skill.id)}
                      className="flex h-full min-h-11 w-full items-center rounded-md border bg-card px-2.5 py-2 text-left text-xs font-medium leading-snug transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:font-semibold lg:min-h-12"
                    >
                      {skill.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>

      <TopicDetails
        id="career-topics"
        context={`${activeLevel.id.toUpperCase()} · ${activeLevel.role}`}
        title={activeSkill?.title ?? activeLevel.focus}
        topics={activeSkill?.topics}
        careerGuide={activeSkill ? undefined : activeLevel}
        descriptionHtml={activeSkill ? undefined : careerGuideDetails}
        moduleIds={training.moduleIds}
        courseGroups={[{ courseIds: training.courseIds }]}
      />
    </>
  );
}

function TechnicalDiagram({ trackId, onSelect }: { trackId: string | null; onSelect: (id: string) => void }) {
  const activeTrackId = trackId && Object.prototype.hasOwnProperty.call(tracks, trackId)
    ? trackId as TrackId
    : "foundations";
  const activeTrack = tracks[activeTrackId];

  const renderNode = (id: TrackId) => {
    const { icon, title, optional } = tracks[id];
    const Icon = contentIcon(icon);
    return (
      <button
        type="button"
        aria-pressed={id === activeTrackId}
        aria-controls="track-topics"
        onClick={() => onSelect(id)}
        className="flex min-h-16 w-full flex-col items-center justify-center gap-2 rounded-lg border bg-card px-2 py-3 text-center text-sm font-semibold transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-pressed:border-primary aria-pressed:bg-accent sm:min-h-24"
      >
        <Icon aria-hidden="true" className="size-5 text-primary" />
        <span>{title}</span>
        {optional && <span className="-mt-1 text-xs font-normal text-muted-foreground">{roadmap.labels.optional}</span>}
      </button>
    );
  };

  return (
    <>
      <div
        role="group"
        aria-label="Foundations branch into frontend and backend. The tracks join at full-stack, with applied AI as an optional specialization."
        className="roadmap-surface technical-map rounded-xl border p-4 sm:p-6 lg:p-8"
      >
        {renderNode("foundations")}
        <div aria-hidden="true" className="technical-fork" />
        <div className="technical-options grid grid-cols-2 gap-3 sm:grid-cols-1">
          {renderNode("frontend")}
          {renderNode("backend")}
        </div>
        <div aria-hidden="true" className="technical-fork rotate-180" />
        {renderNode("full-stack")}
        <div aria-hidden="true" className="technical-connector" />
        {renderNode("applied-ai")}
      </div>

      <TopicDetails
        id="track-topics"
        context={roadmap.labels.track}
        title={activeTrack.title}
        topics={activeTrack.topics}
        moduleIds={activeTrack.moduleIds}
        courseGroups={activeTrack.courseGroups}
      />
    </>
  );
}

export default function SoftwareDevelopmentPath() {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = searchParams.get("view") === "tracks" ? "tracks" : "career";

  useEffect(() => {
    const previousTitle = document.title;
    document.title = roadmap.pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const select = (fields: Record<string, string | null>) => {
    const nextParams = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(fields)) {
      if (value === null) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    }
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pt-8">
        <Tabs value={view} onValueChange={(value) => select({ view: value })}>
          <header className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{roadmap.attribution}</p>
              <h1 className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl">{roadmap.title}</h1>
            </div>
            <TabsList aria-label="Roadmap view" className="h-11">
              <TabsTrigger value="career" className="gap-2">
                <Route aria-hidden="true" className="size-4" />
                {roadmap.labels.career}
              </TabsTrigger>
              <TabsTrigger value="tracks" className="gap-2">
                <GitBranch aria-hidden="true" className="size-4" />
                {roadmap.labels.tracks}
              </TabsTrigger>
            </TabsList>
          </header>

          <TabsContent value="career" className="mt-0 rounded-xl">
            <CareerDiagram
              levelId={searchParams.get("level")}
              skillId={searchParams.get("skill")}
              onSelect={(level, skill) => select({ level, skill })}
            />
          </TabsContent>
          <TabsContent value="tracks" className="mt-0 rounded-xl">
            <TechnicalDiagram trackId={searchParams.get("track")} onSelect={(track) => select({ track })} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
