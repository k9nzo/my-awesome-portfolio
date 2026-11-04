import { useQuery } from "@tanstack/react-query";
import { initialProjects, PortfolioProject } from "@/lib/portfolio-data";

// Public reads deliberately avoid initializing the account client.
export async function publicPortfolioRead<T>(table: string, query: string): Promise<T> {
  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/${table}?${query}`, {
    headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Portfolio updates are temporarily unavailable.");
  return response.json();
}

export function usePortfolioProjects() {
  return useQuery({ queryKey: ["portfolio-projects"], queryFn: () => publicPortfolioRead<PortfolioProject[]>("portfolio_projects", "select=*&active=eq.true&order=position.asc"), placeholderData: initialProjects, staleTime: 60000, retry: false });
}

export function usePortfolioPhoto() {
  return useQuery({ queryKey: ["portfolio-photo"], queryFn: async () => {
    const rows = await publicPortfolioRead<{ photo_url: string | null }[]>("portfolio_settings", "select=photo_url&id=eq.main");
    return rows[0]?.photo_url ?? null;
  }, staleTime: 60000, retry: false });
}