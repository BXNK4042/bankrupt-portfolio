import { animate } from "framer-motion/dom/mini"
import { useEffect, useRef, type ReactNode } from "react"

type FadeInProps = {
  children: ReactNode
  className?: string
}

function FadeIn({ children, className }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        void animate(
          node,
          { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] },
          { duration: 0.45, ease: "easeOut" },
        )
      },
      { rootMargin: "0px 0px -48px 0px" },
    )

    node.style.opacity = "0"
    node.style.transform = "translateY(12px)"
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export { FadeIn }
