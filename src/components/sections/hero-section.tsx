"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: {
            type: "spring",
            stiffness: 50,
            damping: 10,
            delay: 0.6,
            duration: 1
        }
    }
};

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-800 [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
            <motion.div 
                className="grid md:grid-cols-2 gap-8 items-center"
                variants={shouldReduceMotion ? undefined : containerVariants}
                initial={shouldReduceMotion ? undefined : "hidden"}
                animate={shouldReduceMotion ? undefined : "visible"}
            >
                <div className="text-center md:text-left">
                    <motion.h1 
                        className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tight text-primary-foreground"
                        variants={shouldReduceMotion ? undefined : itemVariants}
                    >
                        Bold Steps, <br />
                        <span className="text-primary">Beautiful Soles.</span>
                    </motion.h1>
                    <motion.p 
                        className="mt-6 text-lg md:text-xl text-muted-foreground max-w-lg mx-auto md:mx-0"
                        variants={shouldReduceMotion ? undefined : itemVariants}
                    >
                        Discover exclusive, high-end sneakers that blend cutting-edge design with unparalleled comfort. Your next favorite pair awaits.
                    </motion.p>
                    <motion.div 
                        className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                        variants={shouldReduceMotion ? undefined : itemVariants}
                    >
                        <Button asChild size="lg" className="text-lg">
                            <Link href="/collection">
                                Explore Collection <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="text-lg">
                            <Link href="#limited-drop">
                                Limited Drops
                            </Link>
                        </Button>
                    </motion.div>
                </div>
                <motion.div 
                    className="relative"
                    variants={shouldReduceMotion ? undefined : imageVariants}
                >
                    <Image
                        src="https://dummyimage.com/800x600"
                        alt="Featured shoe"
                        width={800}
                        height={600}
                        className="rounded-lg shadow-2xl"
                        data-ai-hint="shoe"
                        priority
                      />
                </motion.div>
            </motion.div>
        </div>
    </section>
  );
}
