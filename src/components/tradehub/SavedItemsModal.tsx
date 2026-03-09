import { useState, useEffect } from "react";
import { X, Heart, Package, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface SavedListing {
  id: string;
  listing_id: string;
  listings: {
    id: string;
    title: string;
    price: number;
    image_url: string | null;
    condition: string;
    category: string;
  } | null;
}

interface SavedItemsModalProps {
  open: boolean;
  onClose: () => void;
}

const SavedItemsModal = ({ open, onClose }: SavedItemsModalProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [items, setItems] = useState<SavedListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!open || !user) return;

    const fetchSaved = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("wishlists")
        .select(`
          id,
          listing_id,
          listings (
            id,
            title,
            price,
            image_url,
            condition,
            category
          )
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        toast({ title: "Error loading saved items", variant: "destructive" });
      } else {
        setItems((data as SavedListing[]) ?? []);
      }
      setLoading(false);
    };

    fetchSaved();
  }, [open, user, toast]);

  const removeItem = async (wishlistId: string) => {
    await supabase.from("wishlists").delete().eq("id", wishlistId);
    setItems((prev) => prev.filter((i) => i.id !== wishlistId));
    toast({ title: "Item removed from saved" });
  };

  const formatPrice = (price: number) =>
    `RWF ${price.toLocaleString("en-RW", { minimumFractionDigits: 0 })}`;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            Saved Items
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto pr-2">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 gap-3">
              <Package className="w-12 h-12 text-muted-foreground/30" />
              <p className="text-muted-foreground text-sm">No saved items yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl"
                  >
                    <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                      {item.listings?.image_url ? (
                        <img
                          src={item.listings.image_url}
                          alt={item.listings.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-6 h-6 text-muted-foreground/30" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{item.listings?.title ?? "Unknown"}</p>
                      <p className="text-primary font-bold text-sm">
                        {item.listings ? formatPrice(item.listings.price) : "N/A"}
                      </p>
                      <p className="text-xs text-muted-foreground">{item.listings?.condition}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SavedItemsModal;
