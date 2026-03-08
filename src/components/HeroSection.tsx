import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import flowLogo from "@/assets/flow-logo.png";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient">
      {/* === Animated Breathing Rings === */}
      <div className="absolute inset-0 flex items-center justify-center z-0 opacity-40">
        <div className="ring w-32 h-32"></div>
        <div className="ring w-64 h-64 animation-delay-[1s]"></div>
        <div className="ring w-96 h-96 animation-delay-[2s]"></div>
        <div className="ring w-[30rem] h-[30rem] animation-delay-[3s]"></div>
      </div>

      {/* === Main Content === */}
      <div className="container relative z-10 mx-auto px-6 text-center">
        <h1
          className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl 
                     text-white mb-6 leading-[0.9] tracking-tight"
        >
          Find Your{" "}
          <span className="inline-flex items-baseline">
            <span className="logo-glossy-container inline-block align-baseline translate-y-1">
              <img src={flowLogo} alt="FLOW" className="h-10 md:h-14 lg:h-18 w-auto relative z-10" />
            </span>
          </span>
        </h1>

        <p className="mb-8 max-w-xl mx-auto text-lg md:text-xl leading-relaxed text-white/70 font-sans">
          Transform your relationship with movement — one spin at a time.
        </p>

        {/* === CTA Buttons === */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="flow" size="lg" className="group">
            Book a Workshop
            <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
          </Button>

          <Button variant="outline" size="lg" className="group border-white/20 text-white hover:bg-white/10">
            <Calendar className="mr-2" />
            Schedule 1-on-1
          </Button>
        </div>

        <p className="mt-10 text-sm text-white/40 font-sans">
          Teaching in Berlin & Delhi • Online sessions available
        </p>
      </div>
    </section>
  );
};
