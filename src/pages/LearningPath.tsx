import { BookOpen, Github, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { MarkdownBody } from "@/components/MarkdownBody";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import mapDocument from "@/content/learning-path.md";
import { contentIcon } from "@/lib/content-icons";
import type { ContentData, MarkdownDocument } from "@/lib/content-schema";

const { data: knowledgeMap, html: introduction } = mapDocument as MarkdownDocument<ContentData<"learning-path.md">>;
const { knowledgeAreas, connections } = knowledgeMap;

const LearningPath = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-8 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              {knowledgeMap.title}
            </h1>
            <MarkdownBody html={introduction} className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4" />
          </div>

          {/* Mind Map Visualization */}
          <div className="relative bg-muted/20 rounded-2xl sm:rounded-3xl p-4 sm:p-8 mb-8 sm:mb-16 min-h-[400px] sm:min-h-[600px] overflow-hidden border border-border">
            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {connections.map((conn, index) => {
                const from = knowledgeAreas.find(area => area.id === conn.from);
                const to = knowledgeAreas.find(area => area.id === conn.to);
                if (!from || !to) return null;
                
                return (
                  <line
                    key={index}
                    x1={`${from.position.x}%`}
                    y1={`${from.position.y}%`}
                    x2={`${to.position.x}%`}
                    y2={`${to.position.y}%`}
                    stroke="hsl(var(--primary))"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                );
              })}
            </svg>

            {/* Knowledge Areas */}
            {knowledgeAreas.map((area) => {
              const IconComponent = contentIcon(area.icon);
              return (
                <div
                  key={area.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                  style={{ left: `${area.position.x}%`, top: `${area.position.y}%` }}
                >
                  {/* Central Node */}
                  <div className="bg-primary p-3 sm:p-6 rounded-full shadow-lg group-hover:scale-110 transition-all duration-300 z-20">
                    <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground" />
                  </div>
                  
                  {/* Floating Card on Hover */}
                  <div className={`absolute w-72 sm:w-80 bg-card border border-border rounded-xl p-3 sm:p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto shadow-lg ${
                    area.position.y < 40 ? 'top-full mt-2 sm:mt-4' : 'bottom-full mb-2 sm:mb-4'
                  } ${
                    area.position.x < 30 ? 'left-0' : area.position.x > 70 ? 'right-0' : 'left-1/2 transform -translate-x-1/2'
                  }`}
                  style={{ zIndex: 50 + area.id }}>
                    <h3 className="text-card-foreground font-bold mb-2 flex items-center gap-2">
                      <IconComponent className="h-5 w-5" />
                      {area.title}
                    </h3>
                    
                    {/* Course Modules */}
                    <div className="mb-3">
                      <p className="text-xs text-muted-foreground mb-1">{knowledgeMap.relatedModulesLabel}</p>
                      <div className="flex gap-1 flex-wrap">
                        {area.courseModules.map(moduleId => (
                          <Link
                            key={moduleId}
                            to={`/module/${moduleId}`}
                            className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20 hover:bg-primary/20 transition-colors"
                          >
                            M{moduleId}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Resources */}
                    <div className="space-y-2 text-xs">
                      {area.resources.udemy && (
                        <div>
                          <span className="text-orange-600 flex items-center gap-1">
                            <BookOpen className="h-3 w-3" /> Udemy
                          </span>
                          <ul className="text-muted-foreground ml-4 space-y-1">
                            {area.resources.udemy.map((resource, idx) => (
                              <li key={idx} className="text-xs">• {resource}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {area.resources.github && (
                        <div>
                          <span className="text-purple-600 flex items-center gap-1">
                            <Github className="h-3 w-3" /> GitHub
                          </span>
                          <ul className="text-muted-foreground ml-4 space-y-1">
                            {area.resources.github.map((resource, idx) => (
                              <li key={idx} className="text-xs">
                                <a href={resource.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
                                  • {resource.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Area Label */}
                  <div className="absolute top-full mt-1 sm:mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                    <span className="text-foreground text-xs sm:text-sm font-medium bg-background/90 px-1 sm:px-2 py-1 rounded border border-border">
                      {area.title}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Central Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-primary p-4 sm:p-8 rounded-full shadow-lg">
                <Trophy className="h-8 w-8 sm:h-12 sm:w-12 text-primary-foreground" />
              </div>
              <div className="absolute top-full mt-2 sm:mt-4 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <span className="text-foreground text-sm sm:text-lg font-bold bg-background/90 px-2 sm:px-4 py-1 sm:py-2 rounded border border-border">
                  {knowledgeMap.hubLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {knowledgeMap.quickActions.map(({ icon, title, description, action, status }) => {
              const Icon = contentIcon(icon);
              return (
                <Card key={title} className="bg-card border-border hover:shadow-lg transition-all">
                  <CardContent className="p-6 text-center">
                    <Icon className={`h-12 w-12 mx-auto mb-4 ${icon === "Github" ? "text-muted-foreground" : "text-primary"}`} />
                    <h3 className="text-card-foreground font-bold mb-2">{title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{description}</p>
                    {action ? (
                      <Link to={action.href} className="text-primary hover:text-primary/80 text-sm font-medium">
                        {action.label}
                      </Link>
                    ) : (
                      <span className="text-muted-foreground text-sm font-medium">{status}</span>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningPath;