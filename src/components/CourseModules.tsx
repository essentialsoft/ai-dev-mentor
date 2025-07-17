import { 
  BookOpen, 
  Zap, 
  MessageSquare, 
  Lightbulb, 
  Shield, 
  Github, 
  Code, 
  MousePointer, 
  Wand2, 
  Figma, 
  FileText, 
  Network, 
  Wrench, 
  Search, 
  Bot, 
  Workflow, 
  Cpu, 
  Bug, 
  Trophy,
  Zap as ZapIcon,
  Filter,
  X
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// Interface defining the structure of a course module
interface Module {
  id: number;
  title: string;
  description: string;
  icon: any; // Component reference for the module's icon
  color: string; // Gradient color for the module card
  difficulty: string; // Difficulty level of the module
  topics: string[]; // Array of topics covered in the module
  module_path?: string; // Optional path to the module content
}

// Map of icon components used for modules
const iconMap = {
  BookOpen,
  Zap,
  MessageSquare,
  Lightbulb,
  Shield,
  Github,
  Code,
  MousePointer,
  Wand2,
  Figma,
  FileText,
  Network,
  Wrench,
  Search,
  Bot,
  Workflow,
  Cpu,
  Bug,
  Trophy,
  ZapIcon
};

/**
 * Fetches course modules from the GitHub repository
 * @returns Promise<Module[]> Array of module data with mapped icons
 */
const fetchModules = async () => {
  try {
    const response = await fetch('https://raw.githubusercontent.com/essentialsoft/ai-training-content/refs/heads/dev/modules.json?ts=' + Date.now());
    if (!response.ok) throw new Error('Failed to fetch modules');
    const data = await response.json();
    return data.map((module: any) => ({
      ...module,
      icon: iconMap[module.icon as keyof typeof iconMap]
    }));
  } catch (error) {
    console.error('Error fetching modules:', error);
    return [];
  }
};

// Initial module data used before fetching from the server
const initialModules = [
  // Beginner modules
  {
    id: 1,
    title: "Generative AI Fundamentals for Developers",
    description: "Master transformers, diffusion models, and why they matter in everyday coding",
    icon: BookOpen,
    color: "from-blue-500 to-cyan-500",
    difficulty: "Beginner",
    topics: ["AI Frameworks", "Fundamentals"],
    module_path: "/content/fundamentals"
  }
];

/**
 * Returns the appropriate CSS classes for difficulty badge styling
 * @param difficulty - The difficulty level of the module
 * @returns string - CSS classes for the difficulty badge
 */
const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner": return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Intermediate": return "bg-amber-50 text-amber-700 border-amber-200";
    case "Advanced": return "bg-orange-50 text-orange-700 border-orange-200";
    case "Expert": return "bg-red-50 text-red-700 border-red-200";
    default: return "bg-gray-50 text-gray-700 border-gray-200";
  }
};

/**
 * CourseModules Component
 * Displays a filterable grid of course modules with search and filter capabilities.
 * Features:
 * - Module cards with icons and difficulty badges
 * - Search functionality
 * - Filter by difficulty level
 * - Filter by topics
 * - Loading and error states
 */
export const CourseModules = () => {
  // State management for modules and filters
  const [modules, setModules] = useState<Module[]>(initialModules);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  // Load modules on component mount
  useEffect(() => {
    const loadModules = async () => {
      try {
        setLoading(true);
        const data = await fetchModules();
        setModules(data);
        setError(null);
      } catch (err) {
        setError('Failed to load modules');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadModules();
  }, []);

  // Extract unique topics and difficulties from modules for filters
  const allTopics = Array.from(new Set(modules.flatMap(module => module.topics))).sort();
  const allDifficulties = Array.from(new Set(modules.map(module => module.difficulty)));

  // Filter modules based on search term and selected filters
  const filteredModules = modules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = selectedDifficulties.length === 0 || selectedDifficulties.includes(module.difficulty);
    const matchesTopics = selectedTopics.length === 0 || selectedTopics.some(topic => module.topics.includes(topic));
    
    return matchesSearch && matchesDifficulty && matchesTopics;
  });

  // Toggle handlers for difficulty and topic filters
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

  // Reset all filters to their initial state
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
            Complete Training Curriculum
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            20 + comprehensive modules taking you from GenAI fundamentals to expert-level 
            automation and integration in your development workflow.
          </p>
        </div>
        
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted-foreground mt-4">Loading modules...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-500">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 text-primary hover:text-primary/80"
            >
              Try again
            </button>
          </div>
        )}
        
        {!loading && !error && (
          <div className="flex gap-8">
            {/* Sidebar Filters */}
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

            {/* Main Content */}
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredModules.map((module) => {
                  const IconComponent = module.icon;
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
                        {!module.module_path ? (
                          <span className="text-muted-foreground text-sm font-medium">
                            Coming Soon
                          </span>
                        ) : (
                            <Link 
                            to={`module?path=${module.module_path}`}
                            className="text-primary hover:text-primary/80 text-sm font-medium flex items-center space-x-1 group"
                            >
                            <span>View Module</span>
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
                  Start Your GenAI Journey
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
