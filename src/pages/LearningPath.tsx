import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  BookOpen, 
  Play, 
  Github, 
  FileText, 
  ExternalLink, 
  Brain, 
  Code, 
  MessageSquare, 
  Shield, 
  Zap,
  Lightbulb,
  MousePointer,
  Bot,
  Network,
  Search,
  Trophy,
  Wrench
} from "lucide-react";

const LearningPath = () => {
  const knowledgeAreas = [
    {
      id: 1,
      title: "AI Fundamentals",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
      position: { x: 20, y: 20 },
      courseModules: [1, 2],
      resources: {
        udemy: ["Prompt Engineering for ChatGPT and AI Tools", "ChatGPT Complete Guide"],
        pluralsight: ["GitHub Copilot: The Big Picture", "Generative AI: The Big Picture"],
        youtube: ["Prompt Engineering Crash Course"],
        github: [{ name: "Prompt Engineering Guide", url: "https://github.com/dair-ai/Prompt-Engineering-Guide" }]
      }
    },
    {
      id: 2,
      title: "Prompt Engineering",
      icon: MessageSquare,
      color: "from-green-500 to-emerald-500",
      position: { x: 60, y: 10 },
      courseModules: [3, 4, 5],
      resources: {
        udemy: ["Prompt Engineering for ChatGPT and AI Tools"],
        youtube: ["AI Coding Assistants: Copilot vs Cursor vs Others"],
        github: [{ name: "GitHub Copilot Labs", url: "https://github.com/github/copilot-labs" }],
        papers: ["Prompting GPT-3 to be Reliable", "Prompt Engineering Patterns (DAIR AI)"]
      }
    },
    {
      id: 3,
      title: "AI-Assisted Coding",
      icon: Code,
      color: "from-purple-500 to-indigo-500",
      position: { x: 10, y: 60 },
      courseModules: [6, 7, 8, 9],
      resources: {
        udemy: ["React - The Complete Guide", "Next.js & React - The Complete Guide"],
        pluralsight: ["Building Applications with Node.js and Express 4.0", "Modern JavaScript: Getting Started"],
        youtube: ["React JS Full Course", "Next.js 14 Full Course"],
        github: [
          { name: "Next.js", url: "https://github.com/vercel/next.js" },
          { name: "Apollo Client", url: "https://github.com/apollographql/apollo-client" }
        ]
      }
    },
    {
      id: 4,
      title: "GenAI Applications",
      icon: Bot,
      color: "from-orange-500 to-red-500",
      position: { x: 70, y: 50 },
      courseModules: [14, 15, 16, 17],
      resources: {
        udemy: ["LangChain for LLM Application Development", "Generative AI: Build AI-Powered Apps"],
        pluralsight: ["Applied AI: Generative AI for Developers"],
        youtube: ["LangChain 101 Tutorial", "RAG Explained", "LLMOps: Why AI Ops Matter"],
        github: [
          { name: "LangChain", url: "https://github.com/hwchase17/langchain" },
          { name: "LlamaIndex", url: "https://github.com/jerryjliu/llama_index" }
        ],
        papers: ["RAG: Retrieval-Augmented Generation", "LLMOps Guide", "Scaling Language Models with Agents"]
      }
    },
    {
      id: 5,
      title: "Data & Knowledge",
      icon: Network,
      color: "from-teal-500 to-cyan-500",
      position: { x: 30, y: 80 },
      courseModules: [11, 12, 13],
      resources: {
        udemy: ["Neo4j & Cypher - Complete Guide", "ETL and Data Pipelines"],
        pluralsight: ["Applied Graph Databases: Neo4j", "Data Wrangling with Pandas"],
        youtube: ["Neo4j Crash Course", "Graph Databases Explained"],
        github: [
          { name: "Neo4j Graph Academy", url: "https://github.com/neo4j-graphacademy" },
          { name: "Pandas", url: "https://github.com/pandas-dev/pandas" }
        ],
        papers: ["FAIR Principles for Data Curation", "Knowledge Graphs Survey"]
      }
    },
    {
      id: 6,
      title: "AI Security & Ethics",
      icon: Shield,
      color: "from-red-500 to-pink-500",
      position: { x: 75, y: 80 },
      courseModules: [19],
      resources: {
        udemy: ["Responsible AI: Bias, Ethics & Law", "Introduction to AI Governance"],
        pluralsight: ["AI Security: Principles and Practices"],
        youtube: ["How to Prevent Prompt Injection", "AI Governance Explained"],
        papers: ["NIST AI Risk Management Framework", "EU AI Act Overview", "Microsoft Responsible AI Principles"]
      }
    }
  ];

  const connections = [
    { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 3 }, 
    { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 1, to: 6 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">
              AI Development Knowledge Map
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Interactive knowledge map connecting our course modules with curated learning resources
            </p>
          </div>

          {/* Mind Map Visualization */}
          <div className="relative bg-black/20 backdrop-blur-sm rounded-3xl p-8 mb-16 min-h-[600px] overflow-hidden">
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
                    stroke="rgba(34, 211, 238, 0.3)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                );
              })}
            </svg>

            {/* Knowledge Areas */}
            {knowledgeAreas.map((area) => {
              const IconComponent = area.icon;
              return (
                <div
                  key={area.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                  style={{ left: `${area.position.x}%`, top: `${area.position.y}%` }}
                >
                  {/* Central Node */}
                  <div className={`bg-gradient-to-r ${area.color} p-6 rounded-full shadow-lg group-hover:scale-110 transition-all duration-300 z-20`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Floating Card on Hover */}
                  <div className={`absolute w-80 bg-black/95 backdrop-blur-sm border border-white/20 rounded-xl p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto shadow-2xl ${
                    area.position.y < 40 ? 'top-full mt-4' : 'bottom-full mb-4'
                  } ${
                    area.position.x < 30 ? 'left-0' : area.position.x > 70 ? 'right-0' : 'left-1/2 transform -translate-x-1/2'
                  }`}
                  style={{ zIndex: 50 + area.id }}>
                    <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                      <IconComponent className="h-5 w-5" />
                      {area.title}
                    </h3>
                    
                    {/* Course Modules */}
                    <div className="mb-3">
                      <p className="text-xs text-gray-400 mb-1">Related Modules:</p>
                      <div className="flex gap-1 flex-wrap">
                        {area.courseModules.map(moduleId => (
                          <Link
                            key={moduleId}
                            to={`/module/${moduleId}`}
                            className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded border border-cyan-500/30 hover:bg-cyan-500/30 transition-colors"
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
                          <span className="text-orange-400 flex items-center gap-1">
                            <BookOpen className="h-3 w-3" /> Udemy
                          </span>
                          <ul className="text-gray-300 ml-4 space-y-1">
                            {area.resources.udemy.slice(0, 2).map((resource, idx) => (
                              <li key={idx} className="text-xs">• {resource}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {area.resources.github && (
                        <div>
                          <span className="text-purple-400 flex items-center gap-1">
                            <Github className="h-3 w-3" /> GitHub
                          </span>
                          <ul className="text-gray-300 ml-4 space-y-1">
                            {area.resources.github.slice(0, 2).map((resource, idx) => (
                              <li key={idx} className="text-xs">
                                <a href={resource.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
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
                  <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                    <span className="text-white text-sm font-medium bg-black/50 px-2 py-1 rounded backdrop-blur">
                      {area.title}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Central Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-8 rounded-full shadow-2xl">
                <Trophy className="h-12 w-12 text-white" />
              </div>
              <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <span className="text-white text-lg font-bold bg-black/50 px-4 py-2 rounded backdrop-blur">
                  AI Mastery
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-black/40 border-white/10 backdrop-blur-sm hover:bg-black/50 transition-all">
              <CardContent className="p-6 text-center">
                <BookOpen className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
                <h3 className="text-white font-bold mb-2">Start Learning</h3>
                <p className="text-gray-400 text-sm mb-4">Begin with our foundational modules</p>
                <Link to="/" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
                  View All Modules →
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 backdrop-blur-sm hover:bg-black/50 transition-all">
              <CardContent className="p-6 text-center">
                <Github className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-white font-bold mb-2">Practice Projects</h3>
                <p className="text-gray-400 text-sm mb-4">Hands-on coding with AI tools</p>
                <span className="text-purple-400 text-sm font-medium">Coming Soon</span>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 backdrop-blur-sm hover:bg-black/50 transition-all">
              <CardContent className="p-6 text-center">
                <Trophy className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-white font-bold mb-2">Certification</h3>
                <p className="text-gray-400 text-sm mb-4">Earn your AI development certificate</p>
                <span className="text-yellow-400 text-sm font-medium">Coming Soon</span>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningPath;