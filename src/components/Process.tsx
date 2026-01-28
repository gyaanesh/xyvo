import { useEffect, useRef } from "react";
import { MessageSquare, PenTool, Code2, CheckCircle2, Rocket } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: MessageSquare,
    title: "Requirement Discussion",
    description: "We dive deep into your business goals, target audience, and specific requirements to understand your vision.",
  },
  {
    icon: PenTool,
    title: "Planning & Design",
    description: "We create a strategic roadmap and design intuitive, high-fidelity prototypes that align with your brand.",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Our developers build your solution using clean, scalable code and modern technologies for optimal performance.",
  },
  {
    icon: CheckCircle2,
    title: "Testing & Review",
    description: "Rigorous testing across devices and browsers ensures a bug-free experience. We review everything with you.",
  },
  {
    icon: Rocket,
    title: "Final Delivery & Support",
    description: "We launch your project and provide ongoing support to ensure it continues to drive results for your business.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title Animation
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

      // Steps Animation
      const stepElements = stepsRef.current?.children;
      if (stepElements) {
        gsap.from(stepElements, {
          scrollTrigger: {
            trigger: stepsRef.current,
            start: "top 70%",
          },
          opacity: 0,
          x: -30,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
        });
      }

      // Line Animation (Progress bar effect)
      if (lineRef.current) {
        gsap.from(lineRef.current, {
          scrollTrigger: {
            trigger: stepsRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 1,
          },
          height: 0,
          ease: "none",
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/4" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={titleRef} className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Process</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured approach to delivering excellence, from concept to launch.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Connecting Line for Desktop */}
          <div className="absolute left-[2.25rem] top-8 bottom-8 w-0.5 bg-border hidden md:block">
            <div ref={lineRef} className="w-full bg-primary origin-top h-full" />
          </div>

          <div ref={stepsRef} className="space-y-12 md:space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative flex flex-col md:flex-row gap-6 md:gap-10 items-start group">
                  {/* Step Number/Icon */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-card border border-border rounded-2xl flex items-center justify-center shadow-lg group-hover:border-primary/50 group-hover:shadow-primary/10 transition-all duration-300">
                      <Icon className="w-8 h-8 md:w-9 md:h-9 text-primary" />
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold border-4 border-background">
                        {index + 1}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}