import { useEffect, useRef } from "react";
import { CheckCircle2, Clock, Code2, IndianRupee, MessageCircle, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    description: "Clear, upfront quotes with no hidden charges. We value honesty in every transaction.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "We respect your time. Get your project delivered on schedule without quality compromise.",
  },
  {
    icon: Code2,
    title: "Clean & Scalable Code",
    description: "Future-proof architecture that grows with your business, built on modern standards.",
  },
  {
    icon: MessageCircle,
    title: "Direct Communication",
    description: "No middlemen. Speak directly with the developers building your product.",
  },
  {
    icon: CheckCircle2,
    title: "Indian Market Expertise",
    description: "We understand the local digital landscape and user behaviors specific to Indian audiences.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Support",
    description: "Extended support post-launch to ensure your digital presence remains flawless.",
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
      });

      gsap.from(gridRef.current?.children || [], {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 75%",
        },
        opacity: 0,
        x: -30,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="why-us" ref={sectionRef} className="py-20 md:py-32 bg-card/30 relative overflow-hidden">
       {/* Background decoration */}
       <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">DevCraft</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We combine technical expertise with business understanding to deliver real value.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex gap-4 items-start p-6 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-colors duration-300">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
