import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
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
              alt="Bilal"
              className="relative z-10 w-full max-w-sm lg:max-w-md object-contain drop-shadow-2xl"
            />

            {/* HTML & CSS Card (Right Side) */}
            <motion.div
              className="absolute -right-4 top-1/4 bg-[#0d2060]/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/10 flex items-center gap-3 z-20"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <div className="w-14 h-10 bg-white/5 rounded-lg flex items-center justify-center gap-1.5 px-1">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 2L4.61538 20L12 22L19.3846 20L21 2L3 2ZM17.1852 7.64H9.68L9.84 9.44H17.0222L16.4889 15.44L12 16.69L7.51111 15.44L7.20741 12.04H9.01481L9.17037 13.79L12 14.56L14.8296 13.79L15.1185 10.55H7.07407L6.61481 5.44H17.3852L17.1852 7.64Z" fill="#E34F26"/>
                </svg>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 2L4.61538 20L12 22L19.3846 20L21 2L3 2ZM17.16 7.64H8.08L8.26 9.44H16.98L16.44 15.44L12 16.69L7.56 15.44L7.5 14.84H9.32L9.36 15.14L12 15.89L14.64 15.14L14.94 11.8H7.32L6.88 7.2H17.22L17.16 7.64Z" fill="#1572B6"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-white">HTML & CSS</p>
                <p className="text-[10px] text-blue-300/70">Frontend</p>
              </div>
            </motion.div>

            {/* Node.js Card (Left Side) */}
            <motion.div
              className="absolute left-8 bottom-1/4 bg-[#0d2060]/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-white/10 flex items-center gap-3 z-20"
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