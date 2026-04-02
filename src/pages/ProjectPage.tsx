import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Zap, Plane } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const projectData: Record<string, { name: string; tagline: string; description: string; features: string[]; externalUrl: string; icon: React.ReactNode; gradient: string }> = {
  amperry: {
    name: "Amperry",
    tagline: "Soluzioni energetiche innovative",
    description: "Amperry è un progetto dedicato allo sviluppo di soluzioni energetiche innovative e sostenibili. Attraverso tecnologie all'avanguardia, Amperry mira a ridefinire il modo in cui l'energia viene prodotta, distribuita e consumata.",
    features: ["Monitoraggio energetico in tempo reale", "Ottimizzazione dei consumi", "Integrazione fonti rinnovabili", "Dashboard analytics avanzata", "Soluzioni scalabili"],
    externalUrl: "https://amperry.me/",
    icon: <Zap size={40} />,
    gradient: "from-primary to-blue-cyan",
  },
  wgdrones: {
    name: "WGdrones",
    tagline: "Droni per ispezioni e mappatura 3D",
    description: "WGdrones sviluppa soluzioni drone avanzate per ispezioni industriali, mappatura 3D del territorio e monitoraggio ambientale. La combinazione con le tecnologie immersive di Exlea permette di creare digital twin accurati e navigabili.",
    features: ["Ispezioni industriali con droni", "Mappatura 3D ad alta precisione", "Monitoraggio ambientale", "Creazione digital twin", "Analisi dati geospaziali"],
    externalUrl: "https://www.wgdrones.com/",
    icon: <Plane size={40} />,
    gradient: "from-blue-deep to-blue-cyan",
  },
};

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectData[slug || ""];

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 pt-32 text-center">
          <h1 className="text-3xl font-bold">Progetto non trovato</h1>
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
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-primary-foreground mb-8`}>
            {project.icon}
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-4">{project.name}</h1>
          <p className="text-xl text-muted-foreground mb-8">{project.tagline}</p>

          <div className="grid lg:grid-cols-3 gap-12 mt-12">
            <div className="lg:col-span-2">
              <p className="text-foreground/80 leading-relaxed text-lg">{project.description}</p>
              <div className="mt-10">
                <h3 className="text-lg font-bold mb-4">Caratteristiche principali</h3>
                <div className="space-y-3">
                  {project.features.map((f) => (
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
                  href={project.externalUrl}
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

export default ProjectPage;
