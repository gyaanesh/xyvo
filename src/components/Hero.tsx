import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import HeroAnimation from "./HeroAnimation";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(headlineRef.current, { opacity: 0, y: 30 });
      gsap.set(subtextRef.current, { opacity: 0, y: 20 });
      gsap.set(ctaRef.current?.children || [], { opacity: 0, scale: 0.9 });
      gsap.set(visualRef.current, { opacity: 0, x: 30 });

      // Animate Content
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(headlineRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
      })
      .to(subtextRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, "-=0.6")
      .to(ctaRef.current?.children || [], {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
      }, "-=0.4")
      .to(visualRef.current, {
        opacity: 1,
        x: 0,
        duration: 1,
      }, "-=1");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden pt-20 lg:pt-0">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div ref={contentRef} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new projects
            </div>

            <h1 ref={headlineRef} className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 text-foreground leading-[1.1]">
              Build Faster, Scale Better with <span className="text-primary">Modern Tech</span>
            </h1>

            <p ref={subtextRef} className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              We engineer high-performance websites and digital solutions for Indian businesses. Experience speed, reliability, and world-class design tailored to your growth.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-12 text-base shadow-lg shadow-primary/20">
                Get a Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-accent/50 h-12 px-8 text-base">
                View Work
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>SEO Optimized</span>
              </div>
            </div>
          </div>

          {/* Right Visual - Abstract Tech UI */}
          <div ref={visualRef} className="relative hidden lg:block h-[600px] w-full perspective-1000">
            <HeroAnimation />
          </div>
        </div>
      </div>
    </section>
  );
}