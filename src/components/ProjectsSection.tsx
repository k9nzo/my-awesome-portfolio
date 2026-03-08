import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";

const projects = [
  {
    title: "TradeHub Marketplace",
    description: "A peer-to-peer platform where anyone can list items for sale and buyers can purchase directly — like a local online flea market.",
    tags: ["React", "Node.js", "Stripe", "Real-time Chat"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    link: "/marketplace",
  },
  {
    title: "Kigali Bus Tracker",
    description: "Track public transport buses in real-time on a live map so you always know when your bus will arrive at your stop.",
    tags: ["React", "Maps API", "WebSockets", "GPS"],
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&h=400&fit=crop",
    link: "/bus-tracker",
  },
  {
    title: "EduConnect Portal",
    description: "A school management system where parents access their child's marks, discipline records, and messages from school — all in one place.",
    tags: ["React", "TypeScript", "Dashboard", "Auth"],
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
    link: "/school-portal",
  },
  {
    title: "Kigali Drone Delivery",
    description: "Order everyday items and get them delivered by drone anywhere across Kigali in minutes.",
    tags: ["Next.js", "React", "Tailwind", "Maps API"],
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop",
    link: "/drone-delivery",
  },
];

const ProjectCard = ({ project, i }: { project: typeof projects[0]; i: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [5, -5]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-5, 5]), { stiffness: 300, damping: 30 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
    >
      <div className="relative overflow-hidden h-52">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500">
          {project.link ? (
            <Link to={project.link}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-primary text-primary-foreground p-3 rounded-full shadow-lg shadow-primary/30"
              >
                <ArrowUpRight className="w-5 h-5" />
              </motion.div>
            </Link>
          ) : (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-primary text-primary-foreground p-3 rounded-full shadow-lg shadow-primary/30"
            >
              <ExternalLink className="w-5 h-5" />
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-card text-card-foreground border border-border p-3 rounded-full shadow-lg"
          >
            <Github className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display font-semibold text-lg">{project.title}</h3>
          <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>
        <p className="text-muted-foreground text-sm mb-4 font-body leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full font-body border border-border/50">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-28 px-6 md:px-16 lg:px-24 relative scroll-mt-16">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-40 h-40 border border-border/30 rounded-full pointer-events-none" />

      <div className="max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-primary font-display text-sm font-medium tracking-widest uppercase mb-3 block">Portfolio</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-14">
            Selected <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
