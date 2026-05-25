import { motion } from "framer-motion";
import { Monitor, ShoppingCart, Layout, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Services() {
  const services = [
    {
      icon: <Monitor className="w-10 h-10" />,
      title: "Business Website",
      description: "Professional corporate websites to showcase your brand, services, and company culture."
    },
    {
      icon: <ShoppingCart className="w-10 h-10" />,
      title: "E-Commerce Website",
      description: "Robust online stores with secure checkout, product management, and inventory tracking."
    },
    {
      icon: <Layout className="w-10 h-10" />,
      title: "Landing Page",
      description: "High-converting single pages designed specifically for marketing campaigns and lead generation."
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "Portfolio Website",
      description: "Elegant personal websites to display your work, skills, and professional achievements."
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-bold tracking-wider text-sm mb-3">SERVICES</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">What I Do</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white dark:bg-card hover:shadow-xl transition-all duration-300 border-border group cursor-pointer overflow-hidden">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
