import { motion } from "framer-motion";
import { Globe, Code, Rocket } from "lucide-react";
import { 
  SiHtml5, 
  SiJavascript, 
  SiReact, 
  SiPhp, 
  SiMysql
} from "react-icons/si";
import { Search } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Web Development",
      description: "Building responsive, fast, and accessible websites."
    },
    {
      icon: <Code className="w-8 h-8 text-primary" />,
      title: "Frontend, Backend & Both",
      description: "Full-stack capabilities to bring your ideas to life."
    },
    {
      icon: <Rocket className="w-8 h-8 text-primary" />,
      title: "Performance & SEO",
      description: "Optimized for speed and search engine visibility."
    }
  ];

  const skills = [
    { icon: SiHtml5, name: "HTML5", color: "text-[#E34F26]" },
    { icon: null, name: "CSS3", color: "text-[#1572B6]" },
    { icon: SiJavascript, name: "JavaScript", color: "text-[#F7DF1E]" },
    { icon: SiReact, name: "React.js", color: "text-[#61DAFB]" },
    { icon: SiPhp, name: "PHP", color: "text-[#777BB4]" },
    { icon: SiMysql, name: "MySQL", color: "text-[#4479A1]" },
    { icon: Search, name: "SEO Basics", color: "text-[#4285F4]" },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-bold tracking-wider text-sm mb-3">ABOUT ME</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Crafting Digital Experiences</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I am a passionate web developer with a strong foundation in modern web technologies. 
            I specialize in creating pixel-perfect, user-centric interfaces that not only look great 
            but also function flawlessly across all devices. My goal is to help businesses establish 
            a strong online presence through clean code and intuitive design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="p-8 rounded-2xl bg-slate-50 dark:bg-card border border-border/50 hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4 inline-flex items-center justify-center p-3 bg-primary/10 rounded-xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div 
                key={index}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-card border border-border shadow-sm"
              >
                {Icon ? (
                  <Icon className={`w-5 h-5 ${skill.color}`} />
                ) : (
                  <span className={`text-xs font-bold ${skill.color}`}>CSS</span>
                )}
                <span className="font-medium text-sm text-foreground">{skill.name}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
