import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <Helmet>
        <title>Page Not Found (404) — YouTube Title Generator</title>
        <meta name="description" content="The page you're looking for doesn't exist. Head back to the YouTube Title Generator homepage to create viral titles, keywords, and descriptions." />
        <meta name="robots" content="noindex,follow" />
        <link rel="canonical" href="https://yttitlegen.lovable.app/404" />
        <meta property="og:title" content="Page Not Found (404) — YouTube Title Generator" />
        <meta property="og:description" content="This page isn't available. Return to the YouTube Title Generator to keep creating SEO-friendly titles and descriptions." />
        <meta property="og:url" content="https://yttitlegen.lovable.app/404" />
        <meta name="twitter:title" content="Page Not Found (404) — YouTube Title Generator" />
        <meta name="twitter:description" content="This page isn't available. Return to the YouTube Title Generator to keep creating SEO-friendly titles and descriptions." />
      </Helmet>
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
