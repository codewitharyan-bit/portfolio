import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4 gradient-text">Dev Portfolio</h3>
            <p className="text-slate-400 text-sm">
              Showcasing my journey as a developer with modern web technologies.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Projects</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Skills</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Me</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow</h3>
            <div className="flex gap-4">
              <a href="https://github.com/codewitharyan-bit" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 hover:scale-110 transition-all duration-300">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/aryan-wdev" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 hover:scale-110 transition-all duration-300">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 hover:scale-110 transition-all duration-300">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm">
            © {currentYear} Dev Portfolio. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="mt-4 md:mt-0 p-3 bg-slate-800 hover:bg-blue-600 rounded-full transition-all duration-300 transform hover:scale-110"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  )
}
