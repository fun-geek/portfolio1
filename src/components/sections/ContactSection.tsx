"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden border-b-4 border-foreground">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left - Heading & Info */}
          <div className="flex flex-col justify-between">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-6xl md:text-8xl font-heading font-black uppercase tracking-tighter mb-8 leading-[0.9]"
              >
                Let's <br/> Build <br/> Together.
              </motion.h2>
              <motion.p
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                 className="text-xl md:text-2xl font-medium text-secondary-foreground max-w-md"
              >
                Looking for a technical co-founder, an AI Engineer, or a Full Stack Developer? I'm open to new opportunities.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
              className="mt-16 flex flex-col space-y-6 text-xl font-heading font-bold uppercase tracking-widest"
            >
              <a href="mailto:hello@example.com" className="hover:text-primary hover:translate-x-2 transition-all flex items-center">
                hello@example.com <ArrowRight className="ml-4 h-6 w-6" />
              </a>
              <a href="#" className="hover:text-primary hover:translate-x-2 transition-all flex items-center">
                LinkedIn <ArrowRight className="ml-4 h-6 w-6" />
              </a>
              <a href="#" className="hover:text-primary hover:translate-x-2 transition-all flex items-center">
                GitHub <ArrowRight className="ml-4 h-6 w-6" />
              </a>
              <a href="#" className="hover:text-primary hover:translate-x-2 transition-all flex items-center">
                Resume <ArrowRight className="ml-4 h-6 w-6" />
              </a>
            </motion.div>
          </div>

          {/* Right - Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="bg-card border-4 border-foreground p-8 md:p-12 shadow-[12px_12px_0px_0px_rgba(17,17,17,1)]"
          >
            <h3 className="text-3xl font-heading font-black uppercase mb-8">Send a Message</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-background border-2 border-foreground p-4 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all font-medium"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-background border-2 border-foreground p-4 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all font-medium"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest">Message</label>
                <textarea 
                  rows={5}
                  className="w-full bg-background border-2 border-foreground p-4 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all font-medium resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button size="lg" className="w-full h-16 text-xl rounded-none border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all uppercase font-bold tracking-widest">
                Send Request
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
