import { Mail, Phone } from "lucide-react"
import { GithubIcon } from "@/components/icons/github"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"

function Contact() {
  const { contact } = portfolio
  const phoneHref = `tel:${contact.phone.replace(/[^\d+]/g, "")}`

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
        Reach {portfolio.nickname} by email, phone, or GitHub.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button asChild>
          <a href={`mailto:${contact.email}`}>
            <Mail aria-hidden="true" />
            {contact.email}
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={phoneHref}>
            <Phone aria-hidden="true" />
            {contact.phone}
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon />
            GitHub
            <span className="sr-only">, opens in a new tab</span>
          </a>
        </Button>
      </div>
    </Section>
  )
}

export { Contact }
