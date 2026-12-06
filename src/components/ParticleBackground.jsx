
import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

function ParticleBackground() {

  const reducedMotion = useReducedMotion();

  const particles = useMemo(() => {

    return Array.from({ length: 24 }, (_, index) => ({

      id: index,

      left: `${(index * 37 + 11) % 100}%`,

      top: `${(index * 23 + 17) % 100}%`,

      size: `${2 + (index % 4)}px`,

      duration: `${5 + (index % 7)}s`,

      delay: `${-(index % 8)}s`,

      color: [
        "#818cf8",
        "#c084fc",
        "#22d3ee"
      ][index % 3]

    }));

  }, []);

  if (reducedMotion) {
    return null;
  }

  return (

    <div
      className="particle-background"
      aria-hidden="true"
    >

      {particles.map((particle) => (

        <span
          key={particle.id}
          className="background-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            color: particle.color,
            animationDuration: particle.duration,
            animationDelay: particle.delay
          }}
        />

      ))}

    </div>

  );
}

export default ParticleBackground;
