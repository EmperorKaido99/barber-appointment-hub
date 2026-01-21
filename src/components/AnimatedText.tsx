import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  animation?: "words" | "letters" | "lines";
  staggerDelay?: number;
}

const AnimatedText = ({
  text,
  className = "",
  as: Component = "p",
  animation = "words",
  staggerDelay = 0.05,
}: AnimatedTextProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const renderAnimatedContent = () => {
    if (animation === "letters") {
      return text.split("").map((char, index) => (
        <span
          key={index}
          className="inline-block"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${index * staggerDelay}s`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ));
    }

    if (animation === "words") {
      return text.split(" ").map((word, index) => (
        <span
          key={index}
          className="inline-block mr-[0.25em]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * staggerDelay}s`,
          }}
        >
          {word}
        </span>
      ));
    }

    // lines animation
    return text.split("\n").map((line, index) => (
      <span
        key={index}
        className="block"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(40px)",
          transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`,
        }}
      >
        {line}
      </span>
    ));
  };

  return (
    <Component ref={ref} className={className}>
      {renderAnimatedContent()}
    </Component>
  );
};

export default AnimatedText;
