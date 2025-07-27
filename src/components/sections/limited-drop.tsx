import Image from "next/image";
import { CountdownTimer } from "../ui/countdown-timer";
import { Button } from "../ui/button";
import { ScrollReveal } from "../ui/scroll-reveal";

export function LimitedDrop() {
    // Set target date for the countdown
    const countdownTargetDate = new Date();
    countdownTargetDate.setDate(countdownTargetDate.getDate() + 7);

  return (
    <section id="limited-drop" className="bg-muted/10 py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="text-center lg:text-left">
              <p className="text-primary font-semibold uppercase tracking-wider">Coming Soon</p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold font-headline text-primary-foreground">
                The 'Aura' Limited Drop
              </h2>
              <p className="mt-4 text-muted-foreground max-w-lg mx-auto lg:mx-0">
                A fusion of futuristic design and ethereal comfort. The 'Aura' is more than a shoe—it's an experience. Extremely limited quantities. Don't miss out.
              </p>
              <div className="mt-8">
                <CountdownTimer targetDate={countdownTargetDate.toISOString()} />
              </div>
              <div className="mt-8 flex gap-4 justify-center lg:justify-start">
                <Button size="lg" className="text-base">Notify Me</Button>
                <Button size="lg" variant="outline" className="text-base">Learn More</Button>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Image
              src="https://placehold.co/800x800/0F172A/F97316"
              alt="Limited Drop Shoe 'Aura'"
              width={800}
              height={800}
              className="rounded-lg shadow-2xl"
              data-ai-hint="shoe future"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
