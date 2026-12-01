import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

type RevealProps = {
  children: ReactNode
  delay?: number
}

function Reveal({ children, delay = 0 }: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={isInView ? 'animate-fade-up' : 'opacity-0'}
    >
      {children}
    </div>
  )
}

export default Reveal