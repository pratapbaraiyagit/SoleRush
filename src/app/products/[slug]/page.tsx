"use client";

import { shoes } from "@/lib/mock-data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Check, Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  const shoe = shoes.find((s) => s.slug === params.slug);

  if (!shoe) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
        >
          <Image
            src={shoe.imageUrl}
            alt={shoe.name}
            width={800}
            height={600}
            className="w-full rounded-lg shadow-lg"
            data-ai-hint="shoe"
          />
        </motion.div>

        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-primary font-semibold">{shoe.category}</p>
          <h1 className="text-4xl lg:text-5xl font-bold font-headline mt-2 text-primary-foreground">{shoe.name}</h1>
          <p className="text-3xl font-bold text-primary mt-4">${shoe.price}</p>
          <p className="text-muted-foreground mt-4">{shoe.description}</p>
          
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-primary-foreground font-headline">Color</h3>
            <div className="flex gap-2 mt-2">
              {shoe.colors.map(color => (
                <button 
                  key={color} 
                  onClick={() => setSelectedColor(color)}
                  className={cn("w-8 h-8 rounded-full border-2 transition", selectedColor === color ? "border-primary scale-110" : "border-transparent")}
                  style={{ backgroundColor: color }}
                >
                    <span className="sr-only">Select color {color}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-primary-foreground font-headline">Size</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {shoe.sizes.map(size => (
                <Button 
                  key={size} 
                  variant={selectedSize === size ? "default" : "outline"}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <h3 className="text-lg font-semibold text-primary-foreground font-headline">Quantity</h3>
            <div className="flex items-center gap-2 border rounded-md">
                <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q-1))}>
                    <Minus className="w-4 h-4"/>
                </Button>
                <span className="w-8 text-center font-bold">{quantity}</span>
                <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q+1)}>
                    <Plus className="w-4 h-4"/>
                </Button>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="w-full sm:w-auto flex-grow text-lg">
                <ShoppingCart className="mr-2 h-5 w-5"/> Add to Cart
            </Button>
            <Button size="lg" variant="outline">
                <Heart className="mr-2 h-5 w-5"/> Wishlist
            </Button>
          </div>
          
          <div className="mt-8 space-y-2">
            {shoe.details.map((detail, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary"/>
                    <span>{detail}</span>
                </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
