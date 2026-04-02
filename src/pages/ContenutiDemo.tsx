import { motion } from "framer-motion";
import { Download, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ContenutiDemo = () => {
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
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">Risorse</p>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Contenuti Demo</h1>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Scarica i contenuti demo per esplorare le potenzialità delle nostre tecnologie immersive.
          </p>

          <a
            href="https://auraimmersive.filecamp.com/s/d/dI0ccWPVKkFomT5b"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-bg text-primary-foreground px-8 py-4 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-3"
          >
            <Download size={18} />
            Scarica contenuti demo
          </a>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default ContenutiDemo;
