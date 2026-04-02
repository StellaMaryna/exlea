import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X, Monitor, Apple, Headset, ExternalLink, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import exleaLogo from "@/assets/exlea-logo.png";

interface DropdownItem {
  label: string;
  href: string;
  external?: boolean;
  icon?: React.ReactNode;
  children?: DropdownItem[];
}

interface NavDropdown {
  label: string;
  items: DropdownItem[];
}

const navDropdowns: NavDropdown[] = [
  {
    label: "Tecnologie",
    items: [
      { label: "Briedoo", href: "/tecnologie/briedoo" },
      { label: "SilverVR", href: "/tecnologie/silvervr" },
      { label: "Pano2VR", href: "/tecnologie/pano2vr" },
      { label: "SimLab", href: "/tecnologie/simlab" },
      { label: "Invelon", href: "/tecnologie/invelon" },
    ],
  },
  {
    label: "Progetti",
    items: [
      { label: "Amperry", href: "/progetti/amperry" },
      { label: "WGdrones", href: "/progetti/wgdrones" },
    ],
  },
  {
    label: "Software",
    items: [
      {
        label: "Briedoo",
        href: "#",
        children: [
          { label: "Controller Windows", href: "https://auraimmersive.filecamp.com/s/o/Briedoo-Controller-PC", external: true, icon: <Monitor size={14} /> },
          { label: "Controller MAC", href: "https://auraimmersive.filecamp.com/s/o/Briedoo-Controller-MAC", external: true, icon: <Apple size={14} /> },
          { label: "Player PICO", href: "https://auraimmersive.filecamp.com/s/o/Briedoo-Client-PICO", external: true, icon: <Headset size={14} /> },
          { label: "Manager Windows", href: "https://auraimmersive.filecamp.com/s/o/Briedoo-Manager-PC", external: true, icon: <Monitor size={14} /> },
          { label: "Manager MAC", href: "https://auraimmersive.filecamp.com/s/o/Briedoo-Manager-MAC", external: true, icon: <Apple size={14} /> },
        ],
      },
      {
        label: "Virtuapoint",
        href: "#",
        children: [
          { label: "Controller Windows", href: "https://auraimmersive.filecamp.com/s/o/VirtuaPoint-Controller-PC", external: true, icon: <Monitor size={14} /> },
          { label: "Controller MAC", href: "https://auraimmersive.filecamp.com/s/o/VirtuaPoint-Controller-MAC", external: true, icon: <Apple size={14} /> },
          { label: "Player PICO", href: "https://auraimmersive.filecamp.com/s/o/VirtuaPoint-Client-PICO", external: true, icon: <Headset size={14} /> },
          { label: "Manager Windows", href: "https://auraimmersive.filecamp.com/s/o/VirtuaPoint-Manager-PC", external: true, icon: <Monitor size={14} /> },
          { label: "Manager MAC", href: "https://auraimmersive.filecamp.com/s/o/VirtuaPoint-Manager-MAC", external: true, icon: <Apple size={14} /> },
        ],
      },
      { label: "Pano2VR", href: "https://ggnome.com/pano2vr/", external: true },
      { label: "SimLab Composer", href: "https://www.simlab-soft.com/3d-products/simlab-composer-main.aspx", external: true },
    ],
  },
  {
    label: "Manuali",
    items: [
      { label: "Briedoo", href: "https://auraimmersive.filecamp.com/s/o/Briedoo", external: true },
      { label: "Virtuapoint", href: "https://auraimmersive.filecamp.com/s/o/VirtuaPoint", external: true },
    ],
  },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [mobileSubExpanded, setMobileSubExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const renderLink = (item: DropdownItem) => {
    if (item.external) {
      return (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-muted rounded-lg transition-colors"
        >
          {item.icon}
          <span>{item.label}</span>
          <ExternalLink size={12} className="ml-auto opacity-40" />
        </a>
      );
    }
    return (
      <Link
        key={item.label}
        to={item.href}
        className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-muted rounded-lg transition-colors"
        onClick={() => { setActiveDropdown(null); setActiveSubDropdown(null); }}
      >
        {item.icon}
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-foreground/5" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="flex items-center">
          <img src={exleaLogo} alt="EXLEA" className="h-7" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navDropdowns.map((dropdown) => (
            <div
              key={dropdown.label}
              className="relative"
              onMouseEnter={() => { setActiveDropdown(dropdown.label); setActiveSubDropdown(null); }}
              onMouseLeave={() => { setActiveDropdown(null); setActiveSubDropdown(null); }}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors rounded-lg">
                {dropdown.label}
                <ChevronDown size={14} className={`transition-transform ${activeDropdown === dropdown.label ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === dropdown.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-1 min-w-[220px] glass rounded-xl shadow-xl shadow-foreground/5 p-2"
                  >
                    {dropdown.items.map((item) =>
                      item.children ? (
                        <div
                          key={item.label}
                          className="relative"
                          onMouseEnter={() => setActiveSubDropdown(item.label)}
                          onMouseLeave={() => setActiveSubDropdown(null)}
                        >
                          <button className="flex items-center justify-between w-full px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-muted rounded-lg transition-colors">
                            <span className="font-medium">{item.label}</span>
                            <ChevronDown size={12} className="-rotate-90" />
                          </button>
                          <AnimatePresence>
                            {activeSubDropdown === item.label && (
                              <motion.div
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -8 }}
                                transition={{ duration: 0.15 }}
                                className="absolute left-full top-0 ml-1 min-w-[220px] glass rounded-xl shadow-xl shadow-foreground/5 p-2"
                              >
                                {item.children.map(renderLink)}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        renderLink(item)
                      )
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          <Link to="/contenuti-demo" className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors rounded-lg">
            Contenuti Demo
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/#contatti"
            className="gradient-bg text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Contattaci
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-border/50 overflow-hidden"
          >
            <div className="p-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {navDropdowns.map((dropdown) => (
                <div key={dropdown.label}>
                  <button
                    className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-foreground/80 hover:text-foreground rounded-lg"
                    onClick={() => setMobileExpanded(mobileExpanded === dropdown.label ? null : dropdown.label)}
                  >
                    {dropdown.label}
                    <ChevronDown size={14} className={`transition-transform ${mobileExpanded === dropdown.label ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileExpanded === dropdown.label && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-4 overflow-hidden"
                      >
                        {dropdown.items.map((item) =>
                          item.children ? (
                            <div key={item.label}>
                              <button
                                className="flex items-center justify-between w-full px-4 py-2.5 text-sm text-foreground/70 rounded-lg"
                                onClick={() => setMobileSubExpanded(mobileSubExpanded === item.label ? null : item.label)}
                              >
                                <span className="font-medium">{item.label}</span>
                                <ChevronDown size={12} className={`transition-transform ${mobileSubExpanded === item.label ? "rotate-180" : ""}`} />
                              </button>
                              <AnimatePresence>
                                {mobileSubExpanded === item.label && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="pl-4 overflow-hidden"
                                  >
                                    {item.children.map((child) => (
                                      <a
                                        key={child.label}
                                        href={child.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 text-sm text-foreground/60 hover:text-primary"
                                        onClick={() => setMobileOpen(false)}
                                      >
                                        {child.icon}
                                        {child.label}
                                      </a>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : item.external ? (
                            <a
                              key={item.label}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground/60 hover:text-primary"
                              onClick={() => setMobileOpen(false)}
                            >
                              {item.label}
                              <ExternalLink size={12} className="opacity-40" />
                            </a>
                          ) : (
                            <Link
                              key={item.label}
                              to={item.href}
                              className="block px-4 py-2.5 text-sm text-foreground/60 hover:text-primary"
                              onClick={() => setMobileOpen(false)}
                            >
                              {item.label}
                            </Link>
                          )
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <Link
                to="/contenuti-demo"
                className="block px-4 py-3 text-sm font-medium text-foreground/80 hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                Contenuti Demo
              </Link>
              <div className="pt-3 border-t border-border/50">
                <Link
                  to="/#contatti"
                  className="block text-center gradient-bg text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold"
                  onClick={() => setMobileOpen(false)}
                >
                  Contattaci
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
