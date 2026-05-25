import { Button } from "@/components/ui/button";
import { Phone, Code2, LayoutTemplate, Smartphone } from "lucide-react";
import { motion } from "framer-motion";
import { SiReact, SiFigma } from "react-icons/si";
import { Server } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-slate-50 dark:bg-background">
      <div className="container mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-12">
        <motion.div 
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-medium mb-2 tracking-wide uppercase text-sm">Hi, I'm</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 text-foreground">
            Bilal
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-foreground">
            Professional <span className="text-primary">Web Developer</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            I design and develop modern, responsive and user-friendly websites that help businesses grow online and stand out from the competition.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8">
            <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8" onClick={() => scrollTo("portfolio")}>
              View My Work
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 px-8" onClick={() => scrollTo("contact")}>
              Contact Me
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-sm text-muted-foreground bg-white dark:bg-card px-6 py-3 rounded-full shadow-sm border border-border/50 max-w-fit mx-auto lg:mx-0">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <span className="font-medium text-foreground">+92 3326780204</span>
            </div>
            <span className="hidden sm:inline text-border">•</span>
            <span>Let's build something great together!</span>
          </div>
        </motion.div>

        <motion.div 
          className="flex-1 w-full max-w-md lg:max-w-none relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="aspect-square relative rounded-[2.5rem] bg-gradient-to-tr from-primary/20 via-primary/5 to-transparent border border-white/50 dark:border-white/10 shadow-2xl overflow-hidden flex items-center justify-center">
            
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
            
            {/* Central abstract element representing code/structure */}
            <div className="relative z-10 w-3/4 h-3/4 bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-6 flex flex-col gap-4">
              <div className="flex gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="w-3/4 h-4 bg-slate-100 dark:bg-slate-800 rounded"></div>
              <div className="w-full h-4 bg-slate-100 dark:bg-slate-800 rounded"></div>
              <div className="w-5/6 h-4 bg-slate-100 dark:bg-slate-800 rounded"></div>
              <div className="mt-auto flex justify-between">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <Code2 className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <LayoutTemplate className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <Smartphone className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div 
              className="absolute -right-4 top-1/4 bg-white dark:bg-slate-800 p-3 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-3 z-20"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <div className="w-10 h-10 bg-[#61DAFB]/10 rounded-lg flex items-center justify-center">
                <SiReact className="w-6 h-6 text-[#61DAFB]" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">React.js</p>
                <p className="text-[10px] text-muted-foreground">Frontend</p>
              </div>
            </motion.div>

            <motion.div 
              className="absolute -left-6 top-1/2 bg-white dark:bg-slate-800 p-3 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-3 z-20"
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            >
              <div className="w-10 h-10 bg-[#F24E1E]/10 rounded-lg flex items-center justify-center">
                <SiFigma className="w-6 h-6 text-[#F24E1E]" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">UI/UX</p>
                <p className="text-[10px] text-muted-foreground">Design</p>
              </div>
            </motion.div>

            <motion.div 
              className="absolute right-8 bottom-1/4 bg-white dark:bg-slate-800 p-3 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-3 z-20"
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 2 }}
            >
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <Server className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Node.js</p>
                <p className="text-[10px] text-muted-foreground">Backend</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
