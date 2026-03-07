import { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, Send, Github } from 'lucide-react'
import emailjs from '@emailjs/browser'
import Section from '../components/Section'
import Card from '../components/Card'

export default function Contact() {
  useEffect(() => {
    // Initialize EmailJS with environment variable
    if (import.meta.env.VITE_EMAILJS_PUBLIC_KEY) {
      emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
    }
  }, [])

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      // Send email via EmailJS
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'aryanrana816813@gmail.com'
        }
      )
      
      setIsSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => {
        setIsSubmitted(false)
      }, 3000)
    } catch (err) {
      setError('Failed to send message. Please try again or contact me directly.')
      console.error('Email send error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-20">
      <Section title="Get In Touch" id="contact">
        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-12">
          Have a project in mind? Want to discuss an opportunity? I'd love to hear from you. Reach out today!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6 animate-slide-in-left">
            <Card className="hover-glow">
              <div className="flex items-start gap-4">
                <Mail className="text-blue-400 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a href="mailto:aryanrana816813@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors">
                    aryanrana816813@gmail.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="hover-glow">
              <div className="flex items-start gap-4">
                <Phone className="text-blue-400 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <a href="tel:+918950134983" className="text-slate-400 hover:text-blue-400 transition-colors">
                    +91 89501 34983
                  </a>
                </div>
              </div>
            </Card>

            <Card className="hover-glow">
              <div className="flex items-start gap-4">
                <MapPin className="text-blue-400 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold mb-1">Location</h3>
                  <p className="text-slate-400">
                    India
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-in-right">
            <Card className="hover-glow">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="Project inquiry"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                {error && (
                  <div className="p-3 bg-red-500/20 border border-red-500/50 rounded text-red-200 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading || isSubmitted}
                  className="w-full btn-primary flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitted ? (
                    <span>Message Sent! ✓</span>
                  ) : isLoading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </Card>
          </div>
        </div>
      </Section>

      {/* Social Links */}
      <section className="section-container">
        <div className="bg-gradient-to-r from-blue-600/10 to-blue-500/10 border border-blue-500/20 rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Connect on Social Media</h2>
          <p className="text-slate-400 mb-8">
            Follow me on social media for updates and insights about web development.
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a href="https://github.com/codewitharyan-bit" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors transform hover:scale-105 flex items-center justify-center gap-2">
              <Github size={18} />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/aryan-wdev" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors transform hover:scale-105">
              LinkedIn
            </a>
            <a href="mailto:aryanrana816813@gmail.com" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors transform hover:scale-105">
              Send Email
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
