import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface VideoSectionProps {
  word: string;
  videoUrl?: string;
  index: number;
  overlay?: "dark" | "light";
  videoObjectPosition?: string;
}

export const VideoSection = ({ word, videoUrl, index, overlay = "dark", videoObjectPosition = "center" }: VideoSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const letterVariants = {
    hidden: { opacity: 0, y: 80, rotateX: 90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 1.2,
        delay: i * 0.08,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <section
      ref={ref}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      {videoUrl ? (
        <motion.video
          autoPlay
          muted
          loop
          playsInline
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.6) saturate(1.1)", objectPosition: videoObjectPosition }}
        >
          <source src={videoUrl} type="video/mp4" />
        </motion.video>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 bg-background"
        />
      )}

      {/* Overlay */}
      {videoUrl && (
        <div
          className={`absolute inset-0 ${
            overlay === "dark"
              ? "bg-gradient-to-b from-black/40 via-black/20 to-black/60"
              : "bg-gradient-to-b from-white/30 via-transparent to-white/40"
          }`}
        />
      )}

      {/* Word */}
      <div className="relative z-10 overflow-hidden" style={{ perspective: "1000px" }}>
        <div className="flex">
          {word.split("").map((letter, i) => (
            <motion.span
              key={`${index}-${i}`}
              custom={i}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={letterVariants}
              className={`font-heading font-extralight text-[15vw] md:text-[12vw] lg:text-[10vw] leading-none tracking-[-0.04em] select-none ${videoUrl ? "text-white" : "text-foreground"}`}
              style={{
                display: "inline-block",
                transformOrigin: "bottom center",
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Subtle scroll indicator on first section */}
      {index === 0 && (
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      )}
    </section>
  );
};
