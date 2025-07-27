import { shoes } from "@/lib/mock-data";
import { ProductCard } from "@/components/ui/product-card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";

export default function GetYoursPage() {
  const featuredShoes = shoes.slice(0, 3);

  return (
    <>
      <section className="relative bg-muted/20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-800/50 [mask-image:linear-gradient(to_bottom,white_10%,transparent_100%)]"></div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <Gift className="mx-auto h-16 w-16 text-primary" />
              <h1 className="mt-4 text-4xl md:text-6xl font-bold font-headline text-primary-foreground">
                Your Next Pair Awaits
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                You're just a few clicks away from owning the perfect sneakers. Explore our handpicked selection and find the pair that speaks to you.
              </p>
              <Button asChild size="lg" className="mt-8 text-lg">
                <Link href="/collection">
                  View Full Collection <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <ScrollReveal>
          <h2 className="text-3xl font-bold font-headline text-center text-primary-foreground">
            Featured For You
          </h2>
          <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
            We thought you might like these. Check out some of our most popular and highly-rated styles.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredShoes.map((shoe, index) => (
            <ScrollReveal key={shoe.id} delay={index * 0.1}>
              <ProductCard shoe={shoe} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </>
  );
}
