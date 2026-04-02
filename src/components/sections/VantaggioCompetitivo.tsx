import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Palette, GraduationCap, Headphones, Shield, Zap } from "lucide-react";

const benefits = [
  {
    icon: <Palette size={24} />,
    title: "Semplicità",
    desc: "Una piattaforma intuitiva e accessibile anche ai non esperti, che consente di concentrarsi sui contenuti senza preoccuparsi della tecnologia.",
  },
  {
    icon: <GraduationCap size={24} />,
    title: "Formazione",
    desc: "Supporto completo per chi utilizza e crea contenuti, con programmi di onboarding, webinar e materiali dedicati.",
  },
  {
    icon: <Headphones size={24} />,
    title: "Assistenza",
    desc: "Un team dedicato che accompagna ogni progetto dall'ideazione alla realizzazione, con supporto tecnico costante.",
  },
  {
    icon: <Shield size={24} />,
    title: "Sicurezza",
    desc: "Infrastruttura sicura e conforme alle normative, con protezione dei dati e privacy garantite.",
  },
  {
    icon: <Zap size={24} />,
    title: "Scalabilità",
    desc: "Soluzioni che crescono con le esigenze del cliente, dalla singola classe alla rete nazionale.",
  },
];

const VantaggioCompetitivo = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Sticky left */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
                  Collaborare con Exlea
                </p>
                <h2 className="text-3xl md:text-4xl font-black leading-tight">
                  Il Nostro Vantaggio
                  <br />
                  Competitivo
                </h2>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  Un ecosistema completo per la realtà immersiva, con tecnologia, formazione e supporto integrati.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Scrolling right */}
          <div className="lg:col-span-3 space-y-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  {b.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VantaggioCompetitivo;
