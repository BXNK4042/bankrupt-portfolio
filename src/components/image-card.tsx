import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import type { ReactNode } from "react"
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
    <Dialog.Root>
      <Card className={cn("relative", className)}>
        <Dialog.Trigger
          className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label={`View ${title}`}
        />
        <div className="pointer-events-none relative z-10 flex w-full flex-1 flex-col [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          {children}
        </div>
      </Card>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-slate-900/80" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-[81] flex max-h-[calc(100dvh-2rem)] w-[min(calc(100%-2rem),56rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 overflow-auto rounded-2xl border border-border bg-background p-4 shadow-[0_8px_30px_rgba(15,23,42,0.18)] focus:outline-none sm:p-5">
          <div className="flex justify-end">
            <Dialog.Close
              className="inline-flex size-11 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Close"
            >
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <img
            src={src}
            alt={title}
            className="mx-auto h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-lg object-contain"
          />
          <Dialog.Title className="text-center text-sm font-medium text-foreground">
            {title}
          </Dialog.Title>
          <Dialog.Description className="sr-only">Larger view of {title}</Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export { ImageCard }
