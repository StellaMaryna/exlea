import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HeartPulse, GraduationCap, Factory, ArrowRight } from "lucide-react";

const settori = [
  {
    icon: <HeartPulse size={32} />,
    title: "Sanità",
    desc: "Terapie immersive, riabilitazione cognitiva e benessere per anziani attraverso la realtà virtuale.",
    gradient: "from-primary to-blue-cyan",
  },
  {
    icon: <GraduationCap size={32} />,
    title: "Istruzione",
    desc: "Esperienze educative immersive che trasformano il modo in cui studenti e docenti interagiscono con i contenuti.",
    gradient: "from-blue-cyan to-blue-deep",
  },
  {
    icon: <Factory size={32} />,
    title: "Industria",
    desc: "Simulazioni 3D, digital twin e formazione tecnica avanzata per il settore manifatturiero e industriale.",
    gradient: "from-blue-deep to-primary",
  },
];

const SettoriBento = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-muted/50" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">I nostri settori</p>
          <h2 className="text-3xl md:text-5xl font-black">Dove operiamo</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {settori.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden bg-card border border-border p-8 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 min-h-[320px] flex flex-col justify-between"
            >
              <div>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-primary-foreground mb-6`}>
                  {s.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
              <div className="mt-6">
                <span className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all cursor-pointer">
                  Approfondisci <ArrowRight size={14} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SettoriBento;
