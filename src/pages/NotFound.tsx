import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-[70vh] flex items-center px-5 sm:px-8 md:px-12 bg-background">
      <div className="max-w-xl">
        <p className="font-montserrat text-[11px] uppercase tracking-[0.22em] text-primary mb-5">
          404
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] mb-6">
          This page isn't on the roster.
        </h1>
        <p className="font-montserrat text-lg text-muted-foreground leading-relaxed mb-10">
          The link might be old, or the page moved. Head home and try again.
        </p>
        <Link
          to="/"
          className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
