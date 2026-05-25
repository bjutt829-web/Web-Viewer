import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ali Khan",
      role: "CEO TechSolutions",
      initials: "AK",
      quote: "Bilal delivered an exceptional website for our firm. His attention to detail and ability to translate our vision into a functional digital experience was impressive.",
      rating: 5
    },
    {
      name: "Sara Ahmed",
      role: "Founder TrendyShop",
      initials: "SA",
      quote: "Working with Bilal was a breeze. He completely revamped our e-commerce store, resulting in faster load times and a significant increase in our conversion rate.",
      rating: 5
    },
    {
      name: "Usman Raza",
      role: "Marketing Manager",
      initials: "UR",
      quote: "A true professional. Bilal not only built exactly what we asked for but provided valuable suggestions that improved the overall user experience of our landing pages.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-slate-50 dark:bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-bold tracking-wider text-sm mb-3">TESTIMONIALS</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">What Clients Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white dark:bg-card border-border shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-6 text-amber-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic mb-8 relative">
                    <span className="text-4xl text-primary/20 absolute -top-4 -left-2 leading-none">"</span>
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <Avatar className="h-12 w-12 border border-border">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
