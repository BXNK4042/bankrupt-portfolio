import { GithubIcon } from "@/components/icons/github"
import { ImageCard } from "@/components/image-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"

function Projects() {
  return (
    <Section id="projects" title="Projects" className="bg-muted">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.projects.map((project) => (
          <li key={project.name} className="flex">
            <ImageCard image={project.image} title={project.name} className="flex w-full flex-col">
              <CardHeader>
                <CardTitle>{project.name}</CardTitle>
                {project.date ? <CardDescription>{project.date}</CardDescription> : null}
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4 pt-4">
                <p className="text-sm leading-relaxed text-foreground/90">{project.description}</p>
                {project.highlights && project.highlights.length > 0 ? (
                  <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
                {project.tech && project.tech.length > 0 ? (
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tech.map((tech) => (
                      <li key={tech}>
                        <Badge>{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {project.repo ? (
                  <Button asChild variant="outline" className="mt-auto w-fit">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repository for ${project.name}, opens in a new tab`}
                    >
                      <GithubIcon />
                      GitHub
                    </a>
                  </Button>
                ) : null}
              </CardContent>
            </ImageCard>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export { Projects }
