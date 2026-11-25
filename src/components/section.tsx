import type { ReactNode } from "react"
import { FadeIn } from "@/components/fade-in"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

type SectionProps = {
  id: string
  title: string
  children: ReactNode
  className?: string
}

function Section({ id, title, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("scroll-mt-20 py-16 sm:py-24", className)}
    >
      <FadeIn className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id={`${id}-heading`}
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {title}
        </h2>
        <Separator className="my-6" />
        {children}
      </FadeIn>
    </section>
  )
}

export { Section }
