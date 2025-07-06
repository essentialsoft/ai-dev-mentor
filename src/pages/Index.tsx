
import { Hero } from "@/components/Hero";
import { CourseModules } from "@/components/CourseModules";
import { Navigation } from "@/components/Navigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <Hero />
      <CourseModules />
    </div>
  );
};

export default Index;
