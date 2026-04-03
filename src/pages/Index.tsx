import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, Sparkles, Calendar, Star, Quote, Mail, MapPin, Instagram, Send, Clock, Globe } from "lucide-react";
import FlowLogo from "@/components/FlowLogo";
import vanshikaPortrait from "@/assets/vanshika-portrait.png";
import hoopVideo from "@/assets/fyf-hoop-video.mov";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { VideoSection } from "@/components/VideoSection";

/* ── Scroll-reveal hook (for lower sections) ── */
const useScrollReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
};

const RevealSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useScrollReveal();
  return <div ref={ref} className={`scroll-reveal ${className}`}>{children}</div>;
};

/* ── Motion text component for section headers ── */
const AnimatedHeading = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ── Instagram embed ── */
const InstagramEmbed = ({ url, title }: { url: string; title: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if ((window as any).instgrm) (window as any).instgrm.Embeds.process();
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="font-heading font-semibold text-lg text-foreground text-center px-4">{title}</h3>
      <div ref={containerRef} className="w-full max-w-[340px] mx-auto instagram-embed-container">
        <blockquote
          className="instagram-media"
          data-instgrm-captioned
          data-instgrm-permalink={url}
          data-instgrm-version="14"
          style={{ background: "transparent", border: 0, borderRadius: "12px", margin: "0 auto", maxWidth: "340px", minWidth: "280px", padding: 0, width: "100%" }}
        >
          <div style={{ padding: "16px" }}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
              View this post on Instagram
            </a>
          </div>
        </blockquote>
      </div>
    </div>
  );
};

/* ── Data ── */
const testimonials = [
  { name: "Sarah M.", location: "Berlin", session: "Flow Foundations", text: "I was so nervous to try hooping, but now I flow freely and feel so much more confident in my body!", rating: 5 },
  { name: "Ahmed K.", location: "Delhi", session: "Private 1-on-1", text: "I went from dropping the hoop every few seconds to creating my own flow sequences!", rating: 5 },
  { name: "Lisa T.", location: "Online", session: "Tricks & Transitions", text: "I've discovered a playful side of myself I didn't know existed.", rating: 5 },
  { name: "Maya P.", location: "Berlin", session: "Kids Flow", text: "My daughter loves these classes! She's become so much more coordinated and confident.", rating: 5 },
];

const instagramReels = [
  { url: "https://www.instagram.com/reel/DNgMvyVNx8E/", title: "Explore body & emotions through movement" },
  { url: "https://www.instagram.com/reel/DG8mepXNiVy/", title: "Body awareness & alignment through flow" },
  { url: "https://www.instagram.com/reel/C-BZfEStyTU/", title: "Finding rhythm in the spin" },
];

const videoSections = [
  { word: "movement", videoUrl: hoopVideo },
  { word: "yoga", videoUrl: "https://videos.pexels.com/video-files/4057411/4057411-uhd_2560_1440_24fps.mp4" },
  { word: "hoop", videoUrl: "https://videos.pexels.com/video-files/5319460/5319460-uhd_2560_1440_30fps.mp4" },
  { word: "breathe", videoUrl: "https://videos.pexels.com/video-files/3196269/3196269-uhd_2560_1440_25fps.mp4" },
];

const Index = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    if (!(window as any).instgrm) {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
      script.onload = () => (window as any).instgrm?.Embeds?.process();
    } else {
      (window as any).instgrm.Embeds.process();
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* ═══════ CINEMATIC VIDEO SECTIONS ═══════ */}
      {videoSections.map((section, i) => (
        <VideoSection
          key={section.word}
          word={section.word}
          videoUrl={section.videoUrl}
          index={i}
        />
      ))}

      {/* ═══════ "be." — MINIMAL TEXT SECTION ═══════ */}
      <section className="relative w-full h-screen flex items-center justify-center bg-background">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-extralight text-[18vw] md:text-[14vw] lg:text-[12vw] leading-none tracking-[-0.04em] text-foreground select-none"
        >
          be.
        </motion.span>
      </section>

      {/* ═══════ FIND YOUR FLOW — TRANSITION ═══════ */}
      <section className="py-32 md:py-40 bg-hero-gradient relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-6 text-center">
          <AnimatedHeading>
            <h1 className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-[0.9] tracking-tight flex flex-wrap items-center justify-center gap-x-4">
              Find Your <FlowLogo height={72} className="inline-block md:hidden" /><FlowLogo height={96} className="hidden md:inline-block lg:hidden" /><FlowLogo height={120} className="hidden lg:inline-block" />
            </h1>
          </AnimatedHeading>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-xl mx-auto text-lg md:text-xl leading-relaxed text-white/70 font-sans"
          >
            Transform your relationship with movement — one spin at a time.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="flow" size="lg" className="group" onClick={() => document.getElementById('book-a-session')?.scrollIntoView({ behavior: 'smooth' })}>
              Book a Workshop <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="group border-white/20 text-white hover:bg-white/10" onClick={() => document.getElementById('book-a-session')?.scrollIntoView({ behavior: 'smooth' })}>
              <Calendar className="mr-2" /> Schedule 1-on-1
            </Button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 text-sm text-white/40 font-sans"
          >
            Teaching in Berlin & Delhi · Online sessions available
          </motion.p>
        </div>
      </section>

      {/* ═══════ WHY FLOW ═══════ */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6 text-center">
          <AnimatedHeading>
            <h2 className="font-heading font-black text-4xl md:text-6xl text-foreground mb-6 tracking-tight">
              Why Choose <span className="text-primary">Flow?</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-16 max-w-2xl mx-auto">
              More than just hula hooping — it's about discovering confidence, creativity, and joy in movement.
            </p>
          </AnimatedHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Heart, title: "Build Confidence", desc: "Transform from \"I could never do that\" to flowing with self-assurance and body positivity." },
              { icon: Users, title: "Safe Community", desc: "Learn in a supportive, non-judgmental environment where every body and every flow is celebrated." },
              { icon: Sparkles, title: "Creative Expression", desc: "Discover your unique style and express yourself through intuitive, flowing movement." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="text-center group p-6"
              >
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500">
                    <Icon className="w-10 h-10 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-4">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ═══════ */}
      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-6">
          <AnimatedHeading>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
              <div className="shrink-0">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg">
                  <img src={vanshikaPortrait} alt="Vanshika — hula hoop flow teacher" className="w-full h-full object-cover object-[42%_30%]" />
                </div>
              </div>
              <div className="text-center md:text-left">
                <h2 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-8 tracking-tight">
                  My <span className="text-primary">Story</span>
                </h2>
                <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
                  <p>I discovered hula hooping in 2016, completely by accident. Like many people, I was intimidated by the hoop at first — it seemed impossible, graceful, and definitely not for me.</p>
                  <p>But something magical happened when I started moving with it. The hoop became my teacher, showing me how to be present, playful, and connected to my body.</p>
                  <p>As a self-taught dancer, I learned there's no "right" way to move. Every body is different, every flow is unique, and that's what makes it beautiful.</p>
                </div>
              </div>
            </div>
          </AnimatedHeading>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto mt-16">
            {[
              { icon: Heart, label: "Intuitive", desc: "Trust your body" },
              { icon: Users, label: "Supportive", desc: "Safe space for all" },
              { icon: Globe, label: "Inclusive", desc: "Every body belongs" },
              { icon: Sparkles, label: "Playful", desc: "Joy in movement" },
            ].map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center p-4 md:p-6 rounded-2xl border border-border bg-background hover:border-primary/30 transition-colors duration-500"
              >
                <Icon className="w-7 h-7 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground text-sm md:text-base">{label}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ INSTAGRAM REELS ═══════ */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6">
          <AnimatedHeading className="text-center mb-16">
            <h2 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-6 tracking-tight">
              Watch the <span className="text-primary">Flow</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See the magic of hula hoop flow in action
            </p>
          </AnimatedHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {instagramReels.map((reel, i) => (
              <motion.div
                key={reel.url}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <InstagramEmbed url={reel.url} title={reel.title} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.open("https://www.instagram.com/vanshikabawa/", "_blank")}
              className="group"
            >
              <Instagram className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Follow @vanshikabawa
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ═══════ CTA BANNER ═══════ */}
      <section className="py-20 md:py-28 bg-hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <AnimatedHeading>
            <div className="max-w-2xl mx-auto">
              <h2 className="font-heading font-black text-4xl md:text-5xl text-white mb-6 tracking-tight">
                Ready to Find Your Flow?
              </h2>
              <p className="text-lg text-white/60 mb-8">
                Join me in Berlin, Delhi, or online. Your movement journey starts with a single spin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="flow" size="lg" className="group" onClick={() => document.getElementById('book-a-session')?.scrollIntoView({ behavior: 'smooth' })}>
                  Book a Workshop <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10" onClick={() => document.getElementById('book-a-session')?.scrollIntoView({ behavior: 'smooth' })}>
                  <Calendar className="mr-2" /> Schedule 1-on-1
                </Button>
              </div>
            </div>
          </AnimatedHeading>
        </div>
      </section>

      {/* ═══════ BOOK A SESSION (Calendly) ═══════ */}
      <section id="book-a-session" className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-6">
          <AnimatedHeading className="text-center mb-12">
            <h2 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-6 tracking-tight">
              Book a <span className="text-primary">Session</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pick a time that works for you — workshops, private sessions, or a free intro call.
            </p>
          </AnimatedHeading>

          <RevealSection>
            <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden border border-border bg-background shadow-glow">
              <iframe
                src="https://calendly.com/vanshikabawa9/30min"
                width="100%"
                height="660"
                frameBorder="0"
                title="Book a session with Find Your Flow"
                className="w-full min-h-[580px] md:min-h-[660px]"
              />
            </div>
            <p className="text-center text-xs text-muted-foreground/50 mt-4">
              Powered by Calendly · You'll receive a confirmation email after booking
            </p>
          </RevealSection>
        </div>
      </section>

      {/* ═══════ WORKSHOPS ═══════ */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6 text-center">
          <AnimatedHeading>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-4 tracking-tight">
              Workshops & <span className="text-primary">Sessions</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
              Find the perfect learning experience for your flow journey
            </p>
          </AnimatedHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: "Flow Foundations", desc: "Perfect for absolute beginners.", duration: "90 min", price: "€35", capacity: "6-8 people" },
              { title: "Tricks & Transitions", desc: "Take your flow to the next level.", duration: "2 hours", price: "€45", capacity: "4-6 people" },
              { title: "Kids Flow", desc: "Playful movement for ages 6-14.", duration: "60 min", price: "€25", capacity: "8-10 kids" },
            ].map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
              >
                <Card className="bg-card border-border hover:border-primary/30 transition-all duration-500 h-full">
                  <CardContent className="p-6 md:p-8 text-center">
                    <h3 className="font-heading font-bold text-xl text-foreground mb-2">{w.title}</h3>
                    <p className="text-muted-foreground text-sm mb-6">{w.desc}</p>
                    <div className="space-y-2 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center justify-center gap-2"><Clock className="w-4 h-4" />{w.duration}</div>
                      <div className="flex items-center justify-center gap-2"><Users className="w-4 h-4" />{w.capacity}</div>
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-4">{w.price}</div>
                    <Button variant="flow" size="sm" className="w-full">Book Now</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Card className="max-w-md mx-auto mt-12 bg-card border-primary/20">
              <CardContent className="p-6 md:p-8 text-center">
                <h3 className="font-heading font-bold text-xl text-foreground mb-2">1-on-1 Private Sessions</h3>
                <p className="text-muted-foreground text-sm mb-4">Personalized coaching tailored to your goals</p>
                <p className="text-sm text-muted-foreground mb-4">In-person (Berlin/Delhi) or Online</p>
                <div className="text-3xl font-bold text-foreground mb-4">€60–80</div>
                <Button variant="flow" size="sm" className="w-full">Schedule Session</Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-6">
          <AnimatedHeading className="text-center mb-16">
            <h2 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-6 tracking-tight">
              Student <span className="text-primary">Stories</span>
            </h2>
            <p className="text-lg text-muted-foreground">Hear from amazing humans who found their flow</p>
          </AnimatedHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.15 }}
              >
                <Card className="bg-background border-border hover:border-primary/20 transition-colors duration-500 h-full">
                  <CardContent className="p-6 md:p-8 relative">
                    <Quote className="w-6 h-6 text-primary/20 absolute top-6 right-6" />
                    <div className="flex gap-1 mb-4">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />
                      ))}
                    </div>
                    <blockquote className="text-foreground mb-5 leading-relaxed italic">"{t.text}"</blockquote>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.location} · {t.session}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-16"
          >
            {[
              { val: "8+", label: "Years Teaching" },
              { val: "500+", label: "Students" },
              { val: "2", label: "Cities" },
              { val: "∞", label: "Flow Possibilities" },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{val}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════ CONTACT ═══════ */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6">
          <AnimatedHeading className="text-center mb-16">
            <h2 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-6 tracking-tight">
              Get in <span className="text-primary">Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground">Ready to start your flow journey? I'd love to hear from you!</p>
          </AnimatedHeading>

          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-card border-border h-full">
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label htmlFor="name" className="text-foreground text-sm">Your Name</Label>
                      <Input id="name" name="name" value={formData.name} onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))} placeholder="Enter your name" required className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-foreground text-sm">Email</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} placeholder="your@email.com" required className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-foreground text-sm">Message</Label>
                      <Textarea id="message" name="message" value={formData.message} onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))} placeholder="Tell me about your interest..." rows={5} required className="mt-1.5 resize-none" />
                    </div>
                    <Button type="submit" variant="flow" size="lg" className="w-full group">
                      Send Message <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="space-y-4"
            >
              {[
                { icon: Mail, title: "Email", text: "hello@findyourflow.com" },
                { icon: MapPin, title: "Berlin", text: "In-person workshops & sessions" },
                { icon: MapPin, title: "Delhi", text: "In-person workshops & sessions" },
                { icon: Globe, title: "Online", text: "Available worldwide" },
                { icon: Instagram, title: "@vanshikabawa", text: "Daily flow inspiration", link: "https://www.instagram.com/vanshikabawa/" },
              ].map(({ icon: Icon, title, text, link }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/20 transition-colors duration-500 cursor-default"
                  onClick={link ? () => window.open(link, "_blank") : undefined}
                  style={link ? { cursor: "pointer" } : {}}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{title}</p>
                    <p className="text-xs text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-muted-foreground mb-4">Hula hoop flow dance · Berlin & Delhi · Since 2016</p>
          <div className="flex justify-center gap-6 mb-6">
            <a href="https://www.instagram.com/vanshikabawa" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:hello@findyourflow.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground/50">© {new Date().getFullYear()} Find Your Flow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
