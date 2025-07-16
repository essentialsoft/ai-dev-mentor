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
  Zap as ZapIcon
} from "lucide-react";
import { Link } from "react-router-dom";

const courseModules = [
  // Beginner modules
  {
    id: 1,
    title: "Generative AI Fundamentals for Developers",
    description: "Master transformers, diffusion models, and why they matter in everyday coding",
    icon: BookOpen,
    color: "from-blue-500 to-cyan-500",
    difficulty: "Beginner"
  },
  {
    id: 2,
    title: "Predictive vs Generative AI in the SDLC",
    description: "Learn to choose the right approach for coding, testing, docs, and DevOps",
    icon: Zap,
    color: "from-purple-500 to-pink-500",
    difficulty: "Beginner"
  },
  {
    id: 6,
    title: "GitHub Copilot Essentials",
    description: "Integrate Copilot across full-stack projects; accept/edit/reject best-practices",
    icon: Github,
    color: "from-gray-500 to-slate-500",
    difficulty: "Beginner"
  },
  {
    id: 8,
    title: "Cursor IDE Quick-Start",
    description: "AI-assisted navigation, inline chat, context windows for large codebases",
    icon: MousePointer,
    color: "from-teal-500 to-cyan-500",
    difficulty: "Beginner"
  },
  // Intermediate modules
  {
    id: 3,
    title: "Core Prompt-Engineering Patterns",
    description: "Role, context, constraints, clarity; reusable templates for code and docs",
    icon: MessageSquare,
    color: "from-green-500 to-emerald-500",
    difficulty: "Intermediate"
  },
  {
    id: 4,
    title: "Advanced Prompt Techniques",
    description: "Zero-shot, few-shot, chain-of-thought/tree-of-thought, prompt libraries",
    icon: Lightbulb,
    color: "from-yellow-500 to-orange-500",
    difficulty: "Intermediate"
  },
  {
    id: 5,
    title: "Prompt Testing, Evaluation & Guardrails",
    description: "Catch hallucinations, enforce tone/format with Promptfoo & Guardrails",
    icon: Shield,
    color: "from-red-500 to-pink-500",
    difficulty: "Intermediate"
  },
  {
    id: 10,
    title: "Lovable Design-to-Code Automation",
    description: "Extract Figma tokens and generate component specs & stories",
    icon: Figma,
    color: "from-pink-500 to-rose-500",
    difficulty: "Intermediate"
  },
  {
    id: 11,
    title: "Docs & Changelog Generation with LLMs",
    description: "Turn commits and PRs into polished Markdown and release notes",
    icon: FileText,
    color: "from-blue-500 to-indigo-500",
    difficulty: "Intermediate"
  },
  // Advanced modules
  {
    id: 7,
    title: "Deep-Dive: Copilot Power-User Workflows",
    description: "Pair programming, multi-file generation, refactor & test scaffolding",
    icon: Code,
    color: "from-indigo-500 to-purple-500",
    difficulty: "Advanced"
  },
  {
    id: 9,
    title: "Cursor Advanced Automation",
    description: "Refactoring scripts, custom commands, expert prompt packs",
    icon: Wand2,
    color: "from-violet-500 to-purple-500",
    difficulty: "Advanced"
  },
  {
    id: 12,
    title: "Model Context Protocol (MCP) Foundations",
    description: "Tool manifests, prompt endpoints, structured outputs",
    icon: Network,
    color: "from-emerald-500 to-teal-500",
    difficulty: "Advanced"
  },
  {
    id: 13,
    title: "Building Your First MCP Tool",
    description: "Component builder/changelog generator with @modelcontextprotocol/sdk",
    icon: Wrench,
    color: "from-orange-500 to-red-500",
    difficulty: "Advanced"
  },
  {
    id: 14,
    title: "Retrieval-Augmented Generation (RAG) for Engineering",
    description: "Chunking, embeddings, vector search with LangChain & LlamaIndex",
    icon: Search,
    color: "from-cyan-500 to-blue-500",
    difficulty: "Advanced"
  },
  {
    id: 15,
    title: "Hands-On RAG Docbot",
    description: "Answer README & Lovable questions via Vercel AI SDK",
    icon: Bot,
    color: "from-green-500 to-cyan-500",
    difficulty: "Advanced"
  },
  {
    id: 18,
    title: "Small & Multimodal Models in Practice",
    description: "Phi-3, Gemma, Mistral, image/code/voice inputs, on-device assistants",
    icon: Cpu,
    color: "from-yellow-500 to-orange-500",
    difficulty: "Advanced"
  },
  {
    id: 19,
    title: "AI-Driven Static Analysis & Test Generation",
    description: "Find bugs, anti-patterns; fuzz, unit, integration & E2E tests",
    icon: Bug,
    color: "from-red-500 to-orange-500",
    difficulty: "Advanced"
  },
  {
    id: 21,
    title: "AI Agents and Platform",
    description: "Build intelligent agents with platform integration, multi-agent orchestration, and autonomous task execution",
    icon: ZapIcon,
    color: "from-purple-500 to-blue-500",
    difficulty: "Advanced"
  },
  // Expert modules
  {
    id: 16,
    title: "Autonomous Agents & Task Planners",
    description: "AutoGen, CrewAI, DSPy; decompose PRDs into dev tasks",
    icon: Bot,
    color: "from-purple-500 to-indigo-500",
    difficulty: "Expert"
  },
  {
    id: 17,
    title: "Agent Orchestration in n8n & MCP",
    description: "Multi-step workflows: generate component → write tests → draft docs",
    icon: Workflow,
    color: "from-teal-500 to-green-500",
    difficulty: "Expert"
  },
  {
    id: 20,
    title: "Capstone: End-to-End AI-Enhanced SDLC",
    description: "Apply agents, RAG, MCP, Copilot & prompts to ship a full feature",
    icon: Trophy,
    color: "from-gold-500 to-yellow-500 via-amber-500",
    difficulty: "Expert"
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

export const CourseModules = () => {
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courseModules.map((module) => {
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
    </section>
  );
};
