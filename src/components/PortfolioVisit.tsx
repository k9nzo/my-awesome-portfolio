import { useEffect } from "react";

export default function PortfolioVisit() {
  useEffect(() => {
    if (navigator.doNotTrack === "1") return;
    let referrer = "Direct";
    try { if (document.referrer) referrer = new URL(document.referrer).hostname; } catch { /* ignore malformed referrer */ }
    // No cookies, visitor identifiers, names, email addresses, or IP storage.
    const timer = window.setTimeout(() => {
      void fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/rpc/record_portfolio_visit`, {
        method: "POST", headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ page_path: window.location.pathname, source_host: referrer, device_kind: window.matchMedia("(max-width: 767px)").matches ? "Mobile" : "Desktop" }),
      }).catch(() => {});
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}