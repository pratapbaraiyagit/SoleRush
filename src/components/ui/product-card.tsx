"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Shoe } from "@/lib/types";
import { Button } from "./button";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  shoe: Shoe;
}

const currencyFormatter = new Intl.NumberFormat(undefined, {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function ProductCard({ shoe }: ProductCardProps) {
  return (
    <Link href={`/products/${shoe.slug}`} className="block group">
      <motion.div
        className="overflow-hidden rounded-lg bg-muted/30"
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="overflow-hidden rounded-lg">
          <Image
            src={shoe.imageUrl}
            alt={shoe.name}
            width={400}
            height={300}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
            data-ai-hint="shoe"
          />
        </div>
        <div className="p-4">
          <p className="text-sm text-primary font-medium">{shoe.category}</p>
          <h3 className="mt-1 text-lg font-semibold font-headline text-primary-foreground">{shoe.name}</h3>
          <p className="mt-2 text-xl font-bold text-primary-foreground">{currencyFormatter.format(shoe.price)}</p>
          <Button variant="ghost" className="mt-4 w-full justify-between text-primary">
            View Details
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </motion.div>
    </Link>
  );
}
