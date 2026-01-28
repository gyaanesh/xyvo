import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Terminal, Activity, Globe, Zap, Headphones, TrendingUp } from "lucide-react";
import gsap from "gsap";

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

      // Floating animation for the visual elements
      gsap.to(".floating-card", {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          each: 0.5,
          from: "random"
        }
      });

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
              <Button 
                size="lg" 
                className="group bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-12 text-base shadow-lg shadow-primary/20 hover:scale-[1.04] hover:shadow-primary/40 transition-all duration-200 ease-out"
              >
                Get a Quote
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="group border-border hover:bg-accent/50 h-12 px-8 text-base transition-colors duration-200"
              >
                View Work
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-primary" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>SEO Optimized</span>
              </div>
            </div>
          </div>

          {/* Right Visual - Abstract Tech UI */}
          <div ref={visualRef} className="relative hidden lg:block h-[600px] w-full perspective-1000">
            <div className="relative w-full h-full flex items-center justify-center">
              
              {/* Main Dashboard Card */}
              <div className="floating-card absolute z-20 w-[400px] bg-card/80 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-6 transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">dashboard.tsx</div>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-1/3 h-24 rounded-lg bg-primary/10 animate-pulse" />
                    <div className="w-1/3 h-24 rounded-lg bg-accent/10 animate-pulse delay-75" />
                    <div className="w-1/3 h-24 rounded-lg bg-secondary/10 animate-pulse delay-150" />
                  </div>
                  <div className="h-32 rounded-lg bg-muted/20 w-full p-4">
                    <div className="flex items-end gap-2 h-full pb-2">
                      {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                        <div key={i} className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Code Snippet Card */}
              <div className="floating-card absolute z-10 -right-4 top-20 w-[300px] bg-[#1e1e1e] border border-white/10 rounded-xl shadow-xl p-4 transform -rotate-6 translate-z-[-50px]">
                <div className="flex items-center gap-2 mb-3 border-b border-white/5 pb-2">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  <span className="text-xs text-gray-400">server.ts</span>
                </div>
                <div className="space-y-2 font-mono text-xs">
                  <div className="text-pink-400">import <span className="text-white">React</span> from <span className="text-green-400">'react'</span>;</div>
                  <div className="text-blue-400">const <span className="text-yellow-300">App</span> = () ={'>'} {'{'}</div>
                  <div className="pl-4 text-white">return (</div>
                  <div className="pl-8 text-green-400">{'<Performance />'}</div>
                  <div className="pl-4 text-white">);</div>
                  <div className="text-blue-400">{'}'};</div>
                </div>
              </div>

              {/* Stats Card */}
              <div className="floating-card absolute z-30 -left-8 bottom-32 w-[220px] bg-card border border-border rounded-xl shadow-xl p-4 transform rotate-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <Activity className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Performance</div>
                    <div className="text-lg font-bold text-foreground">99.9%</div>
                  </div>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-1.5 mt-2">
                  <div className="bg-green-500 h-1.5 rounded-full w-[99%]" />
                </div>
              </div>

              {/* Global Reach Card */}
              <div className="floating-card absolute z-0 right-10 bottom-20 w-[180px] bg-card/50 backdrop-blur-sm border border-border rounded-xl shadow-lg p-4 transform -rotate-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Globe className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Reach</div>
                    <div className="text-sm font-bold text-foreground">Global</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}