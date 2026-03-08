import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, MessageCircle, ArrowUpRight } from "lucide-react";

const socials: { icon: typeof Github; href: string; label: string; subtitle?: string }[] = [
  { icon: Github, href: "https://github.com/k9nzo", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "mailto:kalisa.n.clay250@gmail.com", label: "kalisa.n.clay250@gmail.com" },
  { icon: MessageCircle, href: "https://wa.me/250789809000", label: "WhatsApp", subtitle: "0789809000" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" as const } },
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-28 px-6 md:px-16 lg:px-24 relative scroll-mt-16">
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-primary font-display text-sm font-medium tracking-widest uppercase mb-3 block">Get in Touch</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-muted-foreground text-lg max-w-xl mb-10 font-body"
        >
          Have a project in mind or just want to chat? I'd love to hear from you.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap gap-4"
        >
          {socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.05, borderColor: "hsl(12 80% 55% / 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-card border border-border p-4 rounded-xl hover:shadow-lg hover:shadow-primary/10 transition-shadow flex items-center gap-3 group"
            >
              <s.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <div className="flex flex-col">
                <span className="text-sm font-body text-muted-foreground group-hover:text-foreground transition-colors">{s.label}</span>
                {"subtitle" in s && s.subtitle && (
                  <span className="text-xs font-body text-muted-foreground/70">{s.subtitle}</span>
                )}
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}
        </motion.div>
      </div>

      <div className="max-w-5xl mt-24 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-muted-foreground text-sm font-body"
        >
          © 2026 Kalisa Ngabo Clay. All rights reserved.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-muted-foreground text-sm font-body"
        >
          Built with React & Tailwind
        </motion.p>
      </div>
    </section>
  );
};

export default ContactSection;
