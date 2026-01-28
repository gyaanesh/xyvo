import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const styles = [
  "bg-primary/10",
  "bg-secondary/10",
  "bg-accent/10",
  "border-2 border-primary/20",
  "border-2 border-secondary/20",
  "bg-blue-500/10",
  "bg-purple-500/10",
  "bg-cyan-500/10",
  "bg-emerald-500/10",
];

const shapes = [
  "rounded-full", // Circle
  "rounded-3xl", // Soft Square
  "rounded-none", // Square
  "rounded-lg", // Rounded Rectangle
];

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  style: string;
  shape: string;
  duration: number;
  delay: number;
  xMove: number;
  yMove: number;
}

export default function BackgroundParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const particleCount = 20;
    const newParticles = Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 150 + 50, // 50px to 200px
      style: styles[Math.floor(Math.random() * styles.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      duration: Math.random() * 20 + 20, // 20s to 40s
      delay: Math.random() * 10,
      xMove: Math.random() * 100 - 50,
      yMove: Math.random() * 100 - 50,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute ${particle.style} ${particle.shape} backdrop-blur-[1px]`}
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, particle.yMove, 0],
            x: [0, particle.xMove, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 0.9, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
