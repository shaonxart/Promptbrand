import { BadgeCheck, Cpu, Gift } from 'lucide-react'

const features = [
  {
    icon: BadgeCheck,
    title: 'Professional quality prompts',
    description:
      'Every prompt is tested and refined by designers to produce clean, on-brand, presentation-ready results.',
  },
  {
    icon: Gift,
    title: 'Free forever',
    description:
      'The entire library is completely free. No paywalls, no credits, no sign-up required to copy a prompt.',
  },
  {
    icon: Cpu,
    title: 'Optimized for multiple AI models',
    description:
      'Prompts are tuned for ChatGPT, GPT Image, Midjourney, Flux, Nano Banana, and other leading tools.',
  },
]

export function WhyPromptBrand() {
  return (
    <section className="border-b border-border bg-muted/30">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Why PromptBrand</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            A focused, content-first library built for people who ship brand work fast.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
