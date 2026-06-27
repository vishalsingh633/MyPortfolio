import { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { useTypingEffect, useMousePosition } from '../hooks/useAnimations';

const roles = [
  'Full Stack Developer',
  'UI/UX Enthusiast',
  'Open Source Contributor',
  'Problem Solver',
  
];

const socialLinks = [
  { icon: Github, href: 'https://github.com/vishalsingh633', label: 'GitHub' },
  { icon: Linkedin, href: 'www.linkedin.com/in/vishal-singh-366219325', label: 'LinkedIn' },
 
  { icon: Mail, href: '#contact', label: 'Email' },
];

function Particle({ delay, left }: { delay: number; left: number }) {
  return (
    <div
      className="particle"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${10 + Math.random() * 10}s`,
      }}
    />
  );
}

export default function Hero() {
  const displayText = useTypingEffect(roles, 80, 40, 2000);
  const mousePosition = useMousePosition();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: Math.random() * 10,
    left: Math.random() * 100,
  }));

  return (
    <section id="home" className="section flex items-center justify-center pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="morph-shape w-[600px] h-[600px] -top-48 -left-48"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div
          className="morph-shape w-[500px] h-[500px] -bottom-32 -right-32 animation-delay-2000"
          style={{
            transform: `translate(${-mousePosition.x * 0.01}px, ${-mousePosition.y * 0.01}px)`,
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary-500/5 via-transparent to-transparent" />

        {particles.map((p) => (
          <Particle key={p.id} delay={p.delay} left={p.left} />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div
          className={`transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-sm text-dark-300">Available for opportunities</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="block mb-2">Hi, I'm</span>
            <span className="gradient-text inline-block hover:scale-105 transition-transform duration-300 cursor-default">
              Vishal Singh
            </span>
          </h1>

          <div className="h-12 md:h-16 flex items-center justify-center mb-6">
            <span className="text-xl md:text-2xl lg:text-3xl text-dark-300">
              I'm a{' '}
              <span className="text-primary-400 font-semibold typing-container">
                {displayText}
                <span className="typing-text ml-1" />
              </span>
            </span>
          </div>

          <p className="text-lg md:text-xl text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            I craft beautiful, performant web experiences with modern technologies.
            Passionate about clean code, innovative solutions, and pushing the boundaries of what's possible on the web.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="glow-button group"
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
              </span>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 rounded-full font-semibold border-2 border-dark-600 hover:border-primary-500 hover:text-primary-400 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/20"
            >
              Get in Touch
            </a>
          </div>

          <div className="flex items-center justify-center gap-6">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="group relative w-12 h-12 flex items-center justify-center"
                aria-label={label}
              >
                <div className="absolute inset-0 glass rounded-xl group-hover:bg-primary-500/20 transition-colors duration-300" />
                <Icon className="w-5 h-5 text-dark-400 group-hover:text-primary-400 transition-colors duration-300 relative z-10" />
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary-500/20 blur-xl" />
              </a>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-dark-500 flex items-start justify-center p-1">
            <div className="w-1.5 h-2.5 bg-primary-400 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
