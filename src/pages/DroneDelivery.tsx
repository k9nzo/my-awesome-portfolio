import { motion } from "framer-motion";
import { MapPin, Package, Clock, Zap, ArrowRight, Phone, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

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
];

const steps = [
  { step: "01", title: "Browse & Order", desc: "Pick items from your favorite local stores." },
  { step: "02", title: "Drone Dispatched", desc: "A drone is assigned and loaded within minutes." },
  { step: "03", title: "Track Live", desc: "Watch your drone fly to you on a real-time map." },
  { step: "04", title: "Receive & Enjoy", desc: "Your package lands safely at your location." },
];

const DroneDelivery = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-muted-foreground text-sm hover:text-foreground transition-colors font-body">
            ← Back to Portfolio
          </Link>
          <span className="font-display font-bold text-lg">
            Kigali<span className="text-primary">Drone</span>
          </span>
          <a
            href="#order"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-display font-medium hover:opacity-90 transition-opacity"
          >
            Order Now
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 md:px-16 lg:px-24 min-h-[90vh] flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-accent/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-primary/10 text-primary font-display text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              🚁 Now delivering across Kigali
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
              Get anything delivered by{" "}
              <span className="text-gradient">drone</span> in minutes
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl font-body mb-8 max-w-lg">
              Order everyday items from local shops and watch them fly to your doorstep. Fast, affordable, and eco-friendly delivery across all of Kigali.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#order"
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-display font-semibold text-base flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
              >
                Start Ordering <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="border border-border px-8 py-3.5 rounded-full font-display font-medium text-base hover:bg-secondary transition-colors"
              >
                How It Works
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop"
              alt="Drone delivering package over Kigali"
              className="rounded-2xl shadow-2xl shadow-primary/10 border border-border"
            />
            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm">Avg. Delivery</p>
                  <p className="text-primary font-display font-bold text-lg">12 min</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 md:px-16 lg:px-24 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center mb-16"
          >
            Why <span className="text-gradient">KigaliDrone</span>?
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-base mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm font-body">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center mb-16"
          >
            How It <span className="text-gradient">Works</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <span className="font-display text-4xl font-bold text-primary/20">{s.step}</span>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-1">{s.title}</h3>
                  <p className="text-muted-foreground text-sm font-body">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Order */}
      <section id="order" className="py-24 px-6 md:px-16 lg:px-24 bg-secondary/30">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Ready to <span className="text-gradient">fly</span>?
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-8">
              Download the app or call us to place your first drone delivery order today. Available across all of Kigali.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+250780000000"
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-display font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
              >
                <Phone className="w-4 h-4" /> Call to Order
              </a>
              <a
                href="https://wa.me/250780000000"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border px-8 py-3.5 rounded-full font-display font-medium hover:bg-secondary transition-colors"
              >
                Order via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border text-center">
        <p className="text-muted-foreground text-sm font-body">
          © 2026 KigaliDrone. A concept project by{" "}
          <Link to="/" className="text-primary hover:underline">
            Portfolio
          </Link>
          .
        </p>
      </footer>
    </div>
  );
};

export default DroneDelivery;
