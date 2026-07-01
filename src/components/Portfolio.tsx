import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// Title ko "Fragrance Store" aur category ko "E-commerce" kar diya hai
const projects = [
  {
    id: 1,
    title: "Fragrance Store",
    category: "Business",
    description: "Premium perfume online store with a luxury layout.",
    image: "/project1.png", 
  },
  {
    id: 2,
    title: "The Home Studio",
    category: "E-commerce",
    description: " Luxury furniture store based in Lahore.",
    image: "/furniture-store.png", 
  }
];

export default function Portfolio() {
  // Filters mein humne "All" aur "E-commerce" rakha hai kyunki dono ab e-commerce hain
  const categories = ["All", "E-commerce"];
  const [filter, setFilter] = useState("All");
  
  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-20 bg-white dark:bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Title Section */}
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

        {/* Category Filter Buttons */}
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {filteredProjects.map((project) => (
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
                
                {/* Browser Top Bar Mockup */}
                <div className="h-10 bg-slate-100 dark:bg-slate-900 border-b border-border flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="mx-auto w-1/2 h-5 bg-white dark:bg-slate-800 rounded-md"></div>
                </div>
                
                {/* Image Container */}
                <div className="aspect-[4/3] relative overflow-hidden bg-slate-50">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Hover Backdrop Overlay Effect */}
                  <div className="absolute inset-0 bg-[#0d2060]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px]">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-xl font-bold mb-1 text-white">{project.title}</h3>
                      <p className="text-sm text-blue-400 font-medium mb-3">{project.category}</p>
                      <p className="text-gray-200 text-sm max-w-xs">{project.description}</p>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Button */}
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