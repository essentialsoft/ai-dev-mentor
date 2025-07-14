
import { Code, BookOpen, Users } from "lucide-react";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code className="h-8 w-8 text-cyan-400" />
            <span className="text-2xl font-bold text-white">GenAI Training</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#courses" className="text-gray-300 hover:text-cyan-400 transition-colors flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Courses</span>
            </a>
            <a href="/learning-path" className="text-gray-300 hover:text-cyan-400 transition-colors flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Learning Path</span>
            </a>
            <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-colors flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>About</span>
            </a>
            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
