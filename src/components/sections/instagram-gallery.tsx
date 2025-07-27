"use client";

import Image from "next/image";
import { instagramPosts, shoes } from "@/lib/mock-data";
import { SocialPostGenerator } from "../ui/social-post-generator";
import { ScrollReveal } from "../ui/scroll-reveal";
import { Button } from "../ui/button";
import { Instagram } from "lucide-react";
import Link from "next/link";

export function InstagramGallery() {
  const getShoeById = (id: string) => shoes.find(s => s.id === id);

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-headline text-center text-primary-foreground">
            #SoleRushStyle
          </h2>
          <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
            Get inspired by our community. Share your style with #SoleRushStyle for a chance to be featured.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {instagramPosts.map((post, index) => {
              const shoe = getShoeById(post.shoeId);
              if (!shoe) return null;
              
              const isTall = index === 0 || index === 5;
              const isWide = index === 2 || index === 3;

              let itemClass = "aspect-square";
              if (isTall) itemClass = "row-span-2 aspect-auto";
              if (isWide) itemClass = "col-span-2 aspect-[2/1]";
              if (isTall && isWide) itemClass = "col-span-2 row-span-2 aspect-square";

              return (
                <div key={post.id} className={`${itemClass} relative group overflow-hidden rounded-lg`}>
                  <Image
                    src={post.imageUrl}
                    alt={`Instagram post featuring a SoleRush shoe`}
                    width={500}
                    height={isTall ? 1000 : 500}
                    className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                    data-ai-hint="fashion shoe"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <SocialPostGenerator shoe={shoe} />
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-12 text-center">
            <Button asChild size="lg" className="text-lg">
                <Link href="#">
                    Follow us on Instagram <Instagram className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
