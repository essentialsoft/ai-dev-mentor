
import { Code, LogOut, User, Menu } from "lucide-react";
import { contentIcon } from "@/lib/content-icons";
import { siteContent } from "@/lib/site-content";
import { useAuth } from "@/contexts/AuthContext";
import { Link, NavLink, useNavigate } from "react-router-dom";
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
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex shrink-0 items-center space-x-2">
            <Code className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">{siteContent.brand}</span>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
            {siteContent.navigation.map(({ label, href, icon, highlight }) => {
              const Icon = contentIcon(icon);
              const NavigationLink = highlight ? NavLink : Link;
              return (
                <NavigationLink key={href} to={href} className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2 aria-[current=page]:text-primary">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  <span>{label}</span>
                </NavigationLink>
              );
            })}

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
          <div className="lg:hidden flex items-center space-x-2">
            {user && !isMobile && (
              <span className="text-sm text-muted-foreground">{user.name}</span>
            )}
            
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open navigation">
                  <Menu className="h-6 w-6" />
                </Button>
              </DrawerTrigger>
              <DrawerContent className="max-h-[90dvh]" aria-describedby={undefined}>
                <DrawerHeader>
                  <DrawerTitle>Navigation</DrawerTitle>
                </DrawerHeader>
                <div className="space-y-2 overflow-y-auto px-4 pb-4">
                  {siteContent.navigation.map(({ label, href, icon, highlight }) => {
                    const Icon = contentIcon(icon);
                    const NavigationLink = highlight ? NavLink : Link;
                    return (
                      <DrawerClose key={href} asChild>
                        <NavigationLink to={href} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors aria-[current=page]:bg-primary/5 aria-[current=page]:text-primary">
                          <Icon aria-hidden="true" className="h-5 w-5 text-primary" />
                          <span className="text-lg">{label}</span>
                        </NavigationLink>
                      </DrawerClose>
                    );
                  })}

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
