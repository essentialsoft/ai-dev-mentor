import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Play, Github, FileText, ExternalLink } from "lucide-react";

const LearningPath = () => {
  const learningPaths = [
    {
      id: 1,
      title: "AI-Assisted Software Development & Prompt Engineering",
      icon: "🔹",
      sections: [
        {
          type: "Udemy",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "Prompt Engineering for ChatGPT and AI Tools",
            "ChatGPT Complete Guide: Learn Midjourney, ChatGPT 4 & More"
          ]
        },
        {
          type: "Pluralsight", 
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "GitHub Copilot: The Big Picture",
            "Generative AI: The Big Picture"
          ]
        },
        {
          type: "YouTube",
          icon: <Play className="h-4 w-4" />,
          resources: [
            "Prompt Engineering Crash Course",
            "AI Coding Assistants: Copilot vs Cursor vs Others"
          ]
        },
        {
          type: "Repositories",
          icon: <Github className="h-4 w-4" />,
          resources: [
            { name: "Prompt Engineering Guide", url: "https://github.com/dair-ai/Prompt-Engineering-Guide" },
            { name: "GitHub Copilot Labs", url: "https://github.com/github/copilot-labs" }
          ]
        },
        {
          type: "Papers / Blogs",
          icon: <FileText className="h-4 w-4" />,
          resources: [
            "\"Prompting GPT-3 to be Reliable\" (arXiv 2303.xxxxx)",
            "Prompt Engineering Patterns (DAIR AI)"
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Modern Web Development (React, Next.js, Node.js, GraphQL)",
      icon: "🔹",
      sections: [
        {
          type: "Udemy",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "React - The Complete Guide (incl Hooks, Redux)",
            "Next.js & React - The Complete Guide",
            "Node.js, Express, MongoDB & More: The Complete Bootcamp"
          ]
        },
        {
          type: "Pluralsight",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "Building Applications with Node.js and Express 4.0",
            "Building Scalable Web Applications with Next.js",
            "Modern JavaScript: Getting Started"
          ]
        },
        {
          type: "YouTube",
          icon: <Play className="h-4 w-4" />,
          resources: [
            "React JS Full Course (freeCodeCamp)",
            "Next.js 14 Full Course",
            "GraphQL Full Tutorial"
          ]
        },
        {
          type: "Repositories",
          icon: <Github className="h-4 w-4" />,
          resources: [
            { name: "Next.js", url: "https://github.com/vercel/next.js" },
            { name: "Apollo Client", url: "https://github.com/apollographql/apollo-client" }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "GenAI-Powered Application Development (LangChain, RAG, LLMOps)",
      icon: "🔹",
      sections: [
        {
          type: "Udemy",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "LangChain for LLM Application Development",
            "Generative AI: Build AI-Powered Apps with LangChain & OpenAI"
          ]
        },
        {
          type: "Pluralsight",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "Applied AI: Generative AI for Developers",
            "AI-Powered Applications with OpenAI and Azure OpenAI"
          ]
        },
        {
          type: "YouTube",
          icon: <Play className="h-4 w-4" />,
          resources: [
            "LangChain 101 Tutorial",
            "Retrieval Augmented Generation (RAG) Explained",
            "LLMOps: Why AI Ops Matter for GenAI"
          ]
        },
        {
          type: "Repositories",
          icon: <Github className="h-4 w-4" />,
          resources: [
            { name: "LangChain", url: "https://github.com/hwchase17/langchain" },
            { name: "LlamaIndex", url: "https://github.com/jerryjliu/llama_index" }
          ]
        },
        {
          type: "Papers / Blogs",
          icon: <FileText className="h-4 w-4" />,
          resources: [
            "RAG: Retrieval-Augmented Generation",
            "LLMOps Guide (Weights & Biases)",
            "Scaling Language Models with Agents (arXiv)"
          ]
        }
      ]
    },
    {
      id: 4,
      title: "Data Curation (Graph Databases, ETL, Knowledge Graphs)",
      icon: "🔹",
      sections: [
        {
          type: "Udemy",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "Neo4j & Cypher - Complete Guide to Graph Databases",
            "ETL and Data Pipelines with Shell, Airflow, and Kafka"
          ]
        },
        {
          type: "Pluralsight",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "Applied Graph Databases: Neo4j",
            "Data Wrangling with Pandas and NumPy"
          ]
        },
        {
          type: "YouTube",
          icon: <Play className="h-4 w-4" />,
          resources: [
            "Neo4j Crash Course",
            "Graph Databases Explained",
            "ETL Pipelines Simplified"
          ]
        },
        {
          type: "Repositories",
          icon: <Github className="h-4 w-4" />,
          resources: [
            { name: "Neo4j Graph Academy", url: "https://github.com/neo4j-graphacademy" },
            { name: "Pandas", url: "https://github.com/pandas-dev/pandas" }
          ]
        },
        {
          type: "Papers / Blogs",
          icon: <FileText className="h-4 w-4" />,
          resources: [
            "FAIR Principles for Data Curation",
            "Knowledge Graphs: Introduction and Survey (arXiv)"
          ]
        }
      ]
    },
    {
      id: 5,
      title: "AI Security, Governance, and Ethics",
      icon: "🔹",
      sections: [
        {
          type: "Udemy",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "Responsible AI: Bias, Ethics & Law in AI",
            "Introduction to AI Governance"
          ]
        },
        {
          type: "Pluralsight",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "AI Security: Principles and Practices",
            "AI for Privacy and Compliance"
          ]
        },
        {
          type: "YouTube",
          icon: <Play className="h-4 w-4" />,
          resources: [
            "How to Prevent Prompt Injection (OpenAI Security)",
            "AI Governance Explained"
          ]
        },
        {
          type: "Papers / Blogs",
          icon: <FileText className="h-4 w-4" />,
          resources: [
            "NIST AI Risk Management Framework",
            "EU AI Act Overview",
            "Microsoft Responsible AI Principles"
          ]
        }
      ]
    },
    {
      id: 6,
      title: "Advanced Topics: Multi-Agent Systems, Vector DB, LLM Applications",
      icon: "🔹",
      sections: [
        {
          type: "Udemy",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "Generative AI Masterclass: Build AI-Powered Apps with LLMs",
            "OpenAI API + GPT Agents for Developers"
          ]
        },
        {
          type: "Pluralsight",
          icon: <BookOpen className="h-4 w-4" />,
          resources: [
            "Applied AI: Advanced Generative AI Concepts"
          ]
        },
        {
          type: "YouTube",
          icon: <Play className="h-4 w-4" />,
          resources: [
            "CrewAI: Multi-Agent Framework Tutorial",
            "Vector Databases (Weaviate / Pinecone) Explained"
          ]
        },
        {
          type: "Repositories",
          icon: <Github className="h-4 w-4" />,
          resources: [
            { name: "OpenDevin", url: "https://github.com/OpenDevin/OpenDevin" },
            { name: "CrewAI", url: "https://github.com/joaomdmoura/crewAI" }
          ]
        },
        {
          type: "Papers / Blogs",
          icon: <FileText className="h-4 w-4" />,
          resources: [
            "Multi-Agent Collaboration with LLMs (Microsoft Research)",
            "Vector Databases: Next-Gen Search Engines (arXiv)"
          ]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">
              AI Learning Path
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive roadmap with curated resources from Udemy, Pluralsight, YouTube, GitHub, and research papers to master AI development
            </p>
          </div>

          <div className="space-y-12">
            {learningPaths.map((path, index) => (
              <Card key={path.id} className="bg-black/40 border-white/10 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-white flex items-center gap-3">
                    <span className="text-2xl">{index + 1}️⃣</span>
                    {path.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {path.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="space-y-3">
                      <div className="flex items-center gap-2 mb-3">
                        {section.icon}
                        <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30">
                          📖 {section.type}
                        </Badge>
                      </div>
                      <div className="grid gap-2 ml-6">
                        {section.resources.map((resource, resourceIndex) => (
                          <div key={resourceIndex} className="text-gray-300 flex items-center gap-2">
                            <div className="w-1 h-1 bg-cyan-400 rounded-full" />
                            {typeof resource === 'string' ? (
                              <span>{resource}</span>
                            ) : (
                              <a 
                                href={resource.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
                              >
                                {resource.name}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/30 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Ready to Start Your AI Journey?</h3>
                <p className="text-gray-300 mb-6">
                  Follow this structured learning path to become proficient in AI-assisted development and generative AI applications.
                </p>
                <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105">
                  Start Learning
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningPath;