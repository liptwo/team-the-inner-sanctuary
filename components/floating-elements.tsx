"use client";

import { useEffect, useState } from "react";

interface FloatingElement {
  id: number;
  type: "leaf" | "butterfly" | "heart" | "star" | "flower";
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  rotation: number;
}

const elementStyles = {
  leaf: "text-green-400",
  butterfly: "text-pink-400",
  heart: "text-primary",
  star: "text-yellow-400",
  flower: "text-pink-300",
};

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
    </svg>
  );
}

function ButterflyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12,22C12,22 14,20 14,18V16C14,14.89 13.1,14 12,14C10.89,14 10,14.89 10,16V18C10,20 12,22 12,22M5.27,5C5.1,5.29 5,5.63 5,6C5,7.1 5.89,8 7,8C8.1,8 9,7.1 9,6C9,5.63 8.9,5.29 8.73,5C9.5,4.38 10.7,4 12,4C13.3,4 14.5,4.38 15.27,5C15.1,5.29 15,5.63 15,6C15,7.1 15.89,8 17,8C18.1,8 19,7.1 19,6C19,5.63 18.9,5.29 18.73,5C20.53,6.23 22,8.53 22,11C22,13.47 20.53,15.77 18.73,17C18.9,16.71 19,16.37 19,16C19,14.89 18.1,14 17,14C15.89,14 15,14.89 15,16C15,16.37 15.1,16.71 15.27,17C14.5,17.62 13.3,18 12,18C10.7,18 9.5,17.62 8.73,17C8.9,16.71 9,16.37 9,16C9,14.89 8.1,14 7,14C5.89,14 5,14.89 5,16C5,16.37 5.1,16.71 5.27,17C3.47,15.77 2,13.47 2,11C2,8.53 3.47,6.23 5.27,5Z" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.28 2,8.5C2,5.42 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.09C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.42 22,8.5C22,12.28 18.6,15.36 13.45,20.04L12,21.35Z" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.46,13.97L5.82,21L12,17.27Z" />
    </svg>
  );
}

function FlowerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12,1C10.89,1 10,1.89 10,3C10,3.74 10.4,4.39 11,4.73V7H13V4.73C13.6,4.39 14,3.74 14,3C14,1.89 13.1,1 12,1M18.83,4.64L16.47,5.31C16.27,4.57 15.59,4 14.78,4C14.69,4 14.6,4 14.5,4.03L15.17,6.39L17.53,5.72C17.73,6.46 18.41,7 19.22,7C19.31,7 19.4,7 19.5,6.97L18.83,4.64M5.17,4.64L4.5,6.97C4.6,7 4.69,7 4.78,7C5.59,7 6.27,6.46 6.47,5.72L8.83,6.39L9.5,4.03C9.4,4 9.31,4 9.22,4C8.41,4 7.73,4.57 7.53,5.31L5.17,4.64M3,10C1.89,10 1,10.89 1,12C1,13.1 1.89,14 3,14C4.1,14 5,13.1 5,12C5,10.89 4.1,10 3,10M21,10C19.89,10 19,10.89 19,12C19,13.1 19.89,14 21,14C22.1,14 23,13.1 23,12C23,10.89 22.1,10 21,10M12,10C10.34,10 9,11.34 9,13C9,14.65 10.34,16 12,16C13.65,16 15,14.65 15,13C15,11.34 13.65,10 12,10M4.5,17.03L5.17,19.36L7.53,18.69C7.73,19.43 8.41,20 9.22,20C9.31,20 9.4,20 9.5,19.97L8.83,17.61L6.47,18.28C6.27,17.54 5.59,17 4.78,17C4.69,17 4.6,17 4.5,17.03M19.5,17.03C19.4,17 19.31,17 19.22,17C18.41,17 17.73,17.54 17.53,18.28L15.17,17.61L14.5,19.97C14.6,20 14.69,20 14.78,20C15.59,20 16.27,19.43 16.47,18.69L18.83,19.36L19.5,17.03M11,17V19.27C10.4,19.61 10,20.26 10,21C10,22.1 10.89,23 12,23C13.1,23 14,22.1 14,21C14,20.26 13.6,19.61 13,19.27V17H11Z" />
    </svg>
  );
}

const IconComponents = {
  leaf: LeafIcon,
  butterfly: ButterflyIcon,
  heart: HeartIcon,
  star: StarIcon,
  flower: FlowerIcon,
};

export function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const types: FloatingElement["type"][] = ["leaf", "butterfly", "heart", "star", "flower"];
    const newElements: FloatingElement[] = [];

    for (let i = 0; i < 20; i++) {
      newElements.push({
        id: i,
        type: types[Math.floor(Math.random() * types.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 16 + 12,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 15,
        rotation: Math.random() * 360,
      });
    }

    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => {
        const IconComponent = IconComponents[el.type];
        return (
          <div
            key={el.id}
            className={`absolute opacity-40 ${elementStyles[el.type]}`}
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: el.size,
              height: el.size,
              animation: `float ${el.duration}s ease-in-out infinite, sway ${el.duration * 0.7}s ease-in-out infinite`,
              animationDelay: `${el.delay}s`,
              transform: `rotate(${el.rotation}deg)`,
            }}
          >
            <IconComponent className="w-full h-full" />
          </div>
        );
      })}

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-30px) rotate(5deg);
          }
          50% {
            transform: translateY(-15px) rotate(-3deg);
          }
          75% {
            transform: translateY(-40px) rotate(3deg);
          }
        }

        @keyframes sway {
          0%, 100% {
            transform: translateX(0);
          }
          33% {
            transform: translateX(15px);
          }
          66% {
            transform: translateX(-15px);
          }
        }
      `}</style>
    </div>
  );
}
