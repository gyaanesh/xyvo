import { useEffect, useRef } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Application",
    description: "A scalable full-stack e-commerce solution featuring real-time inventory, secure payments, and an intuitive admin dashboard.",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    gradient: "from-cyan-500/10 to-blue-500/10",
    border: "group-hover:border-cyan-500/50",
  },
  {
    title: "Healthcare Portal",
    category: "SaaS Platform",
    description: "HIPAA-compliant patient management system with appointment scheduling, telemedicine integration, and digital records.",
    tags: ["React", "Node.js", "MongoDB", "WebRTC"],
    gradient: "from-purple-500/10 to-pink-500/10",
    border: "group-hover:border-purple-500/50",
  },
  {
    title: "FinTech Dashboard",
    category: "Data Visualization",
    description: "Real-time financial analytics dashboard providing actionable insights through interactive charts and data reporting tools.",
    tags: ["Vue.js", "D3.js", "Firebase", "Python"],
    gradient: "from-emerald-500/10 to-green-500/10",
    border: "group-hover:border-emerald-500/50",
  },
  {
    title: "EdTech Learning Hub",
    category: "LMS Platform",
    description: "Comprehensive online learning platform supporting video streaming, quizzes, progress tracking, and certification.",
    tags: ["React", "Django", "AWS", "Docker"],
    gradient: "from-orange-500/10 to-red-500/10",
    border: "group-hover:border-orange-500/50",
  },
];

export default function Portfolio() {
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
        duration: 0.8,
        ease: "power2.out",
      });

      // Grid Animation
      gsap.from(gridRef.current?.children || [], {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      y: -10,
      scale: 1.02,
      boxShadow: "0 20px 30px -10px rgba(0, 0, 0, 0.3)",
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      y: 0,
      scale: 1,
      boxShadow: "none",
      duration: 0.4,
      ease: "power2.out",
    });
  };

  return (
    <section id="portfolio" ref={sectionRef} className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={titleRef} className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of our recent work, showcasing our expertise in building scalable and high-performance digital solutions.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className={`bg-card/50 backdrop-blur-sm border-border transition-colors duration-500 group overflow-hidden flex flex-col h-full ${project.border}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Abstract Visual Header */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px]" />
                
                {/* Floating UI Elements Simulation */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-background/10 backdrop-blur-md border border-white/10 rounded-lg shadow-xl transform group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-500 flex items-center justify-center">
                   <div className="text-primary/20 font-mono text-4xl font-bold tracking-widest opacity-50 select-none">
                      {project.category.split(" ")[0].toUpperCase()}
                   </div>
                </div>

                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  <div className="w-8 h-8 bg-background/80 backdrop-blur rounded-full flex items-center justify-center cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="w-8 h-8 bg-background/80 backdrop-blur rounded-full flex items-center justify-center cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <CardHeader className="pb-2">
                <div className="text-sm font-medium text-primary mb-1">{project.category}</div>
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
              </CardHeader>

              <CardContent className="flex-grow">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </CardContent>

              <CardFooter className="pt-4 border-t border-border/50">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="bg-secondary/50 hover:bg-secondary text-secondary-foreground border-transparent">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}