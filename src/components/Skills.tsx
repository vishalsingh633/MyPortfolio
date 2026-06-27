import { useInView, useMousePosition } from '../hooks/useAnimations';
import { useEffect, useState } from 'react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  GitBranch,
  Terminal,
  Palette,
  Languages,
  CodeIcon,
  Code,
} from 'lucide-react';

const skills = [
  {
    category: 'Frontend',
    icon: Layout,
    color: 'from-blue-500 to-cyan-500',
    items: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Vue.js'],
  },
  {
    category: 'Backend',
    icon: Server,
    color: 'from-emerald-500 to-teal-500',
    items: ['Node.js', 'Express', 'Python','REST APIs', 'FastAPI'],
  },
  {
    category: 'Database',
    icon: Database,
    color: 'from-orange-500 to-amber-500',
    items: ['PostgreSQL', 'MongoDB', 'MySQL'],
  },
    {
    category: 'Programming Language',
    icon:Code,
    color: 'from-orange-500 to-amber-500',
    items: ['C/C++', 'JAVA', 'Python'],
  },
   
];

const technologies = [
  { icon: Code2, name: 'JavaScript', level: 85 },
  { icon: Layout, name: 'React', level: 90 },
  { icon: Server, name: 'Node.js', level: 90 },
  { icon: Database, name: 'MySQL', level: 85 },
  { icon: GitBranch, name: 'Git', level: 92 },
  { icon: Terminal, name: 'Linux', level: 80 },
  { icon: Palette, name: 'UI/UX', level: 88 },
  { icon: Cloud, name: 'AWS', level: 25 },
];

export default function Skills() {
  const { ref, isInView } = useInView(0.2);
  const mousePosition = useMousePosition();
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section id="skills" className="section py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="section-title">
            <span className="gradient-text">Skills & Tech</span>
          </h2>
          <p className="section-subtitle">
            Technologies I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.category}
                className={`group relative transition-all duration-500 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div
                  className={`relative h-full p-6 rounded-2xl overflow-hidden transition-all duration-500 ${
                    activeCard === index ? 'scale-105 shadow-2xl' : 'glass hover:shadow-xl'
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-500 ${
                        activeCard === index
                          ? 'bg-gradient-to-br ' + skill.color + ' text-white'
                          : 'bg-dark-800 text-dark-400'
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-4">{skill.category}</h3>

                    <div className="space-y-2">
                      {skill.items.map((item, i) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm text-dark-300"
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                              activeCard === index ? 'bg-primary-400' : 'bg-dark-600'
                            }`}
                          />
                          <span
                            className={`transition-all duration-300 ${
                              activeCard === index ? 'text-white translate-x-1' : ''
                            }`}
                            style={{ transitionDelay: `${i * 30}ms` }}
                          >
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${skill.color} transform origin-left transition-transform duration-500 ${
                      activeCard === index ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={`relative transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 blur-3xl" />

          <div className="relative glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-8 text-center">
              Proficiency <span className="gradient-text">Levels</span>
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {technologies.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div key={tech.name} className="group">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-dark-800 group-hover:bg-primary-500/20 flex items-center justify-center transition-colors duration-300">
                        <Icon className="w-5 h-5 text-primary-400" />
                      </div>
                      <span className="font-medium text-white flex-1">{tech.name}</span>
                      <span className="text-primary-400 font-bold">{tech.level}%</span>
                    </div>

                    <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-1000 ease-out ${
                          isInView ? 'w-full' : 'w-0'
                        }`}
                        style={{
                          maxWidth: `${tech.level}%`,
                          transitionDelay: `${500 + index * 100}ms`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className={`mt-16 flex flex-wrap justify-center gap-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          {['JavaScript', 'React', 'TypeScript', 'Node.js', 'Tailwind', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'GraphQL'].map(
            (tech, index) => (
              <span
                key={tech}
                className="tech-badge glass hover:bg-primary-500/10 hover:text-primary-400"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
