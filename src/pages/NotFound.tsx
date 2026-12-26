import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const previousRobots = robots?.content;
    const tag = robots ?? document.createElement('meta');
    tag.name = 'robots';
    tag.content = 'noindex, nofollow';
    if (!robots) document.head.appendChild(tag);
    document.title = 'Page not found | Melmaa Tech';
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    canonical?.remove();
    return () => {
      document.title = previousTitle;
      if (robots) robots.content = previousRobots ?? 'index, follow';
      else tag.remove();
      if (canonical) document.head.appendChild(canonical);
    };
  }, [location.pathname]);

  return (
    <main id="main-content" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4">
      <div className="text-center max-w-md mx-auto">
        <div className="mb-8">
          <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button
            onClick={() => window.history.back()}
            variant="outline"
            className="touch-target focus-ring"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
          
          <Button
            asChild
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 touch-target focus-ring"
          >
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Return Home
            </Link>
          </Button>
        </div>

        <nav aria-label="Helpful links" className="flex flex-wrap justify-center gap-4 text-sm text-indigo-700">
          <Link to="/trainings" className="hover:underline">Trainings</Link>
          <Link to="/platforms" className="hover:underline">Our Platforms</Link>
          <Link to="/careers" className="hover:underline">Careers</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
        </nav>
      </div>
    </main>
  );
};

export default NotFound;
