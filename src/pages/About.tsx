import React from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code, 
  Brain, 
  Users, 
  Award, 
  BookOpen, 
  Target, 
  Lightbulb, 
  Zap,
  Shield,
  CheckCircle
} from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Code,
      title: "AI-Powered Development",
      description: "Learn to integrate AI tools directly into your development workflow with practical, hands-on examples."
    },
    {
      icon: Brain,
      title: "Comprehensive Curriculum",
      description: "20 structured modules covering everything from fundamentals to advanced automation techniques."
    },
    {
      icon: Users,
      title: "Expert-Led Training",
      description: "Content developed by industry professionals with real-world AI implementation experience."
    },
    {
      icon: Award,
      title: "Certification Ready",
      description: "Prepare for industry certifications with our comprehensive assessment and practical projects."
    }
  ];

  const stats = [
    { number: "20+", label: "Training Modules" },
    { number: "50+", label: "Hours of Content" },
    { number: "100+", label: "Practical Examples" },
    { number: "24/7", label: "Learning Support" }
  ];

  const topics = [
    "Prompt Engineering Fundamentals",
    "GitHub Copilot Integration",
    "Cursor IDE Automation",
    "RAG Implementation",
    "Multi-Agent Systems",
    "LLM Fine-tuning",
    "AI Security & Ethics",
    "Production Deployment"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 p-4 rounded-full">
                <BookOpen className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              About GenAI Training
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Empowering developers to harness the full potential of generative AI in their 
              software development lifecycle through comprehensive, practical training.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="mb-16">
            <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-foreground mb-4">Our Mission</CardTitle>
                <CardDescription className="text-lg text-muted-foreground max-w-4xl mx-auto">
                  To bridge the gap between cutting-edge AI technology and practical software development, 
                  providing developers with the skills and knowledge needed to integrate generative AI 
                  seamlessly into their workflows and create innovative solutions.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Features */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Why Choose GenAI Training?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="bg-primary/10 p-3 rounded-full w-fit mx-auto mb-4">
                        <IconComponent className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-lg font-semibold">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div className="mb-16">
            <div className="bg-muted/30 rounded-xl p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              What You'll Learn
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-6">Core Topics Covered</h3>
                <div className="space-y-3">
                  {topics.map((topic, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-6">Learning Approach</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Target className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-medium text-foreground">Hands-On Projects</h4>
                      <p className="text-sm text-muted-foreground">Real-world applications with practical coding exercises</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Lightbulb className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-medium text-foreground">Interactive Learning</h4>
                      <p className="text-sm text-muted-foreground">Step-by-step tutorials with immediate feedback</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-medium text-foreground">Progressive Difficulty</h4>
                      <p className="text-sm text-muted-foreground">From beginner concepts to expert-level implementations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-medium text-foreground">Best Practices</h4>
                      <p className="text-sm text-muted-foreground">Security, ethics, and production-ready implementations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Path */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              Your Learning Journey
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="bg-emerald-100 text-emerald-700 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold">1</span>
                  </div>
                  <CardTitle className="text-lg">Foundations</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Start with AI fundamentals and prompt engineering basics
                  </p>
                  <Badge variant="secondary" className="mt-2">Beginner</Badge>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="bg-amber-100 text-amber-700 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold">2</span>
                  </div>
                  <CardTitle className="text-lg">Integration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Learn to integrate AI tools into your development workflow
                  </p>
                  <Badge variant="secondary" className="mt-2">Intermediate</Badge>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="bg-red-100 text-red-700 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold">3</span>
                  </div>
                  <CardTitle className="text-lg">Mastery</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    Build advanced AI systems and deploy to production
                  </p>
                  <Badge variant="secondary" className="mt-2">Advanced</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Ready to Transform Your Development Skills?
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Join thousands of developers who are already using AI to accelerate their 
                  development process and create innovative solutions.
                </p>
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                  Start Your Journey
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;