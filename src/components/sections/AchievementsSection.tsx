"use client";

import { motion } from "framer-motion";

const achievements = [
  { value: "9.2", label: "CGPA" },
  { value: "4×", label: "Hackathon Winner" },
  { value: "150+", label: "DSA Problems" },
  { value: "500+", label: "Community Members" },
  { value: "7×", label: "Open Source Contributions" },
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
      
      {/* Decorative background shape */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] aspect-square rounded-full border-[40px] border-background/10 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter mb-24 text-center"
        >
          By The Numbers
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-12 text-center divide-y-4 md:divide-y-0 md:divide-x-4 divide-primary-foreground/20 border-t-4 md:border-t-0 border-primary-foreground/20 pt-12 md:pt-0">
          {achievements.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
              className="flex flex-col items-center justify-center pt-12 md:pt-0 px-4 group"
            >
              <div className="text-7xl md:text-8xl font-heading font-black tracking-tighter mb-4 group-hover:-translate-y-2 transition-transform duration-300">
                {item.value}
              </div>
              <div className="text-lg font-bold uppercase tracking-widest text-primary-foreground/80">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
