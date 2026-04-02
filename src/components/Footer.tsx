import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="text-lg font-bold text-background mb-4">EXLEA</h3>
            <p className="text-sm leading-relaxed text-background/60">
              Creiamo esperienze immersive che trasformano sanità, istruzione e industria.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-background mb-4 uppercase tracking-wider">Tecnologie</h4>
            <div className="space-y-2">
              {["Briedoo", "SilverVR", "Pano2VR", "SimLab", "Invelon"].map((t) => (
                <Link key={t} to={`/tecnologie/${t.toLowerCase()}`} className="block text-sm text-background/50 hover:text-background transition-colors">
                  {t}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-background mb-4 uppercase tracking-wider">Progetti</h4>
            <div className="space-y-2">
              {["Amperry", "WGdrones"].map((p) => (
                <Link key={p} to={`/progetti/${p.toLowerCase()}`} className="block text-sm text-background/50 hover:text-background transition-colors">
                  {p}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-background mb-4 uppercase tracking-wider">Contatti</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2 text-background/50">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Galleria degli Scrovegni 7 - 35121 - Padova - Italia</span>
              </div>
              <div className="flex items-start gap-2 text-background/50">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Via Zamenhof 817 - 36100 - Vicenza - Italia</span>
              </div>
              <a href="tel:+390444160677" className="flex items-center gap-2 text-background/50 hover:text-background transition-colors">
                <Phone size={14} />
                +39 0444 1620677
              </a>
              <a href="mailto:sales@exlea.com" className="flex items-center gap-2 text-background/50 hover:text-background transition-colors">
                <Mail size={14} />
                sales@exlea.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40">
            © {new Date().getFullYear()} Exlea S.r.l. — P.IVA: IT10519750961 — Tutti i diritti riservati.
          </p>
          <div className="flex items-center gap-6 text-xs text-background/40">
            <Link to="/privacy" className="hover:text-background transition-colors">Privacy Policy</Link>
            <Link to="/cookie" className="hover:text-background transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
