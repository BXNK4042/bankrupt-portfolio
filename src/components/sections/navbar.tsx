import { Briefcase, FolderGit2, House, Mail, User, Wrench } from "lucide-react"
import { useSyncExternalStore } from "react"
import { Dock, DockIcon } from "@/components/ui/dock"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { portfolio } from "@/data/portfolio"
import codeMark from "@/assets/code-mark.png"

const links = [
  { href: "#top", label: portfolio.name, icon: House },
  { href: "#about", label: "About", icon: User },
  { href: "#experience", label: "Experience", icon: Briefcase },
  { href: "#projects", label: "Projects", icon: FolderGit2 },
  { href: "#skills", label: "Skills", icon: Wrench },
  { href: "#contact", label: "Contact", icon: Mail },
]

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function Navbar() {
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  )

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img
            src={codeMark}
            alt=""
            width={275}
            height={150}
            className="h-8 w-auto"
          />
          <span className="text-sm font-semibold tracking-tight">bankrupt-portfolio</span>
        </a>
      </div>
    </header>
    <div className="fixed inset-x-0 bottom-4 z-50 px-3">
      <nav aria-label="Primary" className="flex justify-center">
        <Dock
          disableMagnification={reduceMotion}
          iconSize={48}
          iconMagnification={64}
          className="mt-0 h-16 border-border bg-background/85 shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
        >
          {links.map((link) => {
            const Icon = link.icon
            return (
              <DockIcon key={link.href}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={link.href}
                      aria-label={link.label}
                      className="flex size-full items-center justify-center rounded-full text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="top">{link.label}</TooltipContent>
                </Tooltip>
              </DockIcon>
            )
          })}
        </Dock>
      </nav>
    </div>
    </>
  )
}

export { Navbar }
