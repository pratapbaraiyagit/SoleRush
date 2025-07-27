"use client";

import { Award, Feather, Zap } from "lucide-react";
import { ScrollReveal } from "../ui/scroll-reveal";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Crafted from the finest materials for durability and a premium feel.",
  },
  {
    icon: Feather,
    title: "Lightweight Comfort",
    description: "Engineered for all-day wear without compromising on support or style.",
  },
  {
    icon: Zap,
    title: "Innovative Design",
    description: "Cutting-edge aesthetics that make a statement wherever you go.",
  },
];

export function WhySoleRush() {
  return (
    <section className="bg-muted/10 py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-headline text-center text-primary-foreground">
            Why Choose SoleRush?
          </h2>
          <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
            We're not just a shoe brand. We are a promise of quality, comfort, and style that moves with you.
          </p>
        </ScrollReveal>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.1}>
              <div className="text-center p-8 rounded-lg bg-background/50 hover:bg-background transition-colors duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-6">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-headline text-primary-foreground">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
