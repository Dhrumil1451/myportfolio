import { useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto w-[92%] max-w-6xl py-28">
        <div className="rounded-2xl border border-border/60 bg-card/60 p-10 text-center">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Oops! Page not found
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-sm hover:bg-secondary/80"
          >
            Return to Home
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
