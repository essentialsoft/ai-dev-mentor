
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
  Clock,
  Users,
  Target
} from "lucide-react";

const moduleDetails = {
  1: {
    title: "Generative AI Fundamentals for Developers",
    description: "Master transformers, diffusion models, and why they matter in everyday coding",
    icon: BookOpen,
    color: "from-blue-500 to-cyan-500",
    difficulty: "Beginner",
    duration: "2 hours",
    prerequisites: "Basic programming knowledge",
    objectives: [
      "Understand the core concepts of transformers and attention mechanisms",
      "Learn how diffusion models work and their applications",
      "Identify use cases for generative AI in software development",
      "Distinguish between different types of AI models and their strengths"
    ],
    content: [
      {
        section: "Introduction to Generative AI",
        topics: ["What is Generative AI?", "History and Evolution", "Current State of the Field"]
      },
      {
        section: "Transformer Architecture",
        topics: ["Attention Mechanisms", "Self-Attention", "Multi-Head Attention", "Positional Encoding"]
      },
      {
        section: "Diffusion Models",
        topics: ["Forward and Reverse Process", "Noise Scheduling", "Training Process", "Applications"]
      },
      {
        section: "Practical Applications",
        topics: ["Code Generation", "Documentation Writing", "Code Review Assistance", "Bug Detection"]
      }
    ],
    practicalExercises: [
      "Set up and interact with a basic language model",
      "Generate code snippets using AI",
      "Compare outputs from different model architectures"
    ]
  },
  2: {
    title: "Predictive vs Generative AI in the SDLC",
    description: "Learn to choose the right approach for coding, testing, docs, and DevOps",
    icon: Zap,
    color: "from-purple-500 to-pink-500",
    difficulty: "Beginner",
    duration: "1.5 hours",
    prerequisites: "Module 1 completion",
    objectives: [
      "Understand the differences between predictive and generative AI",
      "Learn when to use each approach in software development",
      "Identify optimal use cases across the SDLC",
      "Develop decision-making frameworks for AI tool selection"
    ],
    content: [
      {
        section: "Predictive AI Overview",
        topics: ["Classification Tasks", "Regression Models", "Anomaly Detection", "Predictive Analytics"]
      },
      {
        section: "Generative AI Overview",
        topics: ["Content Creation", "Code Generation", "Natural Language Processing", "Creative Tasks"]
      },
      {
        section: "SDLC Integration",
        topics: ["Planning Phase", "Development Phase", "Testing Phase", "Deployment & Maintenance"]
      },
      {
        section: "Decision Framework",
        topics: ["Use Case Analysis", "Cost-Benefit Assessment", "Tool Selection Criteria", "Implementation Strategy"]
      }
    ],
    practicalExercises: [
      "Analyze a development workflow and identify AI opportunities",
      "Create a decision matrix for AI tool selection",
      "Design an AI-enhanced development pipeline"
    ]
  }
  // Add more modules as needed - for brevity, showing structure for first 2 modules
};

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
  const module = moduleDetails[moduleId as keyof typeof moduleDetails];

  if (!module) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-foreground mb-4">Module Not Found</h1>
        <p className="text-muted-foreground">The requested module could not be found.</p>
      </div>
    );
  }

  const IconComponent = module.icon;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
        <div className="flex items-start space-x-6 mb-6">
          <div className="bg-primary/10 p-4 rounded-xl">
            <IconComponent className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-3">
              <span className="text-sm text-muted-foreground font-mono">Module {moduleId}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(module.difficulty)}`}>
                {module.difficulty}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-card-foreground mb-3">{module.title}</h1>
            <p className="text-muted-foreground text-lg">{module.description}</p>
          </div>
        </div>

        {/* Module Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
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

      {/* Learning Objectives */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-card-foreground mb-4">Learning Objectives</h2>
        <ul className="space-y-3">
          {module.objectives.map((objective, index) => (
            <li key={index} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
              <p className="text-muted-foreground">{objective}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Course Content */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-card-foreground mb-6">Course Content</h2>
        <div className="space-y-6">
          {module.content.map((section, index) => (
            <div key={index} className="border-l-2 border-primary/30 pl-6">
              <h3 className="text-lg font-medium text-card-foreground mb-3">{section.section}</h3>
              <ul className="space-y-2">
                {section.topics.map((topic, topicIndex) => (
                  <li key={topicIndex} className="flex items-center space-x-3">
                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
                    <span className="text-muted-foreground">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Practical Exercises */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-card-foreground mb-4">Practical Exercises</h2>
        <div className="space-y-3">
          {module.practicalExercises.map((exercise, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="bg-primary text-primary-foreground text-sm font-bold rounded-full w-6 h-6 flex items-center justify-center mt-0.5">
                {index + 1}
              </div>
              <p className="text-muted-foreground">{exercise}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold">
          Start Module
        </button>
        <button className="bg-muted text-muted-foreground px-8 py-3 rounded-lg hover:bg-muted/80 transition-colors border border-border font-semibold">
          Download Materials
        </button>
      </div>
    </div>
  );
};
