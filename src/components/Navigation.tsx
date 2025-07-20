
import { Code, BookOpen, Users, LogOut, User, GraduationCap, Menu } from "lucide-react";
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
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";

export const Navigation = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Code className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">GenAI Training</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#courses" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Courses</span>
            </a>
            <Link to="/learning-path" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Learning Path</span>
            </Link>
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

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center space-x-2">
            {user && !isMobile && (
              <span className="text-sm text-muted-foreground">{user.name}</span>
            )}
            
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Navigation</DrawerTitle>
                </DrawerHeader>
                <div className="p-4 space-y-4">
                  <DrawerClose asChild>
                    <a href="#courses" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <span className="text-lg">Courses</span>
                    </a>
                  </DrawerClose>
                  
                  <DrawerClose asChild>
                    <Link to="/learning-path" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors">
                      <Users className="h-5 w-5 text-primary" />
                      <span className="text-lg">Learning Path</span>
                    </Link>
                  </DrawerClose>
                  
                  <DrawerClose asChild>
                    <Link to="/training-resources" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      <span className="text-lg">Training Resources</span>
                    </Link>
                  </DrawerClose>
                  
                  <DrawerClose asChild>
                    <Link to="/about" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors">
                      <Users className="h-5 w-5 text-primary" />
                      <span className="text-lg">About</span>
                    </Link>
                  </DrawerClose>

                  <div className="border-t pt-4">
                    {user ? (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3 p-3">
                          <User className="h-5 w-5 text-primary" />
                          <span className="text-lg font-medium">{user.name}</span>
                        </div>
                        <DrawerClose asChild>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
                          >
                            <LogOut className="h-5 w-5 text-primary" />
                            <span className="text-lg">Sign Out</span>
                          </button>
                        </DrawerClose>
                      </div>
                    ) : (
                      <DrawerClose asChild>
                        <Link to="/login" className="w-full">
                          <Button className="w-full text-lg py-6">
                            Sign In
                          </Button>
                        </Link>
                      </DrawerClose>
                    )}
                  </div>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </div>
    </nav>
  );
};
