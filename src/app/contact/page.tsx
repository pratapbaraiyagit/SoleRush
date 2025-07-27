"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Mail, MapPin, Phone } from "lucide-react";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(data: ContactFormValues) {
    console.log(data);
    // Here you would typically send the data to your backend
    alert("Message sent! (Check console for data)");
    form.reset();
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary-foreground">
            Get In Touch
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Have a question, a comment, or a collaboration idea? We'd love to hear from you. Reach out, and we'll get back to you as soon as possible.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-16 grid lg:grid-cols-2 gap-16">
        <ScrollReveal>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold font-headline text-primary-foreground">Contact Information</h2>
            <div className="flex items-start gap-4">
              <div className="mt-1 text-primary"><MapPin className="w-6 h-6"/></div>
              <div>
                <h3 className="font-semibold text-primary-foreground">Our Headquarters</h3>
                <p className="text-muted-foreground">123 Sneaker Ave, Style City, 90210</p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <div className="mt-1 text-primary"><Mail className="w-6 h-6"/></div>
              <div>
                <h3 className="font-semibold text-primary-foreground">Email Us</h3>
                <p className="text-muted-foreground">hello@solerush.com</p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <div className="mt-1 text-primary"><Phone className="w-6 h-6"/></div>
              <div>
                <h3 className="font-semibold text-primary-foreground">Call Us</h3>
                <p className="text-muted-foreground">(555) 123-4567</p>
              </div>
            </div>
            <div className="aspect-video w-full rounded-lg overflow-hidden mt-8">
                <img src="https://placehold.co/600x400.png" alt="Map to headquarters" className="w-full h-full object-cover" data-ai-hint="city map" />
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="bg-muted/30 p-8 rounded-lg">
            <h2 className="text-3xl font-bold font-headline text-primary-foreground">Send us a message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Email</FormLabel>
                      <FormControl>
                        <Input placeholder="john.doe@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl>
                        <Input placeholder="Question about my order" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us what's on your mind..." className="min-h-[120px]" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </Form>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
