import { Mail, MapPin } from "lucide-react"
import { useSyncExternalStore } from "react"
import { GithubIcon } from "@/components/icons/github"
import { Button } from "@/components/ui/button"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { portfolio } from "@/data/portfolio"

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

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
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-24 sm:pb-12">
        <p className="text-sm font-medium text-primary">{portfolio.nickname}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {portfolio.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          {portfolio.title}
        </p>
        {portfolio.location ? (
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {portfolio.location}
          </p>
        ) : null}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/90">
          {portfolio.summary}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild size="lg">
            <a href="#projects">View Projects</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">Contact Me</a>
          </Button>
          <div className="flex gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button asChild variant="outline" size="icon" aria-label="GitHub profile">
                  <a href={contact.github} target="_blank" rel="noopener noreferrer">
                    <GithubIcon />
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>GitHub</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button asChild variant="outline" size="icon" aria-label="Send email">
                  <a href={`mailto:${contact.email}`}>
                    <Mail aria-hidden="true" />
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>{contact.email}</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Hero }
