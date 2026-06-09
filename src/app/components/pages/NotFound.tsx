import { Link } from "react-router";
import { Home, ArrowLeft, Search } from "lucide-react";
import { Button } from "../ui/button";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="max-w-md w-full text-center space-y-6">
        {/* 404 Illustration */}
        <div className="relative">
          <div className="text-9xl font-bold text-muted-foreground/20">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full opacity-10 blur-3xl" />
          </div>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold">Page Not Found</h1>
          <p className="text-muted-foreground">
            Oops! The page you're looking for doesn't exist. It might have been
            moved or deleted.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild>
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <Button variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>

        {/* Suggestions */}
        <div className="pt-8 border-t border-border">
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <div className="space-y-2">
            <Link
              to="/roadmap"
              className="block text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Learning Roadmap →
            </Link>
            <Link
              to="/projects"
              className="block text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              My Projects →
            </Link>
            <Link
              to="/community"
              className="block text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Community Hub →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
