export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  active: boolean;
  position: number;
}

export const initialProjects: PortfolioProject[] = [
  { id: "tradehub", title: "TradeHub Marketplace", description: "A peer-to-peer platform where anyone can list items for sale and buyers can purchase directly — like a local online flea market.", tags: ["React", "Node.js", "Stripe", "Real-time Chat"], image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop", link: "/marketplace", active: true, position: 0 },
  { id: "bus-tracker", title: "Kigali Bus Tracker", description: "Track public transport buses in real-time on a live map so you always know when your bus will arrive at your stop.", tags: ["React", "Maps API", "WebSockets", "GPS"], image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&h=400&fit=crop", link: "/bus-tracker", active: true, position: 1 },
  { id: "school-portal", title: "EduConnect Portal", description: "A school management system where parents access their child's marks, discipline records, and messages from school — all in one place.", tags: ["React", "TypeScript", "Dashboard", "Auth"], image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop", link: "/school-portal", active: true, position: 2 },
  { id: "drone-delivery", title: "Kigali Drone Delivery", description: "Order everyday items and get them delivered by drone anywhere across Kigali in minutes.", tags: ["Next.js", "React", "Tailwind", "Maps API"], image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop", link: "/drone-delivery", active: true, position: 3 },
];

export function visibleProjects(projects: PortfolioProject[]) {
  return projects.filter(project => project.active).sort((a, b) => a.position - b.position);
}

export function safeProjectLink(link: string) {
  return /^\/(?!\/)/.test(link) || /^https:\/\//i.test(link);
}