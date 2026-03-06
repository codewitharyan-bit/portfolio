import { ArrowRight, Code, Zap, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '../components/Section'

export default function Home() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="section-container pt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Hi, I'm <span className="gradient-text">Aryan Rana</span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Associate Software Developer with hands-on experience building full-stack web applications. Specializing in JavaScript, React, Node.js, and MongoDB. Passionate about creating scalable solutions and collaborating with teams to deliver production-ready code.
            </p>
            <div className="flex gap-4">
              <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
                View My Work
                <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
                Get In Touch
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="animate-float">
            <div className="rounded-lg overflow-hidden border border-slate-700 shadow-xl">
              <img 
                src="/profile.jpg" 
                alt="Aryan" 
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Section title="What I Do">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Code,
              title: 'Frontend Development',
              description: 'Building responsive, modular web interfaces with React.js and modern CSS frameworks like Tailwind CSS.'
            },
            {
              icon: Zap,
              title: 'Backend & APIs',
              description: 'Designing and implementing scalable REST APIs with Node.js, Express.js, and Nest.js with MongoDB databases.'
            },
            {
              icon: Layers,
              title: 'Full Stack Solutions',
              description: 'Creating complete end-to-end applications integrating authentication, payments, and state management.'
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="card animate-fade-in group hover-glow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <feature.icon size={40} className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <section className="section-container">
        <div className="bg-gradient-to-r from-blue-600/10 to-blue-500/10 border border-blue-500/20 rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to explore?</h2>
          <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
            Check out my projects, skills, and feel free to reach out. I'm always excited to collaborate!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/projects" className="btn-primary">
              View Projects
            </Link>
            <Link to="/about" className="btn-secondary">
              Learn About Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
