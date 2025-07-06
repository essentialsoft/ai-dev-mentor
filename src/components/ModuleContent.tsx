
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
    case "Beginner": return "bg-green-500/20 text-green-300 border-green-500/30";
    case "Intermediate": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
    case "Advanced": return "bg-orange-500/20 text-orange-300 border-orange-500/30";
    case "Expert": return "bg-red-500/20 text-red-300 border-red-500/30";
    default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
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
        <h1 className="text-2xl font-bold text-white mb-4">Module Not Found</h1>
        <p className="text-gray-400">The requested module could not be found.</p>
      </div>
    );
  }

  const IconComponent = module.icon;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8">
        <div className="flex items-start space-x-6 mb-6">
          <div className={`bg-gradient-to-r ${module.color} p-4 rounded-xl`}>
            <IconComponent className="h-8 w-8 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-3">
              <span className="text-sm text-gray-400 font-mono">Module {moduleId}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(module.difficulty)}`}>
                {module.difficulty}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-3">{module.title}</h1>
            <p className="text-gray-300 text-lg">{module.description}</p>
          </div>
        </div>

        {/* Module Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="flex items-center space-x-3">
            <Clock className="h-5 w-5 text-cyan-400" />
            <div>
              <p className="text-sm text-gray-400">Duration</p>
              <p className="text-white font-medium">{module.duration}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Users className="h-5 w-5 text-cyan-400" />
            <div>
              <p className="text-sm text-gray-400">Prerequisites</p>
              <p className="text-white font-medium">{module.prerequisites}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Target className="h-5 w-5 text-cyan-400" />
            <div>
              <p className="text-sm text-gray-400">Level</p>
              <p className="text-white font-medium">{module.difficulty}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Objectives */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Learning Objectives</h2>
        <ul className="space-y-3">
          {module.objectives.map((objective, index) => (
            <li key={index} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
              <p className="text-gray-300">{objective}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Course Content */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Course Content</h2>
        <div className="space-y-6">
          {module.content.map((section, index) => (
            <div key={index} className="border-l-2 border-cyan-400/30 pl-6">
              <h3 className="text-lg font-medium text-white mb-3">{section.section}</h3>
              <ul className="space-y-2">
                {section.topics.map((topic, topicIndex) => (
                  <li key={topicIndex} className="flex items-center space-x-3">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <span className="text-gray-300">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Practical Exercises */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Practical Exercises</h2>
        <div className="space-y-3">
          {module.practicalExercises.map((exercise, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold rounded-full w-6 h-6 flex items-center justify-center mt-0.5">
                {index + 1}
              </div>
              <p className="text-gray-300">{exercise}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 font-semibold">
          Start Module
        </button>
        <button className="bg-white/10 text-white px-8 py-3 rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20 font-semibold">
          Download Materials
        </button>
      </div>
    </div>
  );
};
