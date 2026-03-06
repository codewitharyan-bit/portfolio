interface SectionProps {
  title: string
  children: React.ReactNode
  id?: string
}

export default function Section({ title, children, id }: SectionProps) {
  return (
    <section id={id} className="section-container">
      <h2 className="section-title animate-fade-in">{title}</h2>
      {children}
    </section>
  )
}
