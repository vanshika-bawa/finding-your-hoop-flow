import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { ClassCards } from "@/components/ClassCards";
import { Footer } from "@/components/Footer";
import { NewYearOffer } from "@/components/NewYearOffer";
import { NEW_YEAR_OFFER, bookingPath } from "@/lib/booking";
import heroPoster from "@/assets/hero-hoop.jpg";
import heroVideo from "@/assets/hero-hoop.mp4";
import heroVideoPhone from "@/assets/hero-hoop-phone.mp4";
import vanshikaPortrait from "@/assets/vanshika-portrait.jpg";

const heroWords = ["move.", "yoga.", "hoop.", "flow."];

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navigation />

    <main>
      <section className="relative bg-black pt-[72px] md:pt-0 md:min-h-[100svh] md:flex md:items-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroPoster}
          aria-hidden="true"
          className="block w-full aspect-video object-cover md:absolute md:inset-0 md:h-full md:aspect-auto"
        >
          {/* Phones show the whole wide picture above the text, so a smaller file is sharp enough. */}
          <source src={heroVideoPhone} type="video/mp4" media="(max-width: 767px)" />
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/40" />

        <div className="container relative z-10 mx-auto px-6 pt-6 pb-12 md:pt-28 md:pb-16">
          <Link
            to="/"
            state={{ scrollTo: "offer" }}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 mb-6 hover:opacity-90 transition-opacity"
          >
            <Sparkles className="w-4 h-4" /> New Year offer: 4 classes for {NEW_YEAR_OFFER.price}
          </Link>
          <h1 className="font-heading font-extralight text-white text-6xl md:text-8xl leading-[0.95] tracking-tight mb-6">
            {heroWords.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`inline-block mr-4 ${word === "flow." ? "text-primary font-extrabold" : ""}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-lg mb-8">
            Hula hoop and yoga classes in Berlin, Delhi and online. Beginners welcome, hoops provided.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="flow" size="lg" className="group" asChild>
              <Link to={bookingPath()}>
                Book a Class <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white" asChild>
              <Link to="/" state={{ scrollTo: "classes" }}>See classes and prices</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="offer" className="py-16 md:py-24 bg-card scroll-mt-16">
        <div className="container mx-auto px-6">
          <NewYearOffer />
        </div>
      </section>

      <section id="classes" className="py-16 md:py-24 scroll-mt-16">
        <div className="container mx-auto px-6">
          <h2 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-10 tracking-tight text-center">
            Pick your <span className="text-primary">class</span>
          </h2>
          <ClassCards />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <img
              src={vanshikaPortrait}
              alt="Vanshika, hula hoop flow teacher"
              loading="lazy"
              className="w-40 h-40 shrink-0 rounded-full object-cover object-[42%_30%] border-4 border-primary/30"
            />
            <div className="text-center md:text-left">
              <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4 tracking-tight">Hi, I'm Vanshika</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                I picked up a hoop by accident in 2016 and have been teaching ever since. There's no "right" way to move,
                so come as you are.
              </p>
              <Link to="/about" className="text-primary font-medium hover:underline">Read my story</Link>
            </div>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default Index;
