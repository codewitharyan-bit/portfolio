import { Github } from 'lucide-react'
import Section from '../components/Section'
import Card from '../components/Card'

interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  image: string
  github?: string
} 

const projects: Project[] = [
  {
    id: 1,
    title: 'Multi-Language Code Editor',
    description: 'A responsive code editor interface supporting multiple languages with real-time code execution, output rendering, and comprehensive error handling.',
    tags: ['React.js', 'REST APIs', 'State Management', 'Modular Components'],
    image: 'Code Editor',
    github: 'https://github.com/codewitharyan-bit'
  },
  {
    id: 2,
    title: 'Creator Support Platform',
    description: 'A full-stack creator platform with user authentication, content management, transaction workflows, and integrated secure payment functionality.',
    tags: ['Nest.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    image: 'Creator Platform',
    github: 'https://github.com/codewitharyan-bit'
  },
  {
    id: 3,
    title: 'REST API Design & Development',
    description: 'RESTful APIs for authentication, content management, and transaction workflows with data validation and error handling best practices.',
    tags: ['Express.js', 'Node.js', 'Database Design', 'API Architecture'],
    image: 'REST APIs',
    github: 'https://github.com/codewitharyan-bit'
  }
]

export default function Projects() {
  const getImageSrc = (image: string) => {
    switch (image) {
      case 'Code Editor':
        return '/code_editor_img.png'
      case 'Creator Platform':
        return '/platform.png'
      case 'REST APIs':
        return '/restApi.png'
      default:
        return '/vite.svg'
    }
  }

  return (
    <div className="space-y-20">
      <Section title="My Projects" id="projects">
        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-12">
          Here are some of my recent projects showcasing my skills and experience in web development.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={project.id} className="flex flex-col animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
              {/* Project Image */}
              <div className="rounded mb-4 border border-slate-700 overflow-hidden">
                <img 
                  src={getImageSrc(project.image)} 
                  alt={project.title} 
                  className="w-full h-40 object-cover"
                />
              </div>

              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-4 flex-grow">{project.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-blue-300 border border-slate-600">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded transition-colors text-sm">
                    <Github size={16} />
                    Code
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Call to Action */}
      <section className="section-container">
        <div className="bg-gradient-to-r from-blue-600/10 to-blue-500/10 border border-blue-500/20 rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">More projects available</h2>
          <p className="text-slate-400 mb-6">
            Check out my GitHub profile for more projects and open source contributions.
          </p>
          <a href="https://github.com/codewitharyan-bit" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
            <Github size={20} />
            View GitHub Profile
          </a>
        </div>
      </section>
    </div>
  )
}
