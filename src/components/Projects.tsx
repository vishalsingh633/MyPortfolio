import { useState, useRef } from 'react';
import { useInView } from '../hooks/useAnimations';
import { ExternalLink, Github, Folder,} from 'lucide-react';

const projects = [


  {
    id: 1,
    title: 'Connectly',
    description: 'Modern React Web Application , For Real Time Communication.',
    tags: ['React', 'Python', 'Tailwind'],
    image: 'https://media.istockphoto.com/id/1219700578/photo/womens-hand-typing-on-mobile-smartphone-live-chat-chatting-on-application-communication.jpg?s=612x612&w=0&k=20&c=kicLEFvRF3_wn_lSpbiKrxrUV6pJIwBRQOgrZChigQg=',
    github: '#',
    live: 'https://gorgeous-salmiakki-81dc78.netlify.app/',
    category: 'Full Stack',
  },


  {
    id: 2,
    title: 'DesignKit UI',
    description: 'Modern React component library with 10+ customizable components, dark mode support, and excellent accessibility.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    live: 'https://gorgeous-salmiakki-81dc78.netlify.app/',
    category: 'Open Source',
  },
  {
    id: 3,
    title: 'AI ResumeBuilder',
    description: 'Intelligent code review assistant powered by machine learning that suggests improvements and catches bugs early.',
    tags: ['React', 'CSS', 'Typescript', 'Javascript'],
    image: 'https://images.pexels.com/photos/590044/pexels-photo-590044.jpeg',
    github: '#',
    live: 'https://ai-resumebuilder-io.netlify.app/',
    category: 'React/AI',
  },
];

const categories = ['All', 'Full Stack','Web App', 'Open Source', 'React/AI'];

function ProjectCard({ project, index, isInView }: { project: typeof projects[0]; index: number; isInView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = -(x - centerX) / 20;

    setTransform({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      className={`group transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div
        ref={cardRef}
        className="project-card glass h-full"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: isHovered
            ? `perspective(1000px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg) translateZ(10px)`
            : 'perspective(1000px) rotateX(0) rotateY(0)',
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
        }}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="project-image w-full h-full object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />

          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 text-xs font-medium text-primary-400 bg-primary-500/20 rounded-full">
              {project.category}
            </span>
          </div>

          <div
            className={`project-overlay absolute inset-0 flex items-center justify-center gap-4 opacity-0 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : ''
            }`}
          >
            <a
              href={project.github}
              className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-primary-500/20 transition-colors duration-300"
            >
              <Github className="w-5 h-5 text-white" />
            </a>
            <a
              href={project.live}
              className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-accent-500/20 transition-colors duration-300"
            >
              <ExternalLink className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors duration-300">
              {project.title}
            </h3>
            <Folder className="w-5 h-5 text-dark-400 group-hover:text-primary-400 transition-colors duration-300" />
          </div>

          <p className="text-dark-400 text-sm mb-4 line-clamp-2">{project.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs text-dark-300 bg-dark-800/80 rounded-md hover:bg-primary-500/20 hover:text-primary-400 transition-colors duration-300 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>

        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, isInView } = useInView(0.1);
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleProjects, setVisibleProjects] = useState(3);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="section-title">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="section-subtitle">
            A collection of my recent work and open-source contributions
          </p>
        </div>

        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setVisibleProjects(3);
              }}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/25'
                  : 'glass text-dark-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.slice(0, visibleProjects).map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {filteredProjects.length > visibleProjects && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleProjects(filteredProjects.length)}
              className="px-8 py-4 glass rounded-full font-medium text-dark-300 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              View More Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
