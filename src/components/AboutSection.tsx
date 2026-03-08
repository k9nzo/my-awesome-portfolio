import { motion } from "framer-motion";
import { User, Code, Palette } from "lucide-react";

const highlights = [
  { icon: Palette, label: "Web Design", desc: "UI/UX, Figma, Responsive Design" },
  { icon: Code, label: "Frontend Dev", desc: "React, Next.js, TypeScript, Tailwind" },
  { icon: User, label: "Student", desc: "University student & designer" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-bold mb-8"
        >
          About <span className="text-gradient">Me</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-lg max-w-2xl leading-relaxed mb-12 font-body"
        >
          I'm a university student passionate about web design — I love creating clean, modern, and visually compelling websites. I focus on user experience, responsive layouts, and bringing ideas to life through thoughtful design.
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * i }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <item.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-display font-semibold text-lg mb-1">{item.label}</h3>
              <p className="text-muted-foreground text-sm font-body">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
