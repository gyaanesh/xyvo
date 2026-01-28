import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroAnimation() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(".tech-path", { strokeDasharray: 1000, strokeDashoffset: 1000 });
      gsap.set(".tech-node", { scale: 0, opacity: 0 });
      gsap.set(".data-packet", { opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Animate paths drawing in
      tl.to(".tech-path", {
        strokeDashoffset: 0,
        duration: 2,
        stagger: 0.2,
      })
      // Pop in nodes
      .to(".tech-node", {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: {
          each: 0.1,
          from: "center"
        }
      }, "-=1.5")
      // Start data flow animation
      .to(".data-packet", {
        opacity: 1,
        duration: 0.5
      }, "-=0.5");

      // Continuous animations
      gsap.to(".tech-node-pulse", {
        scale: 1.5,
        opacity: 0,
        duration: 2,
        repeat: -1,
        ease: "power1.out",
        stagger: {
          each: 0.5,
          from: "random"
        }
      });

      // Float animation for the whole SVG
      gsap.to("svg", {
        y: -20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="w-full h-full flex items-center justify-center p-8">
      <svg viewBox="0 0 600 400" className="w-full h-full drop-shadow-2xl overflow-visible">
        <defs>
          <linearGradient id="tech-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Abstract Network Grid */}
        <g className="opacity-20">
          <path d="M50,200 L550,200" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />
          <path d="M300,50 L300,350" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />
          <circle cx="300" cy="200" r="150" stroke="currentColor" strokeWidth="1" fill="none" className="text-muted-foreground" />
          <circle cx="300" cy="200" r="100" stroke="currentColor" strokeWidth="1" fill="none" className="text-muted-foreground" />
        </g>

        {/* Main Tech Paths */}
        <g stroke="url(#tech-gradient)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M150,200 L220,200 L250,150 L350,150 L380,200 L450,200" className="tech-path" />
          <path d="M250,150 L220,100 L380,100 L350,150" className="tech-path" />
          <path d="M220,200 L250,250 L350,250 L380,200" className="tech-path" />
          <path d="M300,100 L300,50" className="tech-path" />
          <path d="M300,250 L300,350" className="tech-path" />
        </g>

        {/* Nodes */}
        <g fill="#06b6d4">
          <circle cx="150" cy="200" r="6" className="tech-node" filter="url(#glow)" />
          <circle cx="450" cy="200" r="6" className="tech-node" filter="url(#glow)" />
          <circle cx="300" cy="50" r="6" className="tech-node" filter="url(#glow)" />
          <circle cx="300" cy="350" r="6" className="tech-node" filter="url(#glow)" />
          <circle cx="220" cy="100" r="4" className="tech-node" />
          <circle cx="380" cy="100" r="4" className="tech-node" />
          <circle cx="250" cy="250" r="4" className="tech-node" />
          <circle cx="350" cy="250" r="4" className="tech-node" />
        </g>

        {/* Pulse Effects */}
        <g fill="none" stroke="#06b6d4" strokeWidth="1">
          <circle cx="150" cy="200" r="6" className="tech-node-pulse" />
          <circle cx="450" cy="200" r="6" className="tech-node-pulse" />
          <circle cx="300" cy="50" r="6" className="tech-node-pulse" />
          <circle cx="300" cy="350" r="6" className="tech-node-pulse" />
        </g>

        {/* Central Hub */}
        <g transform="translate(300, 200)">
          <circle r="30" fill="#06b6d4" fillOpacity="0.1" stroke="#06b6d4" strokeWidth="2" className="tech-node" />
          <path d="M-15,-15 L15,15 M-15,15 L15,-15" stroke="#06b6d4" strokeWidth="4" strokeLinecap="round" className="tech-node" />
        </g>
      </svg>
    </div>
  );
}
