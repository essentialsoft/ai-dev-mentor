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
  Trophy 
} from "lucide-react";
import { Link } from "react-router-dom";

const courseModules = [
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
    id: 6,
    title: "GitHub Copilot Essentials",
    description: "Integrate Copilot across full-stack projects; accept/edit/reject best-practices",
    icon: Github,
    color: "from-gray-500 to-slate-500",
    difficulty: "Beginner"
  },
  {
    id: 7,
    title: "Deep-Dive: Copilot Power-User Workflows",
    description: "Pair programming, multi-file generation, refactor & test scaffolding",
    icon: Code,
    color: "from-indigo-500 to-purple-500",
    difficulty: "Advanced"
  },
  {
    id: 8,
    title: "Cursor IDE Quick-Start",
    description: "AI-assisted navigation, inline chat, context windows for large codebases",
    icon: MousePointer,
    color: "from-teal-500 to-cyan-500",
    difficulty: "Beginner"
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
    case "Beginner": return "bg-green-500/20 text-green-300 border-green-500/30";
    case "Intermediate": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
    case "Advanced": return "bg-orange-500/20 text-orange-300 border-orange-500/30";
    case "Expert": return "bg-red-500/20 text-red-300 border-red-500/30";
    default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
  }
};

export const CourseModules = () => {
  return (
    <section id="courses" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Complete Training Curriculum
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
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
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-white/20"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className={`bg-gradient-to-r ${module.color} p-3 rounded-lg`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400 font-mono">Module {module.id}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(module.difficulty)}`}>
                        {module.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {module.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  {module.description}
                </p>
                
                <div className="mt-4 pt-4 border-t border-white/10">
                  <Link 
                    to={`/module/${module.id}`}
                    className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center space-x-1 group"
                  >
                    <span>View Module</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 font-semibold">
            Start Your GenAI Journey
          </button>
        </div>
      </div>
    </section>
  );
};
