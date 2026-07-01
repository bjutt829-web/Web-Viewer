import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["home", "about", "services", "portfolio", "testimonials", "contact"];
      let current = "home";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          current = section;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Portfolio", id: "portfolio" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: isScrolled
          ? "rgba(11,26,59,0.97)"
          : "rgba(11,26,59,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: isScrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
        boxShadow: isScrolled ? "0 2px 24px 0 rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 font-bold text-lg md:text-xl tracking-tight cursor-pointer select-none"
          onClick={() => scrollTo("home")}
        >
          <div className="w-9 h-9 rounded-lg bg-[#2563eb] flex items-center justify-center text-white font-mono text-sm font-bold">
            {"</>"}
          </div>
          <span className="text-white">
            Bilal<span className="text-[#4f8ef7]">.</span>
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`text-sm font-medium transition-colors relative pb-0.5 ${
                activeSection === link.id
                  ? "text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#2563eb] after:rounded-full"
                  : "text-blue-200/70 hover:text-white"
              }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            className="ml-2 px-5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition-colors"
          >
            Let's Talk
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden absolute top-16 left-0 right-0 py-4 px-4 flex flex-col gap-3"
          style={{ background: "rgba(11,26,59,0.98)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`text-left text-sm font-medium py-2 ${
                activeSection === link.id ? "text-white" : "text-blue-200/70"
              }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            className="mt-1 w-full py-2.5 rounded-lg bg-[#2563eb] text-white text-sm font-semibold"
          >
            Let's Talk
          </button>
        </div>
      )}
    </nav>
  );
}
