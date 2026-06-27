import { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { useScrollProgress, useActiveSection } from '../hooks/useAnimations';

const navItems = ['home', 'about', 'skills', 'projects', 'contact'];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const progress = useScrollProgress();
  const activeSection = useActiveSection(navItems);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-1 bg-dark-900 z-50">
        <div
          className="h-full bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 transition-all duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <nav
        className={`fixed top-1 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-500 ${
              isScrolled ? 'glass-dark shadow-2xl' : 'bg-transparent'
            }`}
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <Code2 className="w-8 h-8 text-primary-400 group-hover:text-accent-400 transition-colors duration-300" />
                <div className="absolute inset-0 bg-primary-500/50 blur-xl group-hover:bg-accent-500/50 transition-colors duration-300" />
              </div>
              <span className="text-xl font-bold gradient-text">DevPortfolio</span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item);
                  }}
                  className={`nav-link capitalize ${
                    activeSection === item ? 'text-white active' : ''
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center"
            >
              <div className="absolute inset-0 glass rounded-lg" />
              {isOpen ? (
                <X className="w-5 h-5 text-white relative z-10" />
              ) : (
                <Menu className="w-5 h-5 text-white relative z-10" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-30 md:hidden transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-dark-950/95 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`absolute top-24 left-6 right-6 glass rounded-2xl p-6 transition-all duration-500 ${
            isOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item, index) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item);
                }}
                className={`text-lg font-medium py-3 px-4 rounded-xl transition-all duration-300 hover:bg-white/5 capitalize ${
                  activeSection === item ? 'text-primary-400 bg-primary-500/10' : 'text-dark-300'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
