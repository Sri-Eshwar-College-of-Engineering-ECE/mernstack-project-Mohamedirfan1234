import { motion } from "framer-motion";

export default function AnimatedBackground() {
  // Generate floating circles (IoT glowing nodes)
  const circles = Array.from({ length: 12 });

  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      {circles.map((_, i) => {
        const size = Math.random() * 80 + 40; // circle size
        const left = `${Math.random() * 100}%`;
        const delay = Math.random() * 5;
        const duration = Math.random() * 10 + 10;

        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-30 blur-2xl"
            style={{
              width: size,
              height: size,
              left,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: ["0%", "-20%", "0%"],
              x: ["0%", "10%", "-10%", "0%"],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}
