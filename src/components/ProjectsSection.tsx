import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack shopping experience with real-time inventory and Stripe payments.",
    tags: ["React", "Node.js", "Stripe"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
  },
  {
    title: "Analytics Dashboard",
    description: "Interactive data visualization dashboard for SaaS metrics and KPIs.",
    tags: ["TypeScript", "D3.js", "Tailwind"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    title: "Social Media App",
    description: "Real-time messaging and content sharing platform with modern UI.",
    tags: ["Next.js", "Supabase", "Framer"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
  },
  {
    title: "Kigali Drone Delivery",
    description: "Order everyday items and get them delivered by drone anywhere across Kigali in minutes.",
    tags: ["Next.js", "React", "Tailwind", "Maps API"],
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop",
    link: "/drone-delivery",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-16 lg:px-24 relative">
      {/* Decorative visuals */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 border border-border/40 rounded-full" />

      <div className="max-w-5xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-bold mb-12"
        >
          Selected <span className="text-gradient">Projects</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-card/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  {project.link ? (
                    <Link to={project.link} className="bg-primary text-primary-foreground p-2 rounded-full shadow-md">
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  ) : (
                    <button className="bg-primary text-primary-foreground p-2 rounded-full shadow-md">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  )}
                  <button className="bg-card text-card-foreground border border-border p-2 rounded-full shadow-md">
                    <Github className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-lg mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-3 font-body">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full font-body">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
