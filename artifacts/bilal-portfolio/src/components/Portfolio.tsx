import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "Apex Financial",
    category: "Business",
    description: "Corporate website for a financial advisory firm.",
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: 2,
    title: "Lumina Store",
    category: "E-Commerce",
    description: "Modern online fashion retailer with full cart functionality.",
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    id: 3,
    title: "SaaS Product Launch",
    category: "Landing Pages",
    description: "High-conversion landing page for a new software tool.",
    color: "from-emerald-500/20 to-teal-500/20"
  },
  {
    id: 4,
    title: "Creative Studio",
    category: "Portfolio",
    description: "Minimalist portfolio for a design agency.",
    color: "from-orange-500/20 to-amber-500/20"
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  
  const categories = ["All", "Business", "E-Commerce", "Landing Pages", "Portfolio"];
  
  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-20 bg-white dark:bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-bold tracking-wider text-sm mb-3">PORTFOLIO</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">My Recent Work</h2>
        </motion.div>

        <motion.div 
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? "bg-primary text-primary-foreground shadow-md" 
                  : "bg-slate-100 dark:bg-slate-800 text-foreground hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group"
            >
              <div className="rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 bg-white dark:bg-card">
                {/* Browser Mockup Chrome */}
                <div className="h-10 bg-slate-100 dark:bg-slate-900 border-b border-border flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="mx-auto w-1/2 h-5 bg-white dark:bg-slate-800 rounded-md"></div>
                </div>
                
                {/* Project Placeholder Content */}
                <div className={`aspect-[4/3] bg-gradient-to-br ${project.color} flex flex-col items-center justify-center p-8 text-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/40 dark:bg-black/20 backdrop-blur-[2px]"></div>
                  <div className="relative z-10 p-6 bg-white dark:bg-card rounded-xl shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300 border border-border">
                    <h3 className="text-xl font-bold mb-2 text-foreground">{project.title}</h3>
                    <p className="text-sm text-primary font-medium mb-4">{project.category}</p>
                    <p className="text-muted-foreground text-sm">{project.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
