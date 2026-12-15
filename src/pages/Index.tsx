
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "@/components/Hero";
import { CourseModules } from "@/components/CourseModules";
import { Navigation } from "@/components/Navigation";

const Index = () => {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash === "#courses") {
      document.getElementById("courses")?.scrollIntoView();
    }
  }, [hash, key]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <CourseModules />
    </div>
  );
};

export default Index;
