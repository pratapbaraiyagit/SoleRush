import Image from "next/image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const teamMembers = [
    { name: 'Alex Chen', role: 'Founder & CEO', imageUrl: 'https://placehold.co/400x400.png' },
    { name: 'Maria Garcia', role: 'Lead Designer', imageUrl: 'https://placehold.co/400x400.png' },
    { name: 'Sam Taylor', role: 'Head of Innovation', imageUrl: 'https://placehold.co/400x400.png' },
];

export default function AboutPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-16">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-primary font-semibold">OUR STORY</p>
            <h1 className="mt-2 text-4xl md:text-6xl font-bold font-headline text-primary-foreground">
              We Believe in Bold Steps
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              SoleRush was born from a simple idea: that a pair of shoes is more than just an accessory. It's a statement, a tool for performance, and a companion on your journey. We set out to create sneakers that merge high-fashion aesthetics with cutting-edge technology, so you never have to choose between looking good and feeling great.
            </p>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <Image
          src="https://placehold.co/1600x600.png"
          alt="SoleRush team working"
          width={1600}
          height={600}
          className="w-full h-auto"
          data-ai-hint="team workshop"
        />
      </ScrollReveal>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary-foreground">Our Mission</h2>
              <p className="mt-4 text-muted-foreground">
                To empower individuals to express their unique style and push their limits through innovative footwear. We are committed to sustainable practices, exceptional quality, and a design philosophy that is always moving forward.
              </p>
              <h2 className="mt-8 text-3xl md:text-4xl font-bold font-headline text-primary-foreground">Our Vision</h2>
              <p className="mt-4 text-muted-foreground">
                To become the most sought-after sneaker brand for creators, athletes, and style-setters worldwide, known for our commitment to design, innovation, and community.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Image
              src="https://placehold.co/800x600.png"
              alt="Design sketch of a shoe"
              width={800}
              height={600}
              className="rounded-lg"
              data-ai-hint="design sketch"
            />
          </ScrollReveal>
        </div>
      </div>

       <div className="bg-muted/10 py-16">
          <div className="container mx-auto px-4">
              <ScrollReveal>
                  <h2 className="text-3xl md:text-4xl font-bold font-headline text-center text-primary-foreground">Meet the Innovators</h2>
                  <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">The passionate minds behind every stitch and sole.</p>
              </ScrollReveal>
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {teamMembers.map((member, index) => (
                      <ScrollReveal key={member.name} delay={index * 0.1}>
                          <div className="text-center">
                              <Image src={member.imageUrl} alt={member.name} width={400} height={400} className="rounded-full w-40 h-40 mx-auto" data-ai-hint="person portrait" />
                              <h3 className="mt-4 text-xl font-bold font-headline text-primary-foreground">{member.name}</h3>
                              <p className="text-primary">{member.role}</p>
                          </div>
                      </ScrollReveal>
                  ))}
              </div>
          </div>
      </div>
    </>
  );
}
