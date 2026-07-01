import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PhoneCall } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between gap-8 bg-primary rounded-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center md:text-left text-white max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-primary-foreground/80 text-lg">
              Ready to take your online presence to the next level? Contact me today and let's discuss how I can help your business succeed.
            </p>
          </div>
          <div className="shrink-0">
            <Button size="lg" variant="secondary" className="h-14 px-8 text-base font-bold flex items-center gap-3">
              <PhoneCall className="w-5 h-5" />
              +92 3326780004
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
