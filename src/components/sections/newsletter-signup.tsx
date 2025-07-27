"use client";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ScrollReveal } from "../ui/scroll-reveal";

export function NewsletterSignup() {
  return (
    <section className="bg-primary py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold font-headline text-primary-foreground">
              Stay in the Loop
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              Be the first to know about our limited drops, special offers, and latest news. No spam, just style.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/60 border-primary-foreground/30 focus-visible:ring-primary-foreground text-base h-12"
              />
              <Button type="submit" variant="secondary" size="lg" className="h-12 text-base">
                Subscribe
              </Button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
