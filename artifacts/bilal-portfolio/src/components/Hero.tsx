import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { SiReact, SiFigma } from "react-icons/si";
import { Server } from "lucide-react";
import bilalPhoto from "/bilal-photo.png";

const dots = [
  { top: "12%", left: "8%", size: 3 },
  { top: "25%", left: "18%", size: 2 },
  { top: "60%", left: "5%", size: 4 },
  { top: "75%", left: "22%", size: 2 },
  { top: "40%", left: "45%", size: 3 },
  { top: "10%", left: "55%", size: 2 },
  { top: "80%", left: "60%", size: 3 },
  { top: "20%", left: "75%", size: 2 },
  { top: "55%", left: "88%", size: 4 },
  { top: "90%", left: "80%", size: 2 },
  { top: "35%", left: "92%", size: 3 },
  { top: "68%", left: "40%", size: 2 },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0b1a3b 0%, #0d2060 50%, #0a1628 100%)" }}
    >
      {/* Scattered dot particles */}
      {dots.map((dot, i) => (
        <span
          key={i}
          className="absolute rounded-full opacity-40"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            background: "#4f8ef7",
          }}
        />
      ))}

      {/* Subtle radial glow behind content */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 30% 50%, rgba(37,99,235,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative container mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-12">
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white font-bold mb-1 tracking-wide text-4xl md:text-5xl lg:text-6xl">
            Hi, I'm
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-3 text-[#4f8ef7]">
            Bilal
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
            Professional Web Developer
          </h2>
          <p className="text-lg text-blue-200/80 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            I design and develop modern, responsive and user-friendly websites that help businesses grow online and stand out from the competition.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base h-12 px-8 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white border-0"
              onClick={() => scrollTo("portfolio")}
            >
              View My Work &rarr;
            </Button>
            <Button
              size="lg"
              className="w-full sm:w-auto text-base h-12 px-8 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20"
              onClick={() => scrollTo("contact")}
            >
              Contact Me
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-sm text-blue-200/70 bg-white/5 border border-white/10 px-6 py-3 rounded-full max-w-fit mx-auto lg:mx-0">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#4f8ef7]" />
              <span className="font-medium text-white">+92 3326780204</span>
            </div>
            <span className="hidden sm:inline text-white/30">•</span>
            <span>Let's build something great together!</span>
          </div>
        </motion.div>

        <motion.div
          className="flex-1 w-full max-w-md lg:max-w-none relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative rounded-[2.5rem] overflow-visible flex items-end justify-center pt-8"
            style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.25) 0%, rgba(11,26,59,0.2) 100%)" }}
          >
            <img
              src={bilalPhoto}
              alt="Bilal — Professional Web Developer"
              className="relative z-10 w-full max-w-sm lg:max-w-md object-contain drop-shadow-2xl"
            />

            {/* Floating Badges */}
            <motion.div
              className="absolute -right-4 top-1/4 bg-[#0d2060]/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/10 flex items-center gap-3 z-20"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <div className="w-10 h-10 bg-[#61DAFB]/20 rounded-lg flex items-center justify-center">
                <SiReact className="w-6 h-6 text-[#61DAFB]" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">React.js</p>
                <p className="text-[10px] text-blue-300/70">Frontend</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute -left-6 top-1/2 bg-[#0d2060]/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/10 flex items-center gap-3 z-20"
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            >
              <div className="w-10 h-10 bg-[#F24E1E]/20 rounded-lg flex items-center justify-center">
                <SiFigma className="w-6 h-6 text-[#F24E1E]" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">UI/UX</p>
                <p className="text-[10px] text-blue-300/70">Design</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute right-8 bottom-1/4 bg-[#0d2060]/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/10 flex items-center gap-3 z-20"
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 2 }}
            >
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Server className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Node.js</p>
                <p className="text-[10px] text-blue-300/70">Backend</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
