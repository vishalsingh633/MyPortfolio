import { useInView, useCountUp } from '../hooks/useAnimations';
import { Briefcase, } from 'lucide-react';

const stats = [
  { icon: Briefcase, value: 10, suffix: '+', label: 'Projects Completed' },

 
];

const codeExample = `const developer = {
  name: "Vishal Singh",
  location: "Rajasthan",
  currentFocus: "Building exceptional web experiences",
  skills: ["React", "TypeScript", "Node.js"],
  passion: "Creating impactful solutions",

  sayHello: () => {
    console.log("Thanks for visiting!");
    return "Let's build something amazing together!";
  }
};

developer.sayHello();`;

export default function About() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section id="about" className="section py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="section-title">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="section-subtitle">
            Passionate about creating exceptional digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div
            className={`order-2 lg:order-1 transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              I'm Vishal, a{' '}
              <span className="text-primary-400">Full Stack Developer</span>{' '}
              
            </h3>

            <div className="space-y-4 text-dark-300 text-lg leading-relaxed mb-8">
              <p>
               I'm specialize in building
                scalable, performant applications using modern technologies like React, TypeScript,
                and Node.js.
              </p>
              <p>
                I believe in writing clean, maintainable code and creating intuitive user experiences.
                When I'm not coding, you'll find me contributing to open source, exploring new technologies,
                or enjoying a good cup of coffee.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const { count, ref } = useCountUp(stat.value);
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    ref={ref}
                    className={`p-4 glass rounded-xl group hover:bg-primary-500/10 transition-all duration-300 ${
                      isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="w-5 h-5 text-primary-400" />
                      <span className="text-2xl md:text-3xl font-bold text-white">
                        {count}
                        {stat.suffix}
                      </span>
                    </div>
                    <span className="text-sm text-dark-400">{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`order-1 lg:order-2 transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 blur-3xl transform rotate-3" />

              <div className="relative gradient-border rounded-2xl overflow-hidden">
                <div className="bg-dark-900 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-4 text-dark-400 text-sm font-mono">developer.js</span>
                  </div>

                  <div className="code-block">
                    {codeExample.split('\n').map((line, index) => (
                      <div key={index} className="code-line hover:bg-white/5 transition-colors duration-200 px-2 py-1 rounded">
                        <span className="line-number">{index + 1}</span>
                        <span className="flex-1">
                          {line.split(' ').map((word, wIndex) => {
                            if (['const', 'return'].includes(word)) {
                              return <span key={wIndex} className="code-keyword" dangerouslySetInnerHTML={{ __html: word + ' ' }} />;
                            }
                            if (word.startsWith('"') || word.includes('"')) {
                              return <span key={wIndex} className="code-string" dangerouslySetInnerHTML={{ __html: word + ' ' }} />;
                            }
                            if (['sayHello:', 'name:', 'location:', 'currentFocus:', 'skills:', 'passion:'].some(k => word.includes(k))) {
                              return <span key={wIndex} className="code-variable" dangerouslySetInnerHTML={{ __html: word + ' ' }} />;
                            }
                            if (word.includes('console.') || word.includes('.log')) {
                              return <span key={wIndex} className="code-function" dangerouslySetInnerHTML={{ __html: word + ' ' }} />;
                            }
                            if (word.startsWith('//')) {
                              return <span key={wIndex} className="code-comment" dangerouslySetInnerHTML={{ __html: word + ' ' }} />;
                            }
                            return <span key={wIndex} dangerouslySetInnerHTML={{ __html: word + ' ' }} />;
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl blur-xl opacity-50 animate-pulse-glow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
