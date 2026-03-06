import { Award, Target, Users } from 'lucide-react'
import Section from '../components/Section'
import Card from '../components/Card'

export default function About() {
  return (
    <div className="space-y-20">
      {/* About Hero */}
      <Section title="About Me">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-up">
            <div className="rounded-lg overflow-hidden border border-slate-700 shadow-xl">
              <img 
                src="/profile.jpg" 
                alt="Aryan" 
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
          <div className="animate-slide-in-up">
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              I'm an Associate Software Developer currently pursuing my B.Tech in Information Technology at Seth Jai Parkash Mukand Lal Institute of Engineering and Technology, with an expected graduation in May 2026. I have hands-on experience building full-stack web applications using modern technologies like React, Node.js, and MongoDB.
            </p>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              I'm passionate about developing scalable solutions and have worked on diverse projects ranging from multi-language code editors to full-stack creator support platforms. My foundation in data structures, OOP, and problem-solving allows me to quickly adapt to production codebases and collaborate effectively with teams.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Beyond coding, I'm interested in AI Agents, prompt engineering, and exploring emerging tech trends. I participated in SIH 2024 as a semi-finalist and actively contribute to event organization and team-based projects. I'm always eager to learn and contribute to meaningful projects.
            </p>
          </div>
        </div>
      </Section>

      {/* Stats Section */}
      <Section title="My Journey">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Projects Built', value: '5+' },
            { label: 'Tech Stack', value: '10+' },
            { label: 'SIH 2024', value: 'Semi-Finalist' }
          ].map((stat, index) => (
            <Card key={index} className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-slate-400">{stat.label}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Values Section */}
      <Section title="My Values">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Target,
              title: 'Clean Code',
              description: 'I focus on writing maintainable, well-documented code following industry best practices and design patterns.'
            },
            {
              icon: Award,
              title: 'Problem Solving',
              description: 'Strong foundation in DSA and OOP principles enable me to tackle complex challenges efficiently.'
            },
            {
              icon: Users,
              title: 'Teamwork',
              description: 'Experienced in collaborating with teams on full-stack projects and aligning frontend-backend workflows.'
            }
          ].map((value, index) => (
            <Card key={index}>
              <value.icon size={40} className="text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-slate-400">{value.description}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  )
}
