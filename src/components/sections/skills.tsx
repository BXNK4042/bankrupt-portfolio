import { useMemo } from "react"
import type { Skills } from "@/types/portfolio"
import { Badge } from "@/components/ui/badge"
import { IconCloud } from "@/components/ui/icon-cloud"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"
import { iconForSkill } from "@/lib/skill-icons"

const labels: Record<keyof Skills, string> = {
  languages: "Languages",
  frameworks: "Frameworks",
  backendAndData: "Backend & data",
  tools: "Tools",
}

function SkillsSection() {
  const groups = Object.entries(portfolio.skills) as [keyof Skills, string[]][]
  const cloudIcons = useMemo(() => {
    const seen = new Set<string>()
    const icons = []

    for (const items of Object.values(portfolio.skills)) {
      for (const name of items) {
        const icon = iconForSkill(name)
        if (!icon || seen.has(icon.slug)) continue
        seen.add(icon.slug)
        icons.push(
          <svg
            key={icon.slug}
            width="100"
            height="100"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d={icon.path} fill={`#${icon.hex}`} />
          </svg>,
        )
      }
    }

    return icons
  }, [])

  return (
    <Section id="skills" title="Skills">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="grid gap-8">
        {groups.map(([key, items]) => (
          <div key={key}>
            <h3 className="text-sm font-semibold tracking-tight">{labels[key]}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => {
                const icon = iconForSkill(item)
                return (
                  <li key={item}>
                    <Badge className="gap-1.5 py-1">
                      {icon ? (
                        <svg
                          viewBox="0 0 24 24"
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        >
                          <path d={icon.path} fill={`#${icon.hex}`} />
                        </svg>
                      ) : null}
                      {item}
                    </Badge>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        </div>
        <div className="flex justify-center">
          <IconCloud icons={cloudIcons} />
        </div>
      </div>
    </Section>
  )
}

export { SkillsSection }
