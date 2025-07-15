
import { ArrowRight, Sparkles, Code2, Brain } from "lucide-react";

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="flex items-center space-x-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 px-4 py-2 rounded-full border border-purple-500/30">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-sm text-cyan-300 font-medium">20 Comprehensive Modules</span>
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Master{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Generative AI
          </span>
          <br />
          for Developers
        </h1>
        
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          From fundamentals to advanced automation - learn how to integrate AI into your entire 
          software development lifecycle with hands-on training in the latest tools and techniques.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 font-semibold">
            <span>Start Learning</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <button className="border border-gray-600 text-gray-300 px-8 py-4 rounded-lg hover:border-gray-500 hover:text-white transition-colors">
            View Curriculum
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center space-y-3 p-6 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
            <div className="p-3 bg-muted rounded-lg">
              <Code2 className="h-6 w-6 text-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-white">Hands-On Coding</h3>
            <p className="text-gray-400 text-center text-sm">Build real projects with GitHub Copilot, Cursor IDE, and more</p>
          </div>
          
          <div className="flex flex-col items-center space-y-3 p-6 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
            <div className="p-3 bg-muted rounded-lg">
              <Brain className="h-6 w-6 text-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-white">Advanced Techniques</h3>
            <p className="text-gray-400 text-center text-sm">Master RAG, agents, prompt engineering, and model fine-tuning</p>
          </div>
          
          <div className="flex flex-col items-center space-y-3 p-6 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
            <div className="p-3 bg-muted rounded-lg">
              <Sparkles className="h-6 w-6 text-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-white">Complete SDLC</h3>
            <p className="text-gray-400 text-center text-sm">End-to-end AI integration in your development workflow</p>
          </div>
        </div>
      </div>
    </section>
  );
};
