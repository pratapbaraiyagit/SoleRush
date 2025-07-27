import { shoes } from "@/lib/mock-data";
import { ProductCard } from "@/components/ui/product-card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function CollectionPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <ScrollReveal>
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-center text-primary-foreground">
          Our Collection
        </h1>
        <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
          Explore our full range of sneakers, designed for performance, comfort, and style. Find your perfect pair today.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {shoes.map((shoe, index) => (
          <ScrollReveal key={shoe.id} delay={index * 0.05}>
            <ProductCard shoe={shoe} />
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
