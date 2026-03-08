import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Package, Clock, Zap, ArrowRight, Phone, ChevronDown, ArrowUpRight, Shield, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import logoKC from "@/assets/logo-kc.png";

const features = [
  {
    icon: Package,
    title: "Order Anything",
    description: "From groceries to electronics — browse local shops and place your order in seconds.",
  },
  {
    icon: Zap,
    title: "Drone-Fast Delivery",
    description: "Skip the traffic. Your items fly straight to your doorstep via autonomous drones.",
  },
  {
    icon: Clock,
    title: "Under 15 Minutes",
    description: "Most deliveries across Kigali arrive in under 15 minutes, guaranteed.",
  },
  {
    icon: MapPin,
    title: "All of Kigali",
    description: "Full coverage across all districts — Nyarugenge, Kicukiro, and Gasabo.",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Advanced collision avoidance and secure drop-off systems protect every package.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Zero emissions. Our electric drones are better for Kigali and the planet.",
  },
];

const steps = [
  { step: "01", title: "Browse & Order", desc: "Pick items from your favorite local stores." },
  { step: "02", title: "Drone Dispatched", desc: "A drone is assigned and loaded within minutes." },
  { step: "03", title: "Track Live", desc: "Watch your drone fly to you on a real-time map." },
  { step: "04", title: "Receive & Enjoy", desc: "Your package lands safely at your location." },
];

const stats = [
  { value: "12min", label: "Avg. Delivery" },
  { value: "50K+", label: "Deliveries Made" },
  { value: "99.8%", label: "Success Rate" },
  { value: "24/7", label: "Available" },
];

const DroneDelivery = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Dot grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(220 20% 10%) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Nav */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-border"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <motion.img whileHover={{ scale: 1.1 }} src={logoKC} alt="KC Logo" className="w-7 h-7 object-contain" />
            <span className="text-muted-foreground text-sm font-body">Portfolio</span>
          </Link>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-display font-bold text-lg"
          >
            Kigali<span className="text-gradient">Drone</span>
          </motion.span>
          <motion.a
            href="#order"
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-display font-medium hover:shadow-lg hover:shadow-primary/20 transition-shadow"
          >
            Order Now
          </motion.a>
        </div>
      </motion.nav>

      {/* Hero */}
      <section ref={heroRef} className="relative pt-32 pb-24 px-6 md:px-16 lg:px-24 min-h-[90vh] flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute top-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            className="absolute bottom-10 left-10 w-72 h-72 bg-accent/5 rounded-full blur-[100px]"
          />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-primary/10 text-primary font-display text-sm font-medium px-4 py-1.5 rounded-full mb-6"
            >
              🚁 Now delivering across Kigali
            </motion.span>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
              Get anything delivered by{" "}
              <span className="text-gradient">drone</span> in minutes
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl font-body mb-8 max-w-lg">
              Order everyday items from local shops and watch them fly to your doorstep. Fast, affordable, and eco-friendly delivery across all of Kigali.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#order"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-display font-semibold text-base flex items-center gap-2 hover:shadow-xl hover:shadow-primary/25 transition-shadow"
              >
                Start Ordering <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#how-it-works"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="border border-border px-8 py-3.5 rounded-xl font-display font-medium text-base hover:bg-secondary transition-colors"
              >
                How It Works
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop"
              alt="Drone delivering package over Kigali"
              className="rounded-2xl shadow-2xl shadow-primary/10 border border-border"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm">Avg. Delivery</p>
                  <p className="text-primary font-display font-bold text-lg">12 min</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -top-3 -right-3 bg-card border border-border rounded-xl p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="font-display text-xs font-medium">Live Tracking</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6 md:px-16 lg:px-24 border-y border-border bg-secondary/20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-3xl md:text-4xl font-bold text-primary">{s.value}</p>
              <p className="text-muted-foreground text-sm font-body mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-28 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-display text-sm font-medium tracking-widest uppercase mb-3 block">Features</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-16">
              Why <span className="text-gradient">KigaliDrone</span>?
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all group"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                >
                  <f.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="font-display font-semibold text-base mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm font-body">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-28 px-6 md:px-16 lg:px-24 bg-secondary/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-display text-sm font-medium tracking-widest uppercase mb-3 block">Process</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-16">
              How It <span className="text-gradient">Works</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ x: 4 }}
                className="flex gap-5 group"
              >
                <span className="font-display text-5xl font-bold text-primary/15 group-hover:text-primary/30 transition-colors">{s.step}</span>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="order" className="py-28 px-6 md:px-16 lg:px-24 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Ready to <span className="text-gradient">fly</span>?
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-10">
              Download the app or call us to place your first drone delivery order today. Available across all of Kigali.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="tel:+250780000000"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-display font-semibold flex items-center gap-2 hover:shadow-xl hover:shadow-primary/25 transition-shadow"
              >
                <Phone className="w-4 h-4" /> Call to Order
              </motion.a>
              <motion.a
                href="https://wa.me/250780000000"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="border border-border px-8 py-3.5 rounded-xl font-display font-medium hover:bg-secondary transition-colors"
              >
                Order via WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm font-body">
            © 2026 KigaliDrone. A concept project by Kalisa Ngabo Clay.
          </p>
          <Link to="/" className="text-sm text-primary hover:underline font-body flex items-center gap-1">
            View Portfolio <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default DroneDelivery;
