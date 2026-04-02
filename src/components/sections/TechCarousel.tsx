import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Glasses, Monitor, Video, Box, Layers } from "lucide-react";

const technologies = [
  {
    name: "Briedoo",
    desc: "Piattaforma di gestione e distribuzione contenuti VR per formazione ed educazione.",
    icon: <Glasses size={28} />,
    href: "/tecnologie/briedoo",
    color: "from-primary to-blue-cyan",
  },
  {
    name: "SilverVR",
    desc: "Realtà virtuale per il benessere degli anziani e la stimolazione cognitiva.",
    icon: <Monitor size={28} />,
    href: "/tecnologie/silvervr",
    color: "from-blue-cyan to-primary",
  },
  {
    name: "Pano2VR",
    desc: "Tour virtuali da foto e video a 360° per cultura, educazione e real estate.",
    icon: <Video size={28} />,
    href: "/tecnologie/pano2vr",
    color: "from-blue-deep to-primary",
  },
  {
    name: "SimLab",
    desc: "Visualizzazioni 3D e simulazioni VR per industria e formazione tecnica.",
    icon: <Box size={28} />,
    href: "/tecnologie/simlab",
    color: "from-primary to-blue-deep",
  },
  {
    name: "Invelon",
    desc: "Soluzioni di realtà aumentata e digital twin per il settore industriale.",
    icon: <Layers size={28} />,
    href: "/tecnologie/invelon",
    color: "from-blue-cyan to-blue-deep",
  },
];

const TechCarousel = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tecnologie" className="py-24 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">Ecosistema</p>
          <h2 className="text-3xl md:text-5xl font-black">Tecnologie d'Avanguardia</h2>
        </motion.div>
      </div>

      <div className="relative fade-edges">
        <div className="flex gap-6 px-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="snap-center"
            >
              <Link
                to={tech.href}
                className="group block w-[320px] md:w-[360px] rounded-2xl border border-border bg-card p-8 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-primary-foreground mb-6`}>
                  {tech.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{tech.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{tech.desc}</p>
                <span className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Scopri di più <ArrowRight size={14} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechCarousel;
