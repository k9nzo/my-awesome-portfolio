import { useState, useEffect } from "react";
import { MessageSquare, Loader2, ArrowLeft, Package } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import ChatModal from "./ChatModal";

interface Conversation {
  id: string;
  listing_id: string;
  buyer_id: string;
  seller_id: string;
  updated_at: string;
  listing?: {
    title: string;
    image_url: string | null;
  };
  other_user?: {
    display_name: string | null;
  };
  last_message?: string;
  unread_count?: number;
}

interface MessagesModalProps {
  open: boolean;
  onClose: () => void;
}

const MessagesModal = ({ open, onClose }: MessagesModalProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(null);

  useEffect(() => {
    if (!open || !user) return;

    const fetchConversations = async () => {
      setLoading(true);

      const { data: convData, error } = await supabase
        .from("conversations")
        .select("id, listing_id, buyer_id, seller_id, updated_at")
        .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
        .order("updated_at", { ascending: false });

      if (error) {
        toast({ title: "Error loading messages", variant: "destructive" });
        setLoading(false);
        return;
      }

      const convs = convData ?? [];

      // Fetch listing info
      const listingIds = [...new Set(convs.map((c) => c.listing_id))];
      const { data: listings } = await supabase
        .from("listings")
        .select("id, title, image_url")
        .in("id", listingIds);
      const listingMap = new Map((listings ?? []).map((l) => [l.id, l]));

      // Fetch other user profiles
      const otherUserIds = [...new Set(convs.map((c) => (c.buyer_id === user.id ? c.seller_id : c.buyer_id)))];
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id, display_name")
        .in("id", otherUserIds);
      const profileMap = new Map((profiles ?? []).map((p) => [p.id, p]));

      // Fetch last message for each conversation
      const enrichedConvs = await Promise.all(
        convs.map(async (c) => {
          const { data: msgs } = await supabase
            .from("messages")
            .select("content")
            .eq("conversation_id", c.id)
            .order("created_at", { ascending: false })
            .limit(1);

          const { count } = await supabase
            .from("notifications")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id)
            .eq("conversation_id", c.id)
            .eq("is_read", false);

          const otherId = c.buyer_id === user.id ? c.seller_id : c.buyer_id;

          return {
            ...c,
            listing: listingMap.get(c.listing_id),
            other_user: profileMap.get(otherId),
            last_message: msgs?.[0]?.content,
            unread_count: count ?? 0,
          };
        })
      );

      setConversations(enrichedConvs);
      setLoading(false);
    };

    fetchConversations();
  }, [open, user, toast]);

  const handleSelectConv = async (conv: Conversation) => {
    // Mark notifications as read
    if (user && conv.unread_count && conv.unread_count > 0) {
      await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("user_id", user.id)
        .eq("conversation_id", conv.id);

      setConversations((prev) =>
        prev.map((c) => (c.id === conv.id ? { ...c, unread_count: 0 } : c))
      );
    }
    setSelectedConv(conv);
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } else if (days === 1) {
      return "Yesterday";
    } else if (days < 7) {
      return date.toLocaleDateString([], { weekday: "short" });
    }
    return date.toLocaleDateString([], { month: "short", day: "numeric" });
  };

  return (
    <>
      <Dialog open={open && !selectedConv} onOpenChange={(o) => !o && onClose()}>
        <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              Messages
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : conversations.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3">
                <MessageSquare className="w-12 h-12 text-muted-foreground/30" />
                <p className="text-muted-foreground text-sm">No conversations yet</p>
                <p className="text-muted-foreground text-xs text-center">
                  Start a chat by clicking "Chat with Seller" on any listing
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <AnimatePresence>
                  {conversations.map((conv) => (
                    <motion.button
                      key={conv.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => handleSelectConv(conv)}
                      className="w-full flex items-center gap-3 p-3 bg-card border border-border rounded-xl hover:border-primary/30 transition-all text-left"
                    >
                      <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                        {conv.listing?.image_url ? (
                          <img
                            src={conv.listing.image_url}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="w-5 h-5 text-muted-foreground/30" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-medium truncate text-sm">
                            {conv.other_user?.display_name ?? "Unknown"}
                          </p>
                          <span className="text-xs text-muted-foreground flex-shrink-0">
                            {formatTime(conv.updated_at)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {conv.listing?.title}
                        </p>
                        <p className="text-sm text-muted-foreground truncate mt-0.5">
                          {conv.last_message ?? "No messages yet"}
                        </p>
                      </div>
                      {(conv.unread_count ?? 0) > 0 && (
                        <span className="w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center flex-shrink-0">
                          {conv.unread_count}
                        </span>
                      )}
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {selectedConv && (
        <ChatModal
          open={!!selectedConv}
          onClose={() => setSelectedConv(null)}
          conversationId={selectedConv.id}
          otherUserName={selectedConv.other_user?.display_name ?? "User"}
          listingTitle={selectedConv.listing?.title ?? "Item"}
        />
      )}
    </>
  );
};

export default MessagesModal;
