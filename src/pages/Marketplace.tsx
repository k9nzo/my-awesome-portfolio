import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Search, ShoppingCart, Star, MessageSquare,
  Shield, TrendingUp, Plus, Heart, LogIn,
  Loader2, Package, X, User
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import AuthModal from "@/components/tradehub/AuthModal";
import SellItemModal from "@/components/tradehub/SellItemModal";
import ProfileMenu from "@/components/tradehub/ProfileMenu";
import ChatModal from "@/components/tradehub/ChatModal";
import DarkModeToggle from "@/components/DarkModeToggle";
import { useToast } from "@/hooks/use-toast";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const CATEGORIES = ["All", "Electronics", "Fashion", "Home", "Sports", "Books", "Vehicles", "Other"];

const features = [
  { icon: Shield, title: "Secure Payments", desc: "Escrow-protected transactions keep both buyer and seller safe." },
  { icon: MessageSquare, title: "In-App Chat", desc: "Negotiate and communicate directly with buyers or sellers." },
  { icon: Star, title: "Verified Sellers", desc: "Trust ratings and verification badges for reliable trading." },
  { icon: TrendingUp, title: "Price Insights", desc: "Smart pricing suggestions based on market trends." },
];

interface Listing {
  id: string;
  title: string;
  price: number;
  category: string;
  condition: string;
  image_url: string | null;
  description?: string | null;
  status: string;
  user_id: string;
  created_at: string;
  profiles?: { display_name: string | null } | null;
}

const Marketplace = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [listings, setListings] = useState<Listing[]>([]);
  const [loadingListings, setLoadingListings] = useState(true);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
  const [authOpen, setAuthOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatConversationId, setChatConversationId] = useState<string | null>(null);
  const [chatSellerName, setChatSellerName] = useState("");
  const [chatListingTitle, setChatListingTitle] = useState("");

  const handleChatWithSeller = async (listing: Listing) => {
    if (!user) {
      setAuthOpen(true);
      return;
    }
    if (user.id === listing.user_id) {
      toast({ title: "You can't chat with yourself", variant: "destructive" });
      return;
    }

    // Check for existing conversation
    const { data: existing } = await supabase
      .from("conversations")
      .select("id")
      .eq("listing_id", listing.id)
      .eq("buyer_id", user.id)
      .eq("seller_id", listing.user_id)
      .maybeSingle();

    let convId = existing?.id;

    if (!convId) {
      const { data: newConv, error } = await supabase
        .from("conversations")
        .insert({ listing_id: listing.id, buyer_id: user.id, seller_id: listing.user_id })
        .select("id")
        .single();

      if (error) {
        toast({ title: "Could not start conversation", variant: "destructive" });
        return;
      }
      convId = newConv.id;
    }

    setChatConversationId(convId);
    setChatSellerName(listing.profiles?.display_name ?? "Seller");
    setChatListingTitle(listing.title);
    setChatOpen(true);
  };

  const fetchListings = useCallback(async () => {
    setLoadingListings(true);
    let query = supabase
      .from("listings")
      .select("id, title, price, category, condition, image_url, description, status, user_id, created_at")
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (activeCategory !== "All") query = query.eq("category", activeCategory);
    if (searchQuery.trim()) query = query.ilike("title", `%${searchQuery.trim()}%`);

    const { data, error } = await query;
    if (error) {
      toast({ title: "Error loading listings", description: error.message, variant: "destructive" });
      setLoadingListings(false);
      return;
    }

    const rawListings = (data ?? []) as Omit<Listing, "profiles">[];

    const uniqueUserIds = [...new Set(rawListings.map((l) => l.user_id))];
    let profileMap: Record<string, string | null> = {};
    if (uniqueUserIds.length > 0) {
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id, display_name")
        .in("id", uniqueUserIds);
      (profiles ?? []).forEach((p) => { profileMap[p.id] = p.display_name; });
    }

    setListings(
      rawListings.map((l) => ({
        ...l,
        profiles: { display_name: profileMap[l.user_id] ?? null },
      }))
    );
    setLoadingListings(false);
  }, [activeCategory, searchQuery, toast]);

  const fetchWishlist = useCallback(async () => {
    if (!user) return setWishlistIds(new Set());
    const { data } = await supabase
      .from("wishlists")
      .select("listing_id")
      .eq("user_id", user.id);
    setWishlistIds(new Set((data ?? []).map((w) => w.listing_id)));
  }, [user]);

  useEffect(() => { fetchListings(); }, [fetchListings]);
  useEffect(() => { fetchWishlist(); }, [fetchWishlist]);

  const toggleWishlist = async (e: React.MouseEvent, listingId: string) => {
    e.stopPropagation();
    if (!user) { setAuthOpen(true); return; }
    const isWishlisted = wishlistIds.has(listingId);
    if (isWishlisted) {
      await supabase.from("wishlists").delete().eq("user_id", user.id).eq("listing_id", listingId);
      setWishlistIds((prev) => { const n = new Set(prev); n.delete(listingId); return n; });
    } else {
      await supabase.from("wishlists").insert({ user_id: user.id, listing_id: listingId });
      setWishlistIds((prev) => new Set(prev).add(listingId));
    }
  };

  const handleSellClick = () => {
    if (!user) { setAuthOpen(true); return; }
    setSellOpen(true);
  };

  const formatPrice = (price: number) =>
    `RWF ${price.toLocaleString("en-RW", { minimumFractionDigits: 0 })}`;

  const isOwnSelected = selectedListing ? user?.id === selectedListing.user_id : false;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background effects */}
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} className="fixed top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/[0.06] blur-[120px] pointer-events-none" />
      <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }} className="fixed bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-accent/[0.05] blur-[100px] pointer-events-none" />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">Back</span>
          </Link>
          <h1 className="font-display font-bold text-base sm:text-lg">TradeHub</h1>
          <div className="flex items-center gap-1.5 sm:gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={handleSellClick}
              className="bg-primary text-primary-foreground px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2"
            >
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Sell</span>
              <span className="hidden sm:inline"> Item</span>
            </motion.button>
            {user ? (
              <ProfileMenu />
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => setAuthOpen(true)}
                className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Sign In</span>
              </motion.button>
            )}
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="px-4 sm:px-6 md:px-16 lg:px-24 py-10 sm:py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-primary font-display text-xs sm:text-sm font-medium tracking-widest uppercase mb-2 sm:mb-3 block">Buy & Sell Locally</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6">
              Your Neighborhood<br /><span className="text-gradient">Marketplace</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-lg mb-6 sm:mb-8 px-2">
              List anything you want to sell, discover amazing deals from people nearby, and trade securely — all in one place.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-2xl mx-auto relative mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-card border border-border rounded-2xl pl-12 pr-6 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
            />
          </motion.div>

          {/* Categories */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-16 px-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-card border border-border text-muted-foreground hover:border-primary/30"}`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Listings Grid */}
          {loadingListings ? (
            <div className="flex flex-col items-center justify-center py-24 gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-muted-foreground text-sm">Loading listings…</p>
            </div>
          ) : listings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                <Package className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="font-display text-lg font-semibold">No listings found</p>
              <p className="text-muted-foreground text-sm">
                {searchQuery ? "Try a different search term." : "Be the first to list an item!"}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={handleSellClick}
                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 mt-2"
              >
                <Plus className="w-4 h-4" /> Sell Something
              </motion.button>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((item, i) => {
                const isWishlisted = wishlistIds.has(item.id);
                const isOwn = user?.id === item.user_id;
                return (
                  <motion.div
                    key={item.id} custom={i}
                    initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                    onClick={() => setSelectedListing(item)}
                    className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 cursor-pointer"
                  >
                    <div className="relative overflow-hidden h-48 bg-muted">
                      {item.image_url ? (
                        <motion.img
                          src={item.image_url} alt={item.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.08 }} transition={{ duration: 0.6 }} loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-12 h-12 text-muted-foreground/30" />
                        </div>
                      )}
                      <div className="absolute top-3 left-3 bg-card/90 backdrop-blur-sm text-xs px-3 py-1 rounded-full border border-border">
                        {item.condition}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}
                        onClick={(e) => toggleWishlist(e, item.id)}
                        className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm p-2 rounded-full border border-border"
                      >
                        <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                      </motion.button>
                      {isOwn && (
                        <div className="absolute bottom-3 left-3 bg-primary/90 text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                          Your listing
                        </div>
                      )}
                    </div>
                    <div className="p-5 text-left">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-display font-semibold leading-tight">{item.title}</h3>
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full whitespace-nowrap">{item.category}</span>
                      </div>
                      <p className="text-primary font-bold text-lg mb-3">{formatPrice(item.price)}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          by {item.profiles?.display_name ?? "Unknown"}
                        </span>
                        <span className="text-xs text-muted-foreground/50 italic">Tap to view →</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        {/* Features */}
        <section className="px-4 sm:px-6 md:px-16 lg:px-24 py-12 sm:py-20">
          <div className="max-w-5xl mx-auto">
            <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-display text-xl sm:text-2xl md:text-4xl font-bold text-center mb-8 sm:mb-14">
              Why <span className="text-gradient">TradeHub</span>?
            </motion.h3>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {features.map((f, i) => (
                <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 transition-all">
                  <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <f.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-display font-semibold mb-2">{f.title}</h4>
                  <p className="text-muted-foreground text-sm">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* Footer */}
        <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 lg:px-24 py-8 sm:py-12">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold text-foreground">Trade<span className="text-primary">Hub</span></span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
                <span>© {new Date().getFullYear()} TradeHub. All rights reserved.</span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-primary" />
                  Patent Pending — Unauthorized reproduction or duplication of this platform is strictly prohibited.
                </span>
              </div>
            </div>
            <p className="text-center text-[10px] sm:text-xs text-muted-foreground/60 mt-4">
              This website, its design, features, and underlying technology are proprietary. Any unauthorized copying, redistribution, or reproduction in whole or in part is a violation of applicable intellectual property laws.
            </p>
          </div>
        </footer>
      </main>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedListing && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedListing(null)}
              className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md"
            />

            {/* Detail Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 50 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="pointer-events-auto bg-card border border-border rounded-2xl sm:rounded-3xl overflow-hidden w-full max-w-2xl shadow-2xl shadow-black/50 max-h-[90vh] overflow-y-auto mx-2 sm:mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image */}
                <div className="relative h-48 sm:h-72 md:h-96 bg-muted flex-shrink-0">
                  {selectedListing.image_url ? (
                    <img
                      src={selectedListing.image_url}
                      alt={selectedListing.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                      <Package className="w-24 h-24 text-muted-foreground/20" />
                      <span className="text-muted-foreground/40 text-sm">No image</span>
                    </div>
                  )}
                  {/* Close */}
                  <button
                    onClick={() => setSelectedListing(null)}
                    className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm p-2 rounded-full border border-border hover:bg-background transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {/* Badges */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <span className="bg-card/90 backdrop-blur-sm text-xs px-3 py-1.5 rounded-full border border-border font-medium">
                      {selectedListing.condition}
                    </span>
                    <span className="bg-card/90 backdrop-blur-sm text-xs px-3 py-1.5 rounded-full border border-border font-medium">
                      {selectedListing.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 md:p-8">
                  {/* Title & Price + Chat button row */}
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
                    <div className="flex-1 min-w-0">
                      <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold leading-tight truncate">
                        {selectedListing.title}
                      </h2>
                      <p className="text-primary font-bold text-lg sm:text-2xl mt-1">
                        {formatPrice(selectedListing.price)}
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleChatWithSeller(selectedListing)}
                      className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-primary-foreground text-xs font-medium bg-primary hover:bg-primary/90 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Chat with Owner</span>
                      <span className="sm:hidden">Chat Owner</span>
                    </motion.button>
                  </div>

                  {selectedListing.description && (
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 p-4 bg-muted/40 rounded-xl border border-border/50">
                      {selectedListing.description}
                    </p>
                  )}

                  {/* Seller info */}
                  <div className="flex items-center gap-3 mb-6 p-4 bg-muted/50 rounded-2xl border border-border/50">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Listed by</p>
                      <p className="font-semibold text-sm">
                        {selectedListing.profiles?.display_name ?? "Unknown Seller"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Modals */}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <SellItemModal
        open={sellOpen}
        onClose={() => setSellOpen(false)}
        onSuccess={fetchListings}
      />
      {chatConversationId && (
        <ChatModal
          open={chatOpen}
          onClose={() => { setChatOpen(false); setChatConversationId(null); }}
          conversationId={chatConversationId}
          otherUserName={chatSellerName}
          listingTitle={chatListingTitle}
        />
      )}
    </div>
  );
};

export default Marketplace;
