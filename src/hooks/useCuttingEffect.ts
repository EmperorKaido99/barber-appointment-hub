import { useCallback } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  type: "hair" | "spark";
}

export const useCuttingEffect = () => {
  const createParticles = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const button = e.currentTarget;
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Create multiple particles
      for (let i = 0; i < 8; i++) {
        const particle = document.createElement("div");
        const isHair = Math.random() > 0.5;
        particle.className = isHair ? "hair-particle" : "spark-particle";
        
        // Random offset
        const offsetX = (Math.random() - 0.5) * 40;
        const offsetY = (Math.random() - 0.5) * 20;
        
        particle.style.left = `${x + offsetX}px`;
        particle.style.top = `${y + offsetY}px`;
        particle.style.animationDelay = `${Math.random() * 0.1}s`;
        
        button.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
          particle.remove();
        }, 600);
      }

      // Add vibrate effect to button
      button.classList.add("animate-vibrate");
      setTimeout(() => {
        button.classList.remove("animate-vibrate");
      }, 300);
    },
    []
  );

  return { createParticles };
};
