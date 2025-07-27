"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { collections } from "@/lib/mock-data";
import { ScrollReveal } from "../ui/scroll-reveal";
import { ArrowRight } from "lucide-react";

export function FeaturedCollections() {
  return (
    <section className="bg-muted/10 py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-bold font-headline text-center text-primary-foreground">
            Featured Collections
          </h2>
          <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
            From the tracks to the streets, explore our curated collections designed for every aspect of your life.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection, index) => (
            <ScrollReveal
              key={collection.id}
              delay={index * 0.1}
              className={index === 0 || index === 3 ? "lg:col-span-2" : ""}
            >
              <Link href={collection.link}>
                <motion.div
                  className="relative group overflow-hidden rounded-lg h-96"
                  whileHover="hover"
                >
                  <Image
                    src={collection.imageUrl}
                    alt={collection.name}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 ease-in-out group-hover:scale-105"
                    data-ai-hint="fashion shoe"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <motion.h3
                      variants={{ hover: { y: -10 } }}
                      className="text-2xl font-bold font-headline"
                    >
                      {collection.name}
                    </motion.h3>
                    <motion.div
                      variants={{ hover: { opacity: 1 } }}
                      className="mt-2 flex items-center gap-2 text-primary opacity-0 transition-opacity"
                    >
                      Shop Now <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
