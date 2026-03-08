import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, ShoppingCart, Tag, Star, MessageSquare, Shield, TrendingUp, Plus, Heart } from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } }),
};

const categories = ["All", "Electronics", "Fashion", "Home", "Sports", "Books", "Vehicles"];

const listings = [
  { id: 1, title: "MacBook Pro 2023", price: "RWF 850,000", seller: "Jean P.", rating: 4.8, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop", category: "Electronics", condition: "Like New" },
  { id: 2, title: "Nike Air Max 90", price: "RWF 45,000", seller: "Aline M.", rating: 4.5, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop", category: "Fashion", condition: "New" },
  { id: 3, title: "Mountain Bike", price: "RWF 120,000", seller: "Eric K.", rating: 4.9, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop", category: "Sports", condition: "Good" },
  { id: 4, title: "Samsung 4K TV 55\"", price: "RWF 320,000", seller: "Grace N.", rating: 4.7, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop", category: "Electronics", condition: "Like New" },
  { id: 5, title: "Leather Sofa Set", price: "RWF 280,000", seller: "David R.", rating: 4.6, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop", category: "Home", condition: "Good" },
  { id: 6, title: "iPhone 14 Pro", price: "RWF 650,000", seller: "Marie C.", rating: 4.9, image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400&h=300&fit=crop", category: "Electronics", condition: "Like New" },
];

const features = [
  { icon: Shield, title: "Secure Payments", desc: "Escrow-protected transactions keep both buyer and seller safe." },
  { icon: MessageSquare, title: "In-App Chat", desc: "Negotiate and communicate directly with buyers or sellers." },
  { icon: Star, title: "Verified Sellers", desc: "Trust ratings and verification badges for reliable trading." },
  { icon: TrendingUp, title: "Price Insights", desc: "Smart pricing suggestions based on market trends." },
];

const Marketplace = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? listings : listings.filter(l => l.category === activeCategory);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background effects */}
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} className="fixed top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/[0.06] blur-[120px] pointer-events-none" />
      <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }} className="fixed bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-accent/[0.05] blur-[100px] pointer-events-none" />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="font-display font-bold text-lg">TradeHub</h1>
          <div className="flex items-center gap-3">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
              <Plus className="w-4 h-4" /> Sell Item
            </motion.button>
            <ShoppingCart className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="px-6 md:px-16 lg:px-24 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-primary font-display text-sm font-medium tracking-widest uppercase mb-3 block">Buy & Sell Locally</span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Your Neighborhood<br /><span className="text-gradient">Marketplace</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg mb-8">
              List anything you want to sell, discover amazing deals from people nearby, and trade securely — all in one place.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-2xl mx-auto relative mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input type="text" placeholder="Search for items..." className="w-full bg-card border border-border rounded-2xl pl-12 pr-6 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all" />
          </motion.div>

          {/* Categories */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-card border border-border text-muted-foreground hover:border-primary/30"}`}>
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Listings Grid */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <motion.div key={item.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
                <div className="relative overflow-hidden h-48">
                  <motion.img src={item.image} alt={item.title} className="w-full h-full object-cover" whileHover={{ scale: 1.08 }} transition={{ duration: 0.6 }} loading="lazy" />
                  <div className="absolute top-3 left-3 bg-card/90 backdrop-blur-sm text-xs px-3 py-1 rounded-full border border-border">{item.condition}</div>
                  <motion.button whileHover={{ scale: 1.2 }} className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm p-2 rounded-full border border-border">
                    <Heart className="w-4 h-4 text-muted-foreground" />
                  </motion.button>
                </div>
                <div className="p-5 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display font-semibold">{item.title}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground"><Star className="w-3 h-3 fill-primary text-primary" />{item.rating}</div>
                  </div>
                  <p className="text-primary font-bold text-lg mb-2">{item.price}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">by {item.seller}</span>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-primary text-primary-foreground text-xs px-4 py-1.5 rounded-full font-medium">Buy Now</motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="px-6 md:px-16 lg:px-24 py-20">
          <div className="max-w-5xl mx-auto">
            <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-display text-2xl md:text-4xl font-bold text-center mb-14">
              Why <span className="text-gradient">TradeHub</span>?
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

export default Marketplace;
