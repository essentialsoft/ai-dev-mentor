
import { Hero } from "@/components/Hero";
import { CourseModules } from "@/components/CourseModules";
import { Navigation } from "@/components/Navigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <CourseModules />
    </div>
  );
};

export default Index;
