import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, MessageCircle } from "lucide-react";

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
  { icon: MessageCircle, href: "https://wa.me/250780000000", label: "WhatsApp" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-bold mb-4"
        >
          Let's <span className="text-gradient">Connect</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-lg max-w-xl mb-10 font-body"
        >
          Have a project in mind or just want to chat? I'd love to hear from you.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex gap-4"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="bg-card border border-border p-3 rounded-lg hover:border-primary/40 hover:text-primary transition-colors"
            >
              <s.icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>
      </div>

      <div className="max-w-5xl mt-24 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-muted-foreground text-sm font-body">© 2026 Kalisa Ngabo Clay. All rights reserved.</p>
        <p className="text-muted-foreground text-sm font-body">Built with React, Next.js & Tailwind</p>
      </div>
    </section>
  );
};

export default ContactSection;
