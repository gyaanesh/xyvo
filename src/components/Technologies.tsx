import { useEffect, useRef } from "react";
import { 
  Code2, 
  Database, 
  Cloud, 
  Layout, 
  Server, 
  GitBranch, 
  TrendingUp, 
  Box, 
  Globe,
  Cpu,
  Layers,
  Palette,
  FileCode,
  Terminal,
  Zap
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  // Frontend
  { name: "React", category: "Frontend", icon: Code2, description: "UI Library" },
  { name: "Next.js", category: "Frontend", icon: Layers, description: "React Framework" },
  { name: "Tailwind CSS", category: "Frontend", icon: Palette, description: "Utility-first CSS" },
  { name: "TypeScript", category: "Frontend", icon: FileCode, description: "Type Safety" },
  
  // Backend
  { name: "Node.js", category: "Backend", icon: Server, description: "Runtime Environment" },
  { name: "Express", category: "Backend", icon: Cpu, description: "Web Framework" },
  { name: "REST APIs", category: "Backend", icon: Globe, description: "Standardized API" },
  
  // Database
  { name: "PostgreSQL", category: "Database", icon: Database, description: "Relational DB" },
  { name: "MongoDB", category: "Database", icon: Database, description: "NoSQL Database" },
  
  // DevOps
  { name: "AWS", category: "Cloud", icon: Cloud, description: "Cloud Infrastructure" },
  { name: "Docker", category: "DevOps", icon: Box, description: "Containerization" },
  { name: "Vercel", category: "Hosting", icon: Zap, description: "Deployment Platform" },
  
  // Tools & Others
  { name: "Git & GitHub", category: "Version Control", icon: GitBranch, description: "Collaboration" },
  { name: "SEO & Performance", category: "Optimization", icon: TrendingUp, description: "Growth & Speed" },
];

export default function Technologies() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title Animation
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      // Grid Animation
      gsap.from(gridRef.current?.children || [], {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.05,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const icon = card.querySelector('.tech-icon');
    
    gsap.to(card, {
      y: -8,
      scale: 1.02,
      boxShadow: "0 10px 30px -10px rgba(var(--primary), 0.2)",
      borderColor: "rgba(var(--primary), 0.5)",
      backgroundColor: "rgba(var(--card), 0.8)",
      duration: 0.3,
      ease: "power2.out",
    });
    
    if (icon) {
      gsap.to(icon, {
        scale: 1.1,
        rotate: 5,
        color: "rgb(var(--primary))",
        duration: 0.3,
        ease: "back.out(1.7)",
      });
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const icon = card.querySelector('.tech-icon');
    
    gsap.to(card, {
      y: 0,
      scale: 1,
      boxShadow: "none",
      borderColor: "rgba(var(--border), 0.5)",
      backgroundColor: "rgba(var(--card), 0.3)",
      duration: 0.3,
      ease: "power2.out",
    });

    if (icon) {
      gsap.to(icon, {
        scale: 1,
        rotate: 0,
        color: "currentColor",
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  return (
    <section id="tech" ref={sectionRef} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.03)_1px,transparent_1px)] bg-[size:24px_24px] opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={titleRef} className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Technologies We <span className="text-primary">Use</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We build with a modern, scalable, and performance-driven tech stack designed to help your business grow and adapt.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 max-w-7xl mx-auto">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={index}
                className="group relative bg-card/30 backdrop-blur-sm border border-border/50 rounded-xl p-6 flex flex-col items-center text-center transition-all duration-300 cursor-default"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-12 h-12 mb-4 rounded-lg bg-background/50 flex items-center justify-center border border-white/5 shadow-inner group-hover:shadow-primary/20 transition-all duration-300">
                  <Icon className="tech-icon w-6 h-6 text-muted-foreground transition-colors duration-300" />
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                  {tech.name}
                </h3>
                
                <span className="text-xs font-medium text-muted-foreground/80 uppercase tracking-wider">
                  {tech.category}
                </span>
                
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}