import { Heart, Code2, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-dark-800">
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Code2 className="w-6 h-6 text-primary-400" />
            <span className="font-bold gradient-text">DevPortfolio</span>
          </div>

          <p className="text-dark-400 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 animate-pulse" /> by Vishal Singh
          </p>

          <div className="text-dark-400 text-sm">
            &copy; {new Date().getFullYear()} All rights reserved.
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-800 text-center">
          <p className="text-dark-500 text-sm">
            Designed & Built with modern technologies: React, TypeScript, Tailwind CSS
          </p>
        </div>

        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-1 transition-all duration-300 group"
        >
          <ArrowUp className="w-5 h-5 text-white group-hover:animate-bounce" />
        </button>
      </div>
    </footer>
  );
}
