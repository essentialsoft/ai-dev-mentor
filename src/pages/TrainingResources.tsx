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
    name: "ChatGPT API",
    purpose: "Integrate ChatGPT LLM into apps (non-NCI data only)",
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
  }
];

const freeResources = [
  {
    name: "AWS Skill Builder",
    description: "You can enroll in free, online, and on-demand technical learning courses through the Amazon Web Services Skill Builder. Create a training and certification account with your personal email address to access the catalog of courses.",
    type: "Free",
    link: "https://skillbuilder.aws/?cta=free"
  },
  {
    name: "Udemy (Public Library)",
    description: "You may be able to access Udemy courses for free through your public library. Find out whether your library offers this option and instructions to access the license.",
    type: "Free",
    link: "https://mcpl.aspendiscovery.org/WebBuilder/WebResource?id=5"
  },
];

const licensedPlatforms = [
  {
    name: "PluralSight",
    description: "Technical deep dives into AI, software development, cloud, and data science.",
  },
  {
    name: "Udemy (Corporate License)",
    description: "A curated library of AI and technology courses.",
  },
  {
    name: "Coursera",
    description: "University-backed specializations and professional certificates across data, AI, and business.",
  }
];

export default function TrainingResources() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="mx-auto max-w-7xl mb-16">
          <h1 className="mx-auto text-4xl md:text-5xl font-bold text-foreground mb-6">
            ESI Training Resources Hub
          </h1>
          <p className="text-2xl font-semibold text-primary mb-6">
            Lead the Change. Build with AI.
          </p>
          <div className="max-w-7xl mx-auto space-y-4 text-lg text-muted-foreground">
            <p>
              We are not at the edge of a trend — we are in the midst of a transformation. AI is not optional. It is necessary. It is reshaping industries, roles, and expectations—and it's time for us to lead, not follow.
            </p>
            <p>
              We are not changing our culture. Our values of innovation, humility, collaboration, and integrity remain constant. What is changing is how we think, how we build, and how we deliver.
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
            <h2 className="text-3xl font-bold text-foreground mb-8">What You Should Do Now</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* AI Training Opportunities */}
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-2">
                  </div>
                  <CardTitle className="text-xl">Pursue Training Opportunities</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                   Multiple training options are available to help you develop AI skills and stay current with technology.
                  </p>
                </CardContent>
              </Card>

              {/* AI Tools at ESI */}
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-2">
                  </div>
                  <CardTitle className="text-xl">Explore AI Tools at ESI</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                   Ready to put AI to work? These tools are available through ESI's internal Proof of Concept (POC) programs.
                  </p>
                </CardContent>
              </Card>

              {/* Talk to Manager */}
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-2">
                  </div>
                  <CardTitle className="text-xl">Link Your Certification</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                  Once you’ve earned an AWS certification, follow our instructions to link it to ESI’s Amazon Partnership Network (APN) account. 
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

        {/* Free Training Resources */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Pursue Training Opportunities</h2>
          <h3 className="text-2xl font-semibold text-foreground mb-6">Free Training Resources</h3>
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
                  <div className="mr-2 mt-4">
                      <Button size="sm" variant="outline" asChild>
                        <a href={resource.link} aria-label="start training">Start Training</a>
                      </Button>
                </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Licensed Platforms */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Licensed Training Resources </h2>
          <p className="text-muted-foreground mb-8">We hold enterprise licenses for the following training platforms. Licenses are limited and available upon request.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {licensedPlatforms.map((platform, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{platform.name}</CardTitle>
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                      ESI hold License 
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{platform.description}</p>
                  <Button size="sm" variant="outline">
                   <a href="mailto:hr@essential-soft.com" aria-label="Email HR to request APN account">Contact HR </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Tools Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Explore Enterprise AI Tools </h2>
          <p className="text-muted-foreground mb-8">We hold enterprise licenses for AI tools. Request a license to use for training projects and work.</p>
        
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
    {/*Link Your Certification Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Link Your Certification</h2>
           <p className="text-muted-foreground mb-8">Once you’ve earned an AWS certification, you should link it to ESI’s Amazon Partnership Network (APN) account. </p>
         
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* AI Training Opportunities */}
            <Card className=" border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="text-xl">    <span className="flex items-center space-x-2 mb-2 absolute">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">1</div>
                </span>
                <span className="pl-[50px]">Join ESI APN Account</span></CardTitle>
              </CardHeader>
              <CardContent className="ml-10">
                <p className="text-muted-foreground mb-4">
                  If this is your first certification, we'll need to invite you to our ESI APN account. To do that, follow these steps:
                  </p>
                <ol className="list-decimal list-inside text-muted-foreground mb-4 space-y-2">
                  <li>
                    Submit a request to HR  for an APN user account. You will receive an invitation to join our APN through your ESI email.
                  
                  </li>
                  <li>Click the link in the email from AWS to set up your account using your ESI email address.</li>
                  <li>Fill out the sign-up form and click Verify Email to confirm your ESI email with AWS.</li>
                </ol>

                <div className="mr-2">
                      <Button size="sm" variant="outline" asChild>
                        <a href="mailto:hr@essential-soft.com" aria-label="Email HR to request APN account">Contact HR </a>
                      </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20">
                  <CardHeader>
                <CardTitle className="text-xl">    <span className="flex items-center space-x-2 mb-2 absolute">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
                </span>
                <span className="pl-[50px]">Link Certifications</span></CardTitle>
              </CardHeader>
              <CardContent  className="ml-10">
                <p className="text-muted-foreground mb-4">
                  Once you've set up your APN user account, you can link your certification to ESI:
                </p> 
                
                <ol className="list-decimal list-inside text-muted-foreground mb-4 space-y-2">
                  <li>Log into ESI's APN.</li>
                  <li>Under My Profile (at the top right), click My AWS Certifications.</li>
                  <li>Find the option to add your AWS Training and Certification (T&C) Account Email (the personal email you used to access the AWS Skill builder).</li>
                  <li> Add your T&C email to your APN Account profile to push your certifications to ESI’s APN Account. </li>
                  <li> Email ESI HR so they can record your certification.</li>
                </ol>

                 <div className="mr-2">
                      <Button size="sm" variant="outline" asChild>
                        <a href="mailto:hr@essential-soft.com" aria-label="Email HR to request APN account">Contact HR </a>
                      </Button>
                </div>
              </CardContent>
            </Card>
          </div>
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
                  <span>Ask AI Task Force</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                 Have a question about a tool, process, or concept? Our AI taskforce can help.
                </p>
                  <Button size="sm" variant="outline" asChild>
                  <a href="mailto:AITaskForce@essential-soft.com" aria-label="Email AI Task Force">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Email AI Task Force
                  </a>
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>Post in #TechTalk</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                 Struggling with a concept or need a study buddy? Start a conversation in our #TechTalk Slack channel.
                </p>
                <Button size="sm" variant="outline" asChild>
                  <a href="https://esi-4fd1891.slack.com/archives/C04HPNH0AUS" aria-label="Email AI Task Force">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Start a conversation
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
