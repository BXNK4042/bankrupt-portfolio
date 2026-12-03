import { X } from "lucide-react"
import type { ReactNode } from "react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type ImageCardProps = {
  image?: string
  title: string
  className?: string
  children: ReactNode
}

function ImageCard({ image, title, className, children }: ImageCardProps) {
  const src = image?.trim()

  if (!src) {
    return <Card className={className}>{children}</Card>
  }

  return (
    <Dialog>
      <Card className={cn("relative", className)}>
        <DialogTrigger
          className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label={`View ${title}`}
        />
        <div className="pointer-events-none relative z-10 flex w-full flex-1 flex-col [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          {children}
        </div>
      </Card>
      <DialogContent
        showCloseButton={false}
        className="z-[81] flex max-h-[calc(100dvh-2rem)] w-[min(calc(100%-2rem),56rem)] max-w-none flex-col gap-3 overflow-auto rounded-2xl p-4 shadow-[0_8px_30px_rgba(15,23,42,0.18)] sm:max-w-none sm:p-5"
      >
        <div className="flex justify-end">
          <DialogClose
            className="inline-flex size-11 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close"
          >
            <X className="size-4" aria-hidden="true" />
          </DialogClose>
        </div>
        <img
          src={src}
          alt={title}
          className="mx-auto h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-lg object-contain"
        />
        <DialogTitle className="text-center text-sm leading-normal font-medium text-foreground">
          {title}
        </DialogTitle>
        <DialogDescription className="sr-only">Larger view of {title}</DialogDescription>
      </DialogContent>
    </Dialog>
  )
}

export { ImageCard }
