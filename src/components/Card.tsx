interface CardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export default function Card({ children, className = '', style }: CardProps) {
  return (
    <div className={`bg-slate-800 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-blue-500 shadow-lg transition-all duration-300 ${className}`} style={style}>
      {children}
    </div>
  )
}
