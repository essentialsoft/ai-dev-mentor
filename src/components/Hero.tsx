import { ArrowRight, Sparkles, Code2, Brain } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

export const Hero = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">20 Comprehensive Modules</span>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          Master{" "}
          <span className="text-primary">
            Generative AI
          </span>
          <br />
          for{" "}
          <TypeAnimation
            sequence={[
              "Software Development",
              3000,
              "Software Testing",
              3000,
              "DevOps",
              3000,
              "Project Management",
              3000,
              "System Architecture",
              3000,
              "Cloud Engineering",
              3000,
            ]}
            speed={50}
            repeat={Infinity}
            className="text-primary"
          />
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
          From fundamentals to advanced automation - learn how to integrate AI into your entire 
          software development lifecycle with hands-on training in the latest tools and techniques.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors flex items-center space-x-2 font-semibold">
            <span>Start Learning</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <button className="border border-border text-foreground px-8 py-4 rounded-lg hover:bg-muted transition-colors">
            View Curriculum
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center space-y-4 p-6 bg-card rounded-lg border border-border hover:shadow-lg transition-shadow">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Code2 className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground">Hands-On Coding</h3>
            <p className="text-muted-foreground text-center text-sm">Build real projects with GitHub Copilot, Cursor IDE, and more</p>
          </div>
          
          <div className="flex flex-col items-center space-y-4 p-6 bg-card rounded-lg border border-border hover:shadow-lg transition-shadow">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground">Advanced Techniques</h3>
            <p className="text-muted-foreground text-center text-sm">Master RAG, agents, prompt engineering, and model fine-tuning</p>
          </div>
          
          <div className="flex flex-col items-center space-y-4 p-6 bg-card rounded-lg border border-border hover:shadow-lg transition-shadow">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground">Complete SDLC</h3>
            <p className="text-muted-foreground text-center text-sm">End-to-end AI integration in your development workflow</p>
          </div>
        </div>
      </div>
    </section>
  );
};
