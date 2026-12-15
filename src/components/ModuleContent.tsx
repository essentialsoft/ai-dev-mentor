
import { Clock, Target, Users } from "lucide-react";
import { MarkdownBody } from "@/components/MarkdownBody";
import { contentIcon } from "@/lib/content-icons";
import type { LessonData, MarkdownDocument } from "@/lib/content-schema";
import { courseModules, lessonTemplate } from "@/lib/curriculum";

const lessons = Object.values(import.meta.glob<MarkdownDocument<LessonData>>(
  "../content/lessons/*.md",
  { eager: true, import: "default" },
));

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner": return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Intermediate": return "bg-amber-50 text-amber-700 border-amber-200";
    case "Advanced": return "bg-orange-50 text-orange-700 border-orange-200";
    case "Expert": return "bg-red-50 text-red-700 border-red-200";
    default: return "bg-gray-50 text-gray-700 border-gray-200";
  }
};

interface ModuleContentProps {
  moduleId: number;
}

export const ModuleContent = ({ moduleId }: ModuleContentProps) => {
  const summary = courseModules.find(({ id }) => id === moduleId);
  const lesson = lessons.find(({ data }) => data.id === moduleId);

  if (!summary || !lesson) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-foreground mb-4">Module Not Found</h1>
        <p className="text-muted-foreground">The requested module could not be found.</p>
      </div>
    );
  }

  const module = { ...summary, ...lesson.data };
  const IconComponent = contentIcon(module.icon);

  const sections = [
    { id: 'overview', title: 'Overview', category: 'GETTING STARTED' },
    { id: 'objectives', title: 'Learning Objectives', category: 'GETTING STARTED' },
    { id: 'content', title: 'Course Content', category: 'INTERMEDIATE' },
    { id: 'exercises', title: 'Practical Exercises', category: 'ADVANCED' },
    { id: 'resources', title: 'Additional Resources', category: 'PRACTICAL CONSIDERATIONS' }
  ];

  const categories = [
    { name: 'GETTING STARTED', sections: sections.filter(s => s.category === 'GETTING STARTED') },
    { name: 'INTERMEDIATE', sections: sections.filter(s => s.category === 'INTERMEDIATE') },
    { name: 'ADVANCED', sections: sections.filter(s => s.category === 'ADVANCED') },
    { name: 'PRACTICAL CONSIDERATIONS', sections: sections.filter(s => s.category === 'PRACTICAL CONSIDERATIONS') }
  ];

  return (
    <div className="flex gap-8 max-w-7xl mx-auto">
      {/* Sidebar Navigation */}
      <aside className="w-64 flex-shrink-0">
        <div className="bg-muted/50 rounded-lg p-4 sticky top-24">
          <div className="flex items-center gap-2 mb-6">
            <IconComponent className="h-5 w-5 text-primary" />
            <span className="font-semibold text-sm text-foreground">MODULE GUIDE</span>
          </div>
          
          <nav className="space-y-6">
            {categories.map((category) => (
              <div key={category.name}>
                <h3 className="text-xs font-medium text-muted-foreground mb-3 tracking-wider">
                  {category.name}
                </h3>
                <ul className="space-y-2">
                  {category.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block text-sm text-foreground hover:text-primary transition-colors py-1"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <span>{lessonTemplate.author.toUpperCase()}</span>
            <span>•</span>
            <span>{lessonTemplate.date.toUpperCase()}</span>
            <span>•</span>
            <span>{module.duration.toUpperCase()} READ</span>
          </div>
          
          <h1 className="text-4xl font-bold text-foreground mb-4 leading-tight">
            {module.title}
          </h1>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            {module.description}
          </p>
        </div>

        {/* Overview Section */}
        <section id="overview" className="mb-12">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-primary/10 p-2 rounded">
                <IconComponent className="h-5 w-5 text-primary" />
              </div>
              <div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(module.difficulty)}`}>
                  {module.difficulty}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="text-card-foreground font-medium">{module.duration}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Prerequisites</p>
                  <p className="text-card-foreground font-medium">{module.prerequisites}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Target className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Level</p>
                  <p className="text-card-foreground font-medium">{module.difficulty}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About This Module */}
        <section className="mb-12">
          <h2 className="text-sm font-semibold text-foreground mb-4 tracking-wider">ABOUT THIS MODULE:</h2>
          <div className="bg-card border border-dashed border-border rounded-lg p-6">
            <div className="bg-muted/50 text-card-foreground px-3 py-1 rounded text-sm font-medium inline-block mb-4">
              {lessonTemplate.aboutLabel}
            </div>
            <MarkdownBody html={lesson.html} className="text-muted-foreground" />
          </div>
        </section>

        {/* Learning Objectives */}
        <section id="objectives" className="mb-12">
          <div className="bg-card border border-dashed border-border rounded-lg p-6">
            <div className="bg-muted/50 text-card-foreground px-3 py-1 rounded text-sm font-medium inline-block mb-4">
              {lessonTemplate.objectivesLabel}
            </div>
            <p className="text-muted-foreground mb-4">
              {lessonTemplate.objectivesDescription}
            </p>
            <ul className="space-y-3">
              {module.objectives.map((objective, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground">{objective}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Course Content */}
        <section id="content" className="mb-12">
          <h2 className="text-2xl font-semibold text-card-foreground mb-6">Course Content</h2>
          <div className="space-y-6">
            {module.content.map((section, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">{section.section}</h3>
                <ul className="space-y-3">
                  {section.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Practical Exercises */}
        <section id="exercises" className="mb-12">
          <h2 className="text-2xl font-semibold text-card-foreground mb-6">Practical Exercises</h2>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="space-y-4">
              {module.practicalExercises.map((exercise, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground text-sm font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-muted-foreground pt-1">{exercise}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section id="resources" className="mb-12">
          <h2 className="text-2xl font-semibold text-card-foreground mb-6">Additional Resources</h2>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="grid gap-4">
              {lessonTemplate.resources.map(({ title, description }) => (
                <div key={title}>
                  <h4 className="font-medium text-card-foreground mb-2">{title}</h4>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold">
            {lessonTemplate.startLabel}
          </button>
          <button className="bg-muted text-muted-foreground px-8 py-3 rounded-lg hover:bg-muted/80 transition-colors border border-border font-semibold">
            {lessonTemplate.downloadLabel}
          </button>
        </div>
      </main>
    </div>
  );
};
