import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Users, Lightbulb, Sparkles, Globe } from "lucide-react";

const stats = [
  { icon: <Sparkles size={20} />, value: "50+", label: "Progetti realizzati" },
  { icon: <Users size={20} />, value: "10K+", label: "Utenti coinvolti" },
  { icon: <Globe size={20} />, value: "12", label: "Partner istituzionali" },
];

const values = [
  { icon: <Heart size={20} />, title: "Benessere", desc: "La tecnologia al servizio della qualità della vita." },
  { icon: <Users size={20} />, title: "Inclusione", desc: "Soluzioni accessibili per tutti, senza barriere." },
  { icon: <Lightbulb size={20} />, title: "Innovazione", desc: "Ricerca continua per ridefinire il possibile." },
];

const ChiSiamo = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="chi-siamo" className="py-24 bg-muted/50" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">Il nostro impegno</p>
            <h2 className="text-3xl md:text-5xl font-black mb-2">
              Innovazione
              <br />
              <span className="gradient-text">Sociale</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mt-6 max-w-lg">
              Crediamo che la tecnologia debba avere un impatto positivo sulla società. 
              I nostri progetti combinano ricerca scientifica, design centrato sull'utente 
              e visione a lungo termine per creare soluzioni che migliorano concretamente la vita delle persone.
            </p>

            <div className="flex gap-10 mt-10">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary mx-auto mb-2">
                    {s.icon}
                  </div>
                  <p className="text-2xl font-black">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{v.title}</h3>
                    <p className="text-sm text-muted-foreground">{v.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChiSiamo;
