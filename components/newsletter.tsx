'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="submit" className="border-b border-border scroll-mt-16">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Get new prompts in your inbox
          </h2>
          <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            Join our newsletter for weekly branding prompts, model tips, and library updates. No
            spam, unsubscribe anytime.
          </p>

          <form
            className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault()
              setSubmitted(true)
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@company.com"
              className="h-11 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/20"
            />
            <Button type="submit" size="lg" className="h-11 shrink-0 px-6">
              {submitted ? (
                <>
                  <Check aria-hidden="true" />
                  Subscribed
                </>
              ) : (
                'Subscribe'
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
