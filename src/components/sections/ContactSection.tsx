import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:sales@exlea.com?subject=Contatto da ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0ADa: ${formData.name} (${formData.email})`;
  };

  return (
    <section id="contatti" className="py-24" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">Contatti</p>
          <h2 className="text-3xl md:text-5xl font-black">Parliamone</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            <div>
              <label className="block text-sm font-medium mb-2">Nome</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                placeholder="Il tuo nome"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                placeholder="la-tua@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Messaggio</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
                placeholder="Come possiamo aiutarti?"
              />
            </div>
            <button
              type="submit"
              className="gradient-bg text-primary-foreground px-8 py-3.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              Invia messaggio <Send size={14} />
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-bold text-lg mb-4">I nostri uffici</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
                  <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Padova</p>
                    <p className="text-sm text-muted-foreground">Galleria degli Scrovegni 7</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
                  <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Vicenza</p>
                    <p className="text-sm text-muted-foreground">Via Zamenhof 817</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <a href="tel:+390444160677" className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border hover:border-primary/30 transition-colors">
                <Phone size={18} className="text-primary" />
                <span className="text-sm font-medium">+39 0444 1620677</span>
              </a>
              <a href="mailto:sales@exlea.com" className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border hover:border-primary/30 transition-colors">
                <Mail size={18} className="text-primary" />
                <span className="text-sm font-medium">sales@exlea.com</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
