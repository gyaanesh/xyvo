import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background/Container Animation
      gsap.from(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out",
      });

      // Content Stagger
      gsap.from(contentRef.current?.children || [], {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.2,
        delay: 0.2,
        ease: "power2.out",
      });

      // Continuous Pulse Effect for Button
      gsap.to(buttonRef.current, {
        boxShadow: "0 0 20px 5px rgba(var(--primary), 0.3)",
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: "sine.inOut",
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => {
    gsap.to(buttonRef.current, {
      scale: 1.04,
      boxShadow: "0 0 30px 10px rgba(var(--primary), 0.5)",
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto"
    });
  };

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out",
      onComplete: () => {
        // Resume pulse effect
        gsap.to(buttonRef.current, {
          boxShadow: "0 0 20px 5px rgba(var(--primary), 0.3)",
          repeat: -1,
          yoyo: true,
          duration: 1.5,
          ease: "sine.inOut",
        });
      }
    });
  };

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      {/* High Contrast Background */}
      <div className="absolute inset-0 bg-primary/10 border-y border-primary/20 backdrop-blur-sm" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={contentRef} className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary font-medium text-sm">
            <Sparkles className="w-4 h-4" />
            <span>Limited Availability for New Projects</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
            Ready to Build Something <span className="text-primary">Extraordinary?</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Let's turn your vision into a high-performance digital reality. 
            Fast, scalable, and built for growth.
          </p>

          <div className="pt-4">
            <a href="#contact">
              <Button 
                ref={buttonRef}
                size="lg" 
                className="group bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-10 h-14 rounded-full shadow-xl transition-all"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}