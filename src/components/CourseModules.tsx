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
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

const courseModules = [
  // Beginner modules
  {
    id: 1,
    title: "Generative AI Fundamentals for Developers",
    description: "Master transformers, diffusion models, and why they matter in everyday coding",
    icon: BookOpen,
    color: "from-blue-500 to-cyan-500",
    difficulty: "Beginner",
    topics: ["AI Frameworks", "Fundamentals"]
  },
  {
    id: 2,
    title: "Predictive vs Generative AI in the SDLC",
    description: "Learn to choose the right approach for coding, testing, docs, and DevOps",
    icon: Zap,
    color: "from-purple-500 to-pink-500",
    difficulty: "Beginner",
    topics: ["AI in Software Development", "Fundamentals"]
  },
  {
    id: 6,
    title: "GitHub Copilot Essentials",
    description: "Integrate Copilot across full-stack projects; accept/edit/reject best-practices",
    icon: Github,
    color: "from-gray-500 to-slate-500",
    difficulty: "Beginner",
    topics: ["Copilot", "AI Tools"]
  },
  {
    id: 8,
    title: "Cursor IDE Quick-Start",
    description: "AI-assisted navigation, inline chat, context windows for large codebases",
    icon: MousePointer,
    color: "from-teal-500 to-cyan-500",
    difficulty: "Beginner",
    topics: ["AI Tools", "IDE"]
  },
  // Intermediate modules
  {
    id: 3,
    title: "Core Prompt-Engineering Patterns",
    description: "Role, context, constraints, clarity; reusable templates for code and docs",
    icon: MessageSquare,
    color: "from-green-500 to-emerald-500",
    difficulty: "Intermediate",
    topics: ["Prompt Engineering", "AI Frameworks"]
  },
  {
    id: 4,
    title: "Advanced Prompt Techniques",
    description: "Zero-shot, few-shot, chain-of-thought/tree-of-thought, prompt libraries",
    icon: Lightbulb,
    color: "from-yellow-500 to-orange-500",
    difficulty: "Intermediate",
    topics: ["Prompt Engineering", "AI Frameworks"]
  },
  {
    id: 5,
    title: "Prompt Testing, Evaluation & Guardrails",
    description: "Catch hallucinations, enforce tone/format with Promptfoo & Guardrails",
    icon: Shield,
    color: "from-red-500 to-pink-500",
    difficulty: "Intermediate",
    topics: ["AI Safety", "Prompt Engineering"]
  },
  {
    id: 10,
    title: "Lovable Design-to-Code Automation",
    description: "Extract Figma tokens and generate component specs & stories",
    icon: Figma,
    color: "from-pink-500 to-rose-500",
    difficulty: "Intermediate",
    topics: ["AI Tools", "Design Systems"]
  },
  {
    id: 11,
    title: "Docs & Changelog Generation with LLMs",
    description: "Turn commits and PRs into polished Markdown and release notes",
    icon: FileText,
    color: "from-blue-500 to-indigo-500",
    difficulty: "Intermediate",
    topics: ["AI in Software Development", "Documentation"]
  },
  // Advanced modules
  {
    id: 7,
    title: "Deep-Dive: Copilot Power-User Workflows",
    description: "Pair programming, multi-file generation, refactor & test scaffolding",
    icon: Code,
    color: "from-indigo-500 to-purple-500",
    difficulty: "Advanced",
    topics: ["Copilot", "AI Tools"]
  },
  {
    id: 9,
    title: "Cursor Advanced Automation",
    description: "Refactoring scripts, custom commands, expert prompt packs",
    icon: Wand2,
    color: "from-violet-500 to-purple-500",
    difficulty: "Advanced",
    topics: ["AI Tools", "IDE"]
  },
  {
    id: 12,
    title: "Model Context Protocol (MCP) Foundations",
    description: "Tool manifests, prompt endpoints, structured outputs",
    icon: Network,
    color: "from-emerald-500 to-teal-500",
    difficulty: "Advanced",
    topics: ["AI Frameworks", "Protocol"]
  },
  {
    id: 13,
    title: "Building Your First MCP Tool",
    description: "Component builder/changelog generator with @modelcontextprotocol/sdk",
    icon: Wrench,
    color: "from-orange-500 to-red-500",
    difficulty: "Advanced",
    topics: ["AI Tools", "Protocol"]
  },
  {
    id: 14,
    title: "Retrieval-Augmented Generation (RAG) for Engineering",
    description: "Chunking, embeddings, vector search with LangChain & LlamaIndex",
    icon: Search,
    color: "from-cyan-500 to-blue-500",
    difficulty: "Advanced",
    topics: ["AI Frameworks", "RAG"]
  },
  {
    id: 15,
    title: "Hands-On RAG Docbot",
    description: "Answer README & Lovable questions via Vercel AI SDK",
    icon: Bot,
    color: "from-green-500 to-cyan-500",
    difficulty: "Advanced",
    topics: ["Agents", "RAG"]
  },
  {
    id: 18,
    title: "Small & Multimodal Models in Practice",
    description: "Phi-3, Gemma, Mistral, image/code/voice inputs, on-device assistants",
    icon: Cpu,
    color: "from-yellow-500 to-orange-500",
    difficulty: "Advanced",
    topics: ["AI Frameworks", "Multimodal"]
  },
  {
    id: 19,
    title: "AI-Driven Static Analysis & Test Generation",
    description: "Find bugs, anti-patterns; fuzz, unit, integration & E2E tests",
    icon: Bug,
    color: "from-red-500 to-orange-500",
    difficulty: "Advanced",
    topics: ["AI in Software Development", "Testing"]
  },
  {
    id: 21,
    title: "AI Agents and Platform",
    description: "Build intelligent agents with platform integration, multi-agent orchestration, and autonomous task execution",
    icon: ZapIcon,
    color: "from-purple-500 to-blue-500",
    difficulty: "Advanced",
    topics: ["Agents", "AI Frameworks"]
  },
  // Expert modules
  {
    id: 16,
    title: "Autonomous Agents & Task Planners",
    description: "AutoGen, CrewAI, DSPy; decompose PRDs into dev tasks",
    icon: Bot,
    color: "from-purple-500 to-indigo-500",
    difficulty: "Expert",
    topics: ["Agents", "AI Frameworks"]
  },
  {
    id: 17,
    title: "Agent Orchestration in n8n & MCP",
    description: "Multi-step workflows: generate component → write tests → draft docs",
    icon: Workflow,
    color: "from-teal-500 to-green-500",
    difficulty: "Expert",
    topics: ["Agents", "Workflow"]
  },
  {
    id: 20,
    title: "Capstone: End-to-End AI-Enhanced SDLC",
    description: "Apply agents, RAG, MCP, Copilot & prompts to ship a full feature",
    icon: Trophy,
    color: "from-gold-500 to-yellow-500 via-amber-500",
    difficulty: "Expert",
    topics: ["AI in Software Development", "Capstone"]
  }
];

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
            Complete Training Curriculum
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            20 comprehensive modules taking you from GenAI fundamentals to expert-level 
            automation and integration in your development workflow.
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
                      {module.difficulty === "Intermediate" || module.difficulty === "Advanced" || module.difficulty === "Expert" ? (
                        <span className="text-muted-foreground text-sm font-medium">
                          Coming Soon
                        </span>
                      ) : (
                        <Link 
                          to={`/module/${module.id}`}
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
      </div>
    </section>
  );
};
