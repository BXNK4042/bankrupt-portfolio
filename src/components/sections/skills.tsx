import type { Skills } from "@/types/portfolio"
import { Badge } from "@/components/ui/badge"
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

  return (
    <Section id="skills" title="Skills">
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
    </Section>
  )
}

export { SkillsSection }
