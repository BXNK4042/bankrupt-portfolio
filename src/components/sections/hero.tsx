import { useSyncExternalStore } from "react"
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import { portfolio } from "@/data/portfolio"
import portrait from "@/assets/parinthon.jpg"

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function Prompt({
  children,
  reduceMotion,
}: {
  children: string
  reduceMotion: boolean
}) {
  if (reduceMotion) {
    return <AnimatedSpan className="text-muted-foreground">{children}</AnimatedSpan>
  }

  return (
    <TypingAnimation className="text-muted-foreground" duration={40}>
      {children}
    </TypingAnimation>
  )
}

const lineClass = "whitespace-pre-wrap text-foreground"
const linkClass =
  "w-fit text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function Hero() {
  const { contact } = portfolio
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  )

  return (
    <section id="top" className="relative overflow-hidden">
      {reduceMotion ? null : (
        <FlickeringGrid
          aria-hidden="true"
          className="absolute inset-0 z-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]"
          squareSize={4}
          gridGap={6}
          color="#2563EB"
          maxOpacity={0.4}
          flickerChance={0.12}
        />
      )}
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 pt-16 pb-28 sm:px-6 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <h1 className="sr-only">{portfolio.name}</h1>
        <Terminal
          sequence={!reduceMotion}
          className="h-auto max-h-none w-full max-w-3xl justify-self-center bg-background/85 font-mono shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-md lg:max-w-none lg:justify-self-stretch"
        >
          <Prompt reduceMotion={reduceMotion}>$ whoami</Prompt>
          <AnimatedSpan className={`${lineClass} text-base font-semibold sm:text-lg`}>
            {portfolio.name}
          </AnimatedSpan>
          <AnimatedSpan className={lineClass}>{portfolio.title}</AnimatedSpan>
          {portfolio.location ? (
            <AnimatedSpan className="whitespace-pre-wrap text-muted-foreground">
              {portfolio.location}
            </AnimatedSpan>
          ) : null}
          <Prompt reduceMotion={reduceMotion}>$ cat summary.txt</Prompt>
          <AnimatedSpan className={lineClass}>{portfolio.summary}</AnimatedSpan>
          <Prompt reduceMotion={reduceMotion}>$ contact</Prompt>
          <AnimatedSpan className="whitespace-pre-wrap">
            <span className="flex flex-col gap-1">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                GitHub
              </a>
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {contact.email}
              </a>
            </span>
          </AnimatedSpan>
        </Terminal>
        <img
          src={portrait}
          alt={`${portfolio.name} portrait`}
          width={767}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="mx-auto w-full max-w-sm rounded-2xl border border-border object-cover shadow-[0_8px_30px_rgba(15,23,42,0.08)] lg:mx-0 lg:max-w-none"
        />
      </div>
    </section>
  )
}

export { Hero }
