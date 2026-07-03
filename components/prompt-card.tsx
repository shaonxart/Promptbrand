import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { type Prompt } from '@/lib/prompts'

export function PromptCard({ prompt }: { prompt: Prompt }) {
  return (
    <a
      href={`#${prompt.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/30"
      aria-label={`View prompt: ${prompt.title}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <Image
          src={prompt.image || '/placeholder.svg'}
          alt={`${prompt.title} preview`}
          fill
          quality={90}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            {prompt.category}
          </span>
          <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
            {prompt.model}
          </span>
        </div>

        <h3 className="text-base font-semibold tracking-tight text-foreground">{prompt.title}</h3>
        <p className="mt-1.5 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
          {prompt.description}
        </p>

        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
          View Prompt
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </a>
  )
}
