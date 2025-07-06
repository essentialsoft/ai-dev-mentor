
import { useParams, Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { ModuleContent } from "@/components/ModuleContent";
import { ArrowLeft } from "lucide-react";

const ModuleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const moduleId = parseInt(id || "1");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation />
      <div className="pt-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/"
            className="inline-flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Courses</span>
          </Link>
          <ModuleContent moduleId={moduleId} />
        </div>
      </div>
    </div>
  );
};

export default ModuleDetail;
