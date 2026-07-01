import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Business Website",
    description:
      "Professional business websites that build trust, establish authority, and convert visitors into clients. Fully tailored to your brand identity.",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Custom web solutions built with modern technologies. From complex web applications to simple brochure sites, I deliver robust code.",
  },
  {
    number: "03",
    title: "Performance & SEO",
    description:
      "Optimize websites for speed, accessibility, and search engine performance to ensure you rank higher and retain users longer.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="mb-12 text-left" // Section title wapas left par
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-slate-500 border border-slate-300 rounded-full px-3 py-1 mb-4">
            SERVICES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            What I Do Best
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300"
            >
              {/* Number container (Left side par) */}
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-white text-sm font-bold mb-6">
                {service.number}
              </div>
              
              {/* Text (Left side par) */}
              <h3 className="text-xl font-bold text-slate-900 mb-3 text-left">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed text-left">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}