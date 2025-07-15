
import { Code, BookOpen, Users } from "lucide-react";

export const Navigation = () => {
  return (
    <nav className="bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">GenAI Training</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#courses" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Courses</span>
            </a>
            <a href="/learning-path" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Learning Path</span>
            </a>
            <a href="#about" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>About</span>
            </a>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
