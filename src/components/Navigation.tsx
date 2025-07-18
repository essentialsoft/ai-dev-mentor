import { Code, BookOpen, Users, LogOut, User, GraduationCap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Navigation = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/ESI-logo-mobile.svg" alt="ESI Logo" className="h-8 w-auto" />
            <span className="text-2xl font-bold text-foreground">Training Lab</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="/#courses" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Courses</span>
            </a>
            {/* <Link to="/learning-path" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Learning Path</span>
            </Link> */}
            <Link to="/training-resources" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <GraduationCap className="h-4 w-4" />
              <span>Training Resources</span>
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>About</span>
            </Link>
            
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login">
                <Button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
