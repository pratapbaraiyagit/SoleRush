import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, Twitter, Facebook } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, href: "#", name: "Instagram" },
  { icon: Twitter, href: "#", name: "Twitter" },
  { icon: Facebook, href: "#", name: "Facebook" },
];

const footerLinks = [
    { title: 'Shop', links: [{label: 'Collection', href:'/collection'}, {label: 'New Arrivals', href:'#'}, {label: 'Limited Drops', href:'#'}] },
    { title: 'Company', links: [{label: 'About Us', href:'/about'}, {label: 'Careers', href:'#'}, {label: 'Press', href:'#'}] },
    { title: 'Support', links: [{label: 'Contact Us', href:'/contact'}, {label: 'FAQ', href:'#'}, {label: 'Shipping & Returns', href:'#'}] },
]

export function Footer() {
  return (
    <footer className="bg-muted/20 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
                <h3 className="text-2xl font-bold font-headline text-primary-foreground">
                    Sole<span className="text-primary">Rush</span>
                </h3>
                <p className="mt-4 text-muted-foreground text-sm">Bold Steps, Beautiful Soles. Join the movement.</p>
                <div className="flex space-x-4 mt-6">
                    {socialLinks.map((social) => (
                        <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-primary transition-colors">
                            <social.icon className="h-5 w-5" />
                            <span className="sr-only">{social.name}</span>
                        </Link>
                    ))}
                </div>
            </div>
            
            <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-8">
                {footerLinks.map(section => (
                    <div key={section.title}>
                        <h4 className="font-headline font-semibold text-primary-foreground">{section.title}</h4>
                        <ul className="mt-4 space-y-3">
                            {section.links.map(link => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
                 <div>
                    <h4 className="font-headline font-semibold text-primary-foreground">Join Our Newsletter</h4>
                    <p className="mt-4 text-sm text-muted-foreground">Get the latest on new drops and exclusive deals.</p>
                    <form className="mt-4 flex flex-col sm:flex-row gap-2">
                        <Input type="email" placeholder="Enter your email" className="bg-background flex-grow" />
                        <Button type="submit" variant="default" className="w-full sm:w-auto">Subscribe</Button>
                    </form>
                </div>
            </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} SoleRush. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 sm:mt-0">
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
