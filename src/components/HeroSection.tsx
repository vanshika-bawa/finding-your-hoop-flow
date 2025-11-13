import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient">
      {/* === Animated Breathing Rings === */}
      <div className="absolute inset-0 flex items-center justify-center z-0 opacity-50">
        <div className="ring w-32 h-32"></div>
        <div className="ring w-64 h-64 animation-delay-[1s]"></div>
        <div className="ring w-96 h-96 animation-delay-[2s]"></div>
        <div className="ring w-[30rem] h-[30rem] animation-delay-[3s]"></div>
      </div>

      {/* === Main Content === */}
      <div className="container relative z-10 mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* ===== Left Side: Text ===== */}
          <div className="text-left">
            <h1
              className="relative font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl 
                         text-white mb-6 leading-[0.9] tracking-tight"
              style={{
                textShadow:
                  "0 2px 6px rgba(255,255,255,0.2), 0 4px 12px rgba(0,0,0,0.6)",
                letterSpacing: "0.05em",
              }}
            >
              Find Your Flow
              <span
                className="absolute inset-0 text-white/10 blur-3xl"
                aria-hidden="true"
                style={{
                  textShadow:
                    "0 2px 6px rgba(255,255,255,0.3), 0 0 20px rgba(255,255,255,0.15)",
                }}
              >
                Find Your Flow
              </span>
            </h1>

            {/* === Subtitle === */}
            <p
              className="mb-8 max-w-md text-lg md:text-xl leading-relaxed text-black font-sans"
              style={{
                fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 400,
              }}
            >
              Transform your relationship with movement — one spin at a time.
            </p>

            {/* === CTA Buttons === */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="flow" size="lg" className="group">
                Book a Workshop
                <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>

              <Button variant="outline" size="lg" className="group">
                <Calendar className="mr-2" />
                Schedule 1-on-1
              </Button>
            </div>

            {/* === Footer Note === */}
            <p
              className="mt-8 text-sm text-black font-sans"
              style={{
                fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 400,
              }}
            >
              Teaching in Berlin & Delhi • Online sessions available
            </p>
          </div>

          {/* ===== Right Side: Video Placeholder ===== */}
          <div className="relative flex justify-center">
            <div className="w-full aspect-video max-w-lg rounded-2xl overflow-hidden border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center shadow-inner">
              <p className="text-white/70 text-sm">[ Video Placeholder ]</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
