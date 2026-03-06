import Section from '../components/Section'
import Card from '../components/Card'

interface Skill {
  category: string
  skills: string[]
}

const skillsData: Skill[] = [
  {
    category: 'Frontend',
    skills: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'Nest.js', 'Java', 'REST APIs']
  },
  {
    category: 'Databases & Tools',
    skills: ['MongoDB', 'SQL', 'Git', 'Object-Oriented Programming', 'Data Structures']
  },
  {
    category: 'Soft Skills',
    skills: ['Problem Solving', 'Teamwork', 'Time Management', 'Debugging', 'Documentation']
  }
]

export default function Skills() {
  return (
    <div className="space-y-20">
      <Section title="My Skills" id="skills">
        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-12">
          Over the years, I've developed a diverse set of technical and professional skills.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((skillGroup, index) => (
            <Card key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3 className="text-xl font-bold mb-6 gradient-text">{skillGroup.category}</h3>
              <div className="space-y-3">
                {skillGroup.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between">
                    <span className="text-slate-300">{skill}</span>
                    <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
                        style={{ width: `${80 + Math.random() * 20}%`, animation: `fillBar 0.8s ease-out forwards`, animationDelay: `${skillIndex * 0.1}s` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <style>{`
          @keyframes fillBar {
            from {
              width: 0;
            }
          }
        `}</style>
      </Section>

      {/* Proficiency Levels */}
      <Section title="Proficiency Breakdown">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Expert', percentage: 30, color: 'from-green-500 to-blue-500' },
            { label: 'Proficient', percentage: 45, color: 'from-blue-500 to-blue-400' },
            { label: 'Intermediate', percentage: 20, color: 'from-yellow-500 to-blue-400' },
            { label: 'Learning', percentage: 5, color: 'from-slate-400 to-slate-500' }
          ].map((level, index) => (
            <Card key={index} className="text-center">
              <div className={`text-4xl font-bold gradient-text bg-gradient-to-r ${level.color} bg-clip-text text-transparent mb-2`}>
                {level.percentage}%
              </div>
              <div className="text-slate-400">{level.label}</div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  )
}
