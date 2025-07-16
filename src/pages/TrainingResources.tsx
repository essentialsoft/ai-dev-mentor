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
  Award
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

export default function TrainingResources() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            ESi Training Resources
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive training programs, workshops, and resources designed to accelerate your GenAI journey. 
            Led by ESi's expert team with hands-on experience in enterprise AI implementation.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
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

        {/* Call to Action */}
        <div className="text-center mt-16 bg-primary/5 border border-primary/10 rounded-2xl p-12">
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