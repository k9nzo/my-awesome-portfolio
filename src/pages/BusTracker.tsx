import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Bus, Clock, Bell, Navigation, Route, Users, Zap, ChevronRight } from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } }),
};

const busRoutes = [
  { id: "101", name: "Nyabugogo → Kimironko", status: "On Time", eta: "3 min", passengers: 32, color: "bg-emerald-500" },
  { id: "102", name: "Downtown → Kicukiro", status: "Delayed", eta: "8 min", passengers: 45, color: "bg-amber-500" },
  { id: "103", name: "Remera → Nyamirambo", status: "On Time", eta: "5 min", passengers: 28, color: "bg-emerald-500" },
  { id: "104", name: "Kimisagara → Airport", status: "On Time", eta: "2 min", passengers: 18, color: "bg-emerald-500" },
  { id: "105", name: "Gikondo → Kacyiru", status: "Delayed", eta: "12 min", passengers: 40, color: "bg-amber-500" },
];

const features = [
  { icon: MapPin, title: "Live GPS Tracking", desc: "See every bus moving in real-time on an interactive map." },
  { icon: Clock, title: "Accurate ETAs", desc: "Know exactly when your bus arrives at your stop." },
  { icon: Bell, title: "Smart Alerts", desc: "Get notified when your bus is approaching your stop." },
  { icon: Route, title: "Route Planning", desc: "Find the fastest route with transfers and walking directions." },
];

const BusTracker = () => {
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} className="fixed top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-primary/[0.06] blur-[120px] pointer-events-none" />
      <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }} className="fixed bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-accent/[0.05] blur-[100px] pointer-events-none" />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="font-display font-bold text-lg flex items-center gap-2"><Bus className="w-5 h-5 text-primary" /> Kigali Bus Tracker</h1>
          <Bell className="w-5 h-5 text-muted-foreground" />
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="px-6 md:px-16 lg:px-24 py-16 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-primary font-display text-sm font-medium tracking-widest uppercase mb-3 block">Real-Time Public Transport</span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Never Miss<br /><span className="text-gradient">Your Bus</span> Again
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg mb-10">
              Track every bus in Kigali live on the map. Get real-time ETAs, route info, and smart notifications right to your phone.
            </p>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-5xl mx-auto mb-16">
            <div className="relative bg-card border border-border rounded-3xl overflow-hidden h-[400px] md:h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=600&fit=crop" alt="Map of Kigali" className="w-full h-full object-cover opacity-40" />
              {/* Simulated bus markers */}
              {[
                { top: "25%", left: "35%", route: "101" },
                { top: "45%", left: "55%", route: "102" },
                { top: "60%", left: "30%", route: "103" },
                { top: "35%", left: "70%", route: "104" },
                { top: "70%", left: "60%", route: "105" },
              ].map((bus, i) => (
                <motion.div
                  key={bus.route}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                  className="absolute cursor-pointer"
                  style={{ top: bus.top, left: bus.left }}
                  onClick={() => setSelectedRoute(bus.route)}
                >
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }} className={`bg-primary text-primary-foreground px-3 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-primary/30 flex items-center gap-1 ${selectedRoute === bus.route ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}>
                    <Bus className="w-3 h-3" /> {bus.route}
                  </motion.div>
                </motion.div>
              ))}
              <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-xl px-4 py-3">
                <p className="text-xs text-muted-foreground">Live tracking</p>
                <p className="text-sm font-semibold flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> 5 buses active</p>
              </div>
            </div>
          </motion.div>

          {/* Live Routes */}
          <div className="max-w-3xl mx-auto">
            <h3 className="font-display text-2xl font-bold mb-6 text-left">Live Routes</h3>
            <div className="space-y-3">
              {busRoutes.map((route, i) => (
                <motion.div key={route.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} onClick={() => setSelectedRoute(route.id)} className={`bg-card border rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all hover:border-primary/30 ${selectedRoute === route.id ? "border-primary shadow-lg shadow-primary/10" : "border-border"}`}>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center">
                      <Bus className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-sm">{route.name}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${route.status === "On Time" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}>{route.status}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" />{route.passengers}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <div>
                      <p className="text-primary font-bold">{route.eta}</p>
                      <p className="text-xs text-muted-foreground">ETA</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="px-6 md:px-16 lg:px-24 py-20">
          <div className="max-w-5xl mx-auto">
            <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-display text-2xl md:text-4xl font-bold text-center mb-14">
              Smart <span className="text-gradient">Commuting</span> Features
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, i) => (
                <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 transition-all">
                  <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"><f.icon className="w-6 h-6 text-primary" /></div>
                  <h4 className="font-display font-semibold mb-2">{f.title}</h4>
                  <p className="text-muted-foreground text-sm">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default BusTracker;
