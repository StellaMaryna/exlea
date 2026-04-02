import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Glasses, Monitor, Video, Box, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const techData: Record<string, { name: string; tagline: string; description: string; features: string[]; externalUrl: string; icon: React.ReactNode; gradient: string }> = {
  briedoo: {
    name: "Briedoo",
    tagline: "Piattaforma VR per la formazione e l'educazione",
    description: "Briedoo è la piattaforma proprietaria di Exlea per la gestione e distribuzione di contenuti in realtà virtuale. Progettata per il mondo della formazione e dell'educazione, permette a docenti e formatori di creare, gestire e distribuire esperienze immersive in modo semplice e intuitivo.",
    features: ["Didattica immersiva per scuole", "Esperienze educative coinvolgenti", "Controllo totale dei visori", "Compatibilità con visori PICO", "Interfaccia intuitiva per docenti"],
    externalUrl: "https://briedoo.com/it",
    icon: <Glasses size={40} />,
    gradient: "from-primary to-blue-cyan",
  },
  silvervr: {
    name: "SilverVR",
    tagline: "Realtà virtuale per il benessere degli anziani",
    description: "SilverVR è un progetto dedicato al benessere della terza età attraverso la realtà virtuale. Offre esperienze immersive pensate per la stimolazione cognitiva, la terapia ricreativa e il miglioramento della qualità della vita degli anziani nelle RSA e centri diurni.",
    features: ["Terapia ricreativa immersiva", "Stimolazione cognitiva", "Contenuti personalizzabili", "Monitoraggio del benessere", "Formazione per operatori"],
    externalUrl: "https://www.seniorvr.it/",
    icon: <Monitor size={40} />,
    gradient: "from-blue-cyan to-primary",
  },
  pano2vr: {
    name: "Pano2VR",
    tagline: "Tour virtuali a 360° per cultura ed educazione",
    description: "Pano2VR di Garden Gnome Software è lo strumento professionale per la creazione di tour virtuali da foto e video a 360°. Exlea lo integra nel proprio ecosistema per offrire esperienze immersive nel settore culturale, educativo e del real estate.",
    features: ["Tour virtuali interattivi", "Supporto foto e video 360°", "Hotspot e navigazione intuitiva", "Navigazione immersiva personalizzata", "Integrazione con Briedoo"],
    externalUrl: "https://ggnome.com/pano2vr/",
    icon: <Video size={40} />,
    gradient: "from-blue-deep to-primary",
  },
  simlab: {
    name: "SimLab Composer",
    tagline: "Visualizzazioni 3D e simulazioni VR industriali",
    description: "SimLab Composer è la suite completa per la creazione di visualizzazioni 3D e simulazioni VR destinate al settore industriale e alla formazione tecnica. Exlea lo utilizza per sviluppare ambienti di training immersivi e digital twin interattivi.",
    features: ["Software simulazione 3D professionale", "Simulazioni VR interattive", "Import modelli CAD", "Creazione scenari formativi", "Rendering e VR industriale"],
    externalUrl: "https://www.simlab-soft.com/index-it.html",
    icon: <Box size={40} />,
    gradient: "from-primary to-blue-deep",
  },
  invelon: {
    name: "Invelon",
    tagline: "Realtà aumentata e digital twin per l'industria",
    description: "Invelon Technologies offre soluzioni avanzate di realtà aumentata e digital twin per il settore industriale. L'integrazione nell'ecosistema Exlea permette di fornire ai clienti strumenti all'avanguardia per la manutenzione predittiva e la formazione tecnica.",
    features: ["Realtà aumentata industriale", "Digital twin interattivi", "Manutenzione assistita da AR", "Formazione tecnica avanzata", "Integrazione IoT"],
    externalUrl: "https://invelon.com/it/",
    icon: <Layers size={40} />,
    gradient: "from-blue-cyan to-blue-deep",
  },
};

const TechnologyPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const tech = techData[slug || ""];

  if (!tech) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 pt-32 text-center">
          <h1 className="text-3xl font-bold">Tecnologia non trovata</h1>
          <Link to="/" className="text-primary mt-4 inline-block">Torna alla home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-24">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft size={16} /> Torna alla home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${tech.gradient} flex items-center justify-center text-primary-foreground mb-8`}>
            {tech.icon}
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-4">{tech.name}</h1>
          <p className="text-xl text-muted-foreground mb-8">{tech.tagline}</p>

          <div className="grid lg:grid-cols-3 gap-12 mt-12">
            <div className="lg:col-span-2">
              <p className="text-foreground/80 leading-relaxed text-lg">{tech.description}</p>

              <div className="mt-10">
                <h3 className="text-lg font-bold mb-4">Caratteristiche principali</h3>
                <div className="space-y-3">
                  {tech.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border">
                      <div className="w-2 h-2 rounded-full gradient-bg shrink-0" />
                      <span className="text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="p-6 rounded-2xl border border-border bg-card sticky top-32">
                <h3 className="font-bold mb-4">Link utili</h3>
                <a
                  href={tech.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-bg text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 w-full"
                >
                  Visita sito ufficiale <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default TechnologyPage;
