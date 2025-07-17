import React from 'react';
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Video, 
  FileText, 
  Download, 
  ExternalLink,
  Users,
  Clock,
  Star,
  Award,
  Target,
  GraduationCap,
  Code,
  MessageSquare,
  TrendingUp,
  Lightbulb
} from "lucide-react";

const trainingResources = [
  {
    id: 1,
    title: "GenAI Fundamentals Workshop",
    description: "Interactive workshop covering the basics of generative AI, prompt engineering, and practical applications in software development.",
    type: "Workshop",
    duration: "4 hours",
    format: "In-person",
    level: "Beginner",
    instructor: "ESi Expert Team",
    materials: [
      { name: "Workshop Slides", type: "pdf", size: "2.5 MB" },
      { name: "Hands-on Exercises", type: "zip", size: "15 MB" },
      { name: "Resource Links", type: "pdf", size: "850 KB" }
    ],
    videoUrl: "/training/genai-fundamentals-preview",
    registrationUrl: "/register/genai-fundamentals"
  },
  {
    id: 2,
    title: "Advanced Prompt Engineering Masterclass",
    description: "Deep dive into advanced prompt techniques, evaluation methods, and building robust AI-assisted workflows.",
    type: "Masterclass",
    duration: "6 hours",
    format: "Virtual",
    level: "Advanced",
    instructor: "ESi Senior Consultants",
    materials: [
      { name: "Masterclass Recording", type: "mp4", size: "1.2 GB" },
      { name: "Prompt Templates Library", type: "zip", size: "5 MB" },
      { name: "Case Study Examples", type: "pdf", size: "3.1 MB" }
    ],
    videoUrl: "/training/prompt-engineering-preview",
    registrationUrl: "/register/prompt-engineering"
  },
  {
    id: 3,
    title: "AI-Powered SDLC Integration",
    description: "Learn how to integrate AI tools throughout the software development lifecycle for maximum productivity and quality.",
    type: "Course",
    duration: "8 hours",
    format: "Hybrid",
    level: "Intermediate",
    instructor: "ESi Technical Team",
    materials: [
      { name: "Course Curriculum", type: "pdf", size: "1.8 MB" },
      { name: "Demo Projects", type: "zip", size: "25 MB" },
      { name: "Integration Guides", type: "pdf", size: "4.2 MB" }
    ],
    videoUrl: "/training/sdlc-integration-preview",
    registrationUrl: "/register/sdlc-integration"
  },
  {
    id: 4,
    title: "Enterprise AI Governance & Best Practices",
    description: "Comprehensive guide to implementing AI governance, security considerations, and establishing best practices in enterprise environments.",
    type: "Seminar",
    duration: "3 hours",
    format: "Virtual",
    level: "Expert",
    instructor: "ESi Leadership Team",
    materials: [
      { name: "Governance Framework", type: "pdf", size: "2.1 MB" },
      { name: "Security Checklist", type: "pdf", size: "950 KB" },
      { name: "Policy Templates", type: "zip", size: "8 MB" }
    ],
    videoUrl: "/training/governance-preview",
    registrationUrl: "/register/governance"
  }
];

const getLevelColor = (level: string) => {
  switch (level) {
    case "Beginner": return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Intermediate": return "bg-amber-50 text-amber-700 border-amber-200";
    case "Advanced": return "bg-orange-50 text-orange-700 border-orange-200";
    case "Expert": return "bg-red-50 text-red-700 border-red-200";
    default: return "bg-gray-50 text-gray-700 border-gray-200";
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "Workshop": return <Users className="h-4 w-4" />;
    case "Masterclass": return <Award className="h-4 w-4" />;
    case "Course": return <BookOpen className="h-4 w-4" />;
    case "Seminar": return <Video className="h-4 w-4" />;
    default: return <FileText className="h-4 w-4" />;
  }
};

const aiTools = [
  {
    name: "Amazon Bedrock",
    purpose: "Build with foundational models (Claude, Llama, etc.)",
    contact: "Ye Wu"
  },
  {
    name: "Cursor",
    purpose: "AI coding assistant to write, debug, and refactor faster",
    contact: "Ming Ying"
  },
  {
    name: "GitHub Copilot",
    purpose: "AI-powered coding assistant for writing and refactoring code",
    contact: "Ming Ying"
  },
  {
    name: "Loveable",
    purpose: "No-code platform for AI-powered assistants and prototypes",
    contact: "Yizhen Chen"
  },
  {
    name: "ChatGPT API",
    purpose: "Integrate ChatGPT LLM into apps (non-NCI data only)",
    contact: "Ye Wu"
  }
];

const freeResources = [
  {
    name: "AWS Skill Builder",
    description: "All ESI staff can access free, online, on-demand AI and technical learning through AWS.",
    type: "Free"
  },
  {
    name: "Udemy (Montgomery County Library)",
    description: "If you hold a Montgomery County Library card, you can access Udemy courses for free.",
    type: "Free"
  }
];

const licensedPlatforms = [
  {
    name: "PluralSight",
    description: "Technical deep dives into AI, software development, cloud, and data science.",
    contact: "Rebecca Ferleman"
  },
  {
    name: "Udemy (Corporate License)",
    description: "A curated library of AI and technology courses.",
    contact: "Rebecca Ferleman"
  }
];

export default function TrainingResources() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            ESI Training Resources Hub
          </h1>
          <p className="text-2xl font-semibold text-primary mb-6">
            Lead the Change. Build with AI.
          </p>
          <div className="max-w-4xl mx-auto space-y-4 text-lg text-muted-foreground">
            <p>
              We are not at the edge of a trend — we are in the midst of a transformation. AI is not optional. It is necessary. 
              It is reshaping industries, roles, and expectations—and it's time for us to lead, not follow.
            </p>
            <p>
              We are not changing our culture. Our values of innovation, humility, collaboration, and integrity remain constant. 
              What is changing is how we think, how we build, and how we deliver.
            </p>
            <p className="font-semibold text-foreground">
              As Ye said: "AI is in our DNA."
            </p>
            <p>
              To support you in this transformation, we've curated resources to help you learn, explore, and lead with AI.
            </p>
          </div>
        </div>

        {/* What You Should Do Now Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">What You Should Do Now</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* September AI Challenge */}
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">1</div>
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl">Prepare for the September AI Challenge and Client Showcase</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  In September, teams from CRDC, CCDI Hub, CCDI C3DC, ICDC, CTDC/PopSci, Analysis Tools, DevOps, QA, 
                  Bioinformatics, and PM will present real-world AI applications to FNL and NCI clients.
                </p>
                <p className="text-muted-foreground">
                  This is your opportunity to showcase how we are using AI today—the third track of our AIDE roadmap.
                </p>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="font-semibold text-amber-800">Final use case selections are due by the August developer meeting.</p>
                  <p className="text-amber-700 text-sm mt-1">If you need inspiration, revisit ideas discussed at Monday's brainstorming session.</p>
                </div>
              </CardContent>
            </Card>

            {/* AI Training Opportunities */}
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl">Pursue AI & Technical Training Opportunities</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Multiple training options are available to help you develop AI skills and stay current with technology.
                </p>
                <Button className="w-full">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Explore Training Options Below
                </Button>
              </CardContent>
            </Card>

            {/* AI Tools at ESI */}
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
                  <Code className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl">Explore AI Tools at ESI</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Ready to put AI to work? These tools are available through ESI's internal Proof of Concept (POC) programs.
                </p>
                <Button className="w-full" variant="outline">
                  <Lightbulb className="h-4 w-4 mr-2" />
                  View Available Tools Below
                </Button>
              </CardContent>
            </Card>

            {/* Talk to Manager */}
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">4</div>
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl">Talk to Your Manager About Training</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Your manager can help identify the right training opportunities aligned with your current work and career goals.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Performance Reviews & AI</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• AI training and adoption will be reflected in performance goals</li>
                    <li>• Updates will apply to 2025 reviews (for those who haven't received theirs yet)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Free Training Resources */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Free Training Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {freeResources.map((resource, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{resource.name}</CardTitle>
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      {resource.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{resource.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Licensed Platforms */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Training Platform Subscriptions (License Required)</h2>
          <p className="text-muted-foreground mb-8">To request a license, please contact Rebecca Ferleman.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {licensedPlatforms.map((platform, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{platform.name}</CardTitle>
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                      License Required
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{platform.description}</p>
                  <Button size="sm" variant="outline">
                    Contact {platform.contact}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Tools Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">AI Tools Available at ESI</h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold">Tool</th>
                      <th className="text-left p-4 font-semibold">Purpose</th>
                      <th className="text-left p-4 font-semibold">POC Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {aiTools.map((tool, index) => (
                      <tr key={index} className="border-b hover:bg-muted/25">
                        <td className="p-4 font-medium">{tool.name}</td>
                        <td className="p-4 text-muted-foreground">{tool.purpose}</td>
                        <td className="p-4">
                          <Button size="sm" variant="outline">
                            Contact {tool.contact}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Support Section */}
        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-6 text-center">We're Here to Support You</h2>
          <p className="text-xl text-center text-muted-foreground mb-8">
            You are not in this alone. We are building this together.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Leadership Q&A</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Ye Wu and Kai-ling will join team project meetings next week to answer questions.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>Feedback Opportunity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  If you haven't already, please complete the All Hands Survey — your feedback shapes what's next.
                </p>
                <Button size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Take Survey
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Original Training Programs Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">ESi Training Programs</h2>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Training Programs", value: "15+", icon: BookOpen },
              { label: "Hours of Content", value: "120+", icon: Clock },
              { label: "Expert Instructors", value: "8", icon: Users },
              { label: "Satisfaction Rate", value: "98%", icon: Star }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-card border border-border rounded-lg">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Training Resources Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {trainingResources.map((resource) => (
              <Card key={resource.id} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(resource.type)}
                      <Badge variant="outline" className="text-xs">
                        {resource.type}
                      </Badge>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getLevelColor(resource.level)}`}
                    >
                      {resource.level}
                    </Badge>
                  </div>
                  
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {resource.title}
                  </CardTitle>
                  
                  <CardDescription className="text-sm leading-relaxed">
                    {resource.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Resource Details */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{resource.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Video className="h-4 w-4" />
                        <span>{resource.format}</span>
                      </div>
                    </div>
                    <span className="font-medium">{resource.instructor}</span>
                  </div>
                  
                  {/* Materials */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-foreground">Available Materials:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {resource.materials.map((material, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-3 w-3 text-muted-foreground" />
                            <span>{material.name}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-muted-foreground">{material.size}</span>
                            <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex space-x-2 pt-4">
                    <Button className="flex-1" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Register Now
                    </Button>
                    <Button variant="outline" size="sm">
                      <Video className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-primary/5 border border-primary/10 rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Ready to Transform Your Development Process?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of developers who have already enhanced their productivity with ESi's comprehensive GenAI training programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              Browse All Programs
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              Contact ESi Team
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
