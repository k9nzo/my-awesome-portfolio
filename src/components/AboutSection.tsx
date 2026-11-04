import { motion } from "framer-motion";
import { User, Code, Palette, Layers } from "lucide-react";
import { usePortfolioPhoto } from "@/hooks/usePortfolio";

const highlights = [
  { icon: Palette, label: "Web Design", desc: "UI/UX, Figma, Responsive Design" },
  { icon: Code, label: "Frontend Dev", desc: "React, Next.js, TypeScript, Tailwind" },
  { icon: User, label: "Student", desc: "University student & lifelong learner" },
];

const skills = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Figma", "Framer Motion", "Git", "Responsive Design"
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const AboutSection = () => {
  const { data: photo } = usePortfolioPhoto();
  return (
    <section id="about" className="py-28 px-6 md:px-16 lg:px-24 relative scroll-mt-16">
      {/* Decorative */}
      <div className="absolute top-10 right-20 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-primary font-display text-sm font-medium tracking-widest uppercase mb-3 block">Who I Am</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-8">
            About <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        {photo && <img src={photo} alt="Kalisa Ngabo Clay" width={400} height={400} loading="lazy" decoding="async" className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-lg mb-8" />}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="text-muted-foreground text-lg max-w-2xl leading-relaxed mb-14 font-body"
        >
          I'm a university student passionate about web design and development. I work with React, Next.js, TypeScript, Tailwind CSS, and Figma to create clean, modern, and user-focused websites that stand out.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14"
        >
          {highlights.map((item) => (
            <motion.div
              key={item.label}
              variants={itemVariants}
              whileHover={{ y: -4, borderColor: "hsl(12 80% 55% / 0.3)" }}
              className="bg-card border border-border rounded-xl p-6 transition-shadow hover:shadow-xl hover:shadow-primary/5 group cursor-default"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4"
              >
                <item.icon className="w-6 h-6 text-primary" />
              </motion.div>
              <h3 className="font-display font-semibold text-lg mb-1">{item.label}</h3>
              <p className="text-muted-foreground text-sm font-body">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills marquee-style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-display text-sm font-medium text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Tech Stack
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm font-body border border-border hover:border-primary/30 transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
