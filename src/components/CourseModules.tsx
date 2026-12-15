import { Search, Filter, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

import homeDocument from "@/content/home.md";
import { contentIcon } from "@/lib/content-icons";
import type { ContentData, MarkdownDocument } from "@/lib/content-schema";
import { courseModules } from "@/lib/curriculum";

const { data: { curriculum } } = homeDocument as MarkdownDocument<ContentData<"home.md">>;

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner": return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Intermediate": return "bg-amber-50 text-amber-700 border-amber-200";
    case "Advanced": return "bg-orange-50 text-orange-700 border-orange-200";
    case "Expert": return "bg-red-50 text-red-700 border-red-200";
    default: return "bg-gray-50 text-gray-700 border-gray-200";
  }
};

const allTopics = Array.from(new Set(courseModules.flatMap(module => module.topics))).sort();
const allDifficulties = Array.from(new Set(courseModules.map(module => module.difficulty)));

export const CourseModules = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const isMobile = useIsMobile();

  const filteredModules = courseModules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = selectedDifficulties.length === 0 || selectedDifficulties.includes(module.difficulty);
    const matchesTopics = selectedTopics.length === 0 || selectedTopics.some(topic => module.topics.includes(topic));
    
    return matchesSearch && matchesDifficulty && matchesTopics;
  });

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulties(prev => 
      prev.includes(difficulty) 
        ? prev.filter(d => d !== difficulty)
        : [...prev, difficulty]
    );
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic) 
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedDifficulties([]);
    setSelectedTopics([]);
  };

  return (
    <section id="courses" className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {curriculum.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {curriculum.description}
          </p>
        </div>
        
        <div className={`flex ${isMobile ? 'flex-col' : 'gap-8'}`}>
          {/* Sidebar Filters - Hidden on mobile */}
          {!isMobile && (
            <div className="w-80 flex-shrink-0">
              <div className="bg-card border border-border rounded-xl p-6 sticky top-6">
                {/* Search */}
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                {/* Filters Header */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Filters</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAllFilters}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Clear All
                  </Button>
                </div>

                {/* Level Filter */}
                <div className="mb-6">
                  <h4 className="font-medium text-foreground mb-3 flex items-center">
                    <Filter className="h-4 w-4 mr-2" />
                    Level
                  </h4>
                  <div className="space-y-2">
                    {allDifficulties.map(difficulty => (
                      <label key={difficulty} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedDifficulties.includes(difficulty)}
                          onChange={() => toggleDifficulty(difficulty)}
                          className="rounded border-border"
                        />
                        <span className="text-sm text-foreground">{difficulty}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Popular Topics Filter */}
                <div>
                  <h4 className="font-medium text-foreground mb-3">Popular Topics</h4>
                  <div className="space-y-2">
                    {allTopics.map(topic => (
                      <label key={topic} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedTopics.includes(topic)}
                          onChange={() => toggleTopic(topic)}
                          className="rounded border-border"
                        />
                        <span className="text-sm text-foreground">{topic}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Search - Only visible on mobile */}
          {isMobile && (
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search modules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1">
            <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
              {filteredModules.map((module) => {
                const IconComponent = contentIcon(module.icon);
                return (
                  <div
                    key={module.id}
                    className="group relative bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:shadow-primary/10"
                  >
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground font-mono">Module {module.id}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(module.difficulty)}`}>
                            {module.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                      {module.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {module.description}
                    </p>
                    
                    <div className="mt-4 pt-4 border-t border-border">
                      {!module.available ? (
                        <span className="text-muted-foreground text-sm font-medium">
                          {curriculum.comingSoon}
                        </span>
                      ) : (
                        <Link 
                          to={`/module/${module.id}`}
                          className="text-primary hover:text-primary/80 text-sm font-medium flex items-center space-x-1 group"
                        >
                          <span>{curriculum.viewModule}</span>
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="text-center mt-12">
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                {curriculum.callToAction}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
