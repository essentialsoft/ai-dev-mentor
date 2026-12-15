import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { siteContent } from "@/lib/site-content";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">{siteContent.notFound.title}</h1>
        <p className="text-xl text-gray-600 mb-4">{siteContent.notFound.description}</p>
        <a href="/" className="text-blue-500 hover:text-blue-700 underline">
          {siteContent.notFound.returnLabel}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
