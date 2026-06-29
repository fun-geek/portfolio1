"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: ["PyTorch", "TensorFlow", "LangChain", "OpenAI API", "Hugging Face", "Computer Vision", "NLP"]
  },
  {
    title: "Programming",
    skills: ["Python", "TypeScript", "Java", "Go", "C++", "JavaScript"]
  },
  {
    title: "Frontend Development",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Redux", "Zustand"]
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express", "Spring Boot", "FastAPI", "GraphQL", "gRPC"]
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Neo4j", "Pinecone", "Elasticsearch"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Vercel", "Terraform"]
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-32 bg-background relative border-b-4 border-foreground overflow-hidden">
      
      {/* Decorative background typography */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full pointer-events-none opacity-[0.03] select-none flex justify-center">
         <span className="text-[30vw] font-heading font-black leading-none tracking-tighter text-foreground whitespace-nowrap">SKILLS</span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter mb-4"
          >
            Technical Arsenal
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-xl text-secondary-foreground font-medium max-w-2xl mx-auto"
          >
            Tools and technologies I use to turn complex problems into elegant solutions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              className="group bg-card border-4 border-foreground p-8 shadow-[8px_8px_0px_0px_rgba(17,17,17,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-heading font-black uppercase mb-8 border-b-2 border-foreground/10 pb-4 group-hover:border-primary transition-colors">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-4 py-2 border-2 border-foreground bg-secondary font-medium text-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
