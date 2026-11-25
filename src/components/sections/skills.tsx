import type { Skills } from "@/types/portfolio"
import { Badge } from "@/components/ui/badge"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"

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
              {items.map((item) => (
                <li key={item}>
                  <Badge>{item}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export { SkillsSection }
