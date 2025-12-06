import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowDownRight, ArrowRight, Sun, Moon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../ThemeContext';

// Utility for classes
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

// Data for the galleries
const colorImages = [
  { 
    src: "https://images.unsplash.com/photo-1504198458649-3128b932f49e?q=80&w=1000&auto=format&fit=crop", 
    alt: "Neon Nights", 
    span: "md:col-span-1 md:row-span-1",
    orientation: "landscape",
    description: "A cyberpunk dreamscape captured in the heart of Tokyo. The neon lights reflect off the wet pavement, creating a symphony of color in the darkness."
  },
  { 
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop", 
    alt: "Parisian Light", 
    span: "md:col-span-1 md:row-span-2",
    orientation: "portrait",
    description: "Morning light filtering through the intricate architecture of Paris. The shadows play hide and seek with the limestone facades."
  },
  { 
    src: "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?q=80&w=1000&auto=format&fit=crop", 
    alt: "Autumn", 
    span: "md:col-span-2 md:row-span-1",
    orientation: "landscape",
    description: "The changing seasons bring a warmth to the forest. Leaves turn to gold and amber, carpeting the ground in a crunchy mosaic."
  },
  { 
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop", 
    alt: "Nature", 
    span: "md:col-span-1 md:row-span-1",
    orientation: "landscape",
    description: "Untouched wilderness where the air is crisp and the silence is only broken by the wind rustling through the trees."
  },
  { 
    src: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop", 
    alt: "Venice", 
    span: "md:col-span-1 md:row-span-1",
    orientation: "landscape",
    description: "The floating city at dusk. Gondolas bob gently in the canals as the sky turns a deep, romantic purple."
  },
  { 
    src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop", 
    alt: "Synthwave", 
    span: "md:col-span-2 md:row-span-2",
    orientation: "landscape",
    description: "A retro-futuristic vision brought to life. Sharp angles, bold colors, and a sense of nostalgia for a future that never was."
  },
];

const bwImages = [
  { 
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1000&auto=format&fit=crop", 
    alt: "Silent Forest", 
    span: "md:col-span-2 md:row-span-2",
    orientation: "landscape",
    description: "Monochrome majesty. The absence of color highlights the textures of the bark and the ethereal quality of the mist."
  },
  { 
    src: "https://images.unsplash.com/photo-1485550409059-9afb054cada4?q=80&w=1000&auto=format&fit=crop", 
    alt: "Geometry", 
    span: "md:col-span-1 md:row-span-1",
    orientation: "landscape",
    description: "Lines and angles converge to create a visual puzzle. Architecture stripped down to its purest mathematical form."
  },
  { 
    src: "https://images.unsplash.com/photo-1517816666814-a2c422cd4843?q=80&w=1000&auto=format&fit=crop", 
    alt: "Gaze", 
    span: "md:col-span-1 md:row-span-2",
    orientation: "portrait",
    description: "A portrait that looks back at you. The eyes tell a story of resilience and quiet contemplation."
  },
  { 
    src: "https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?q=80&w=1000&auto=format&fit=crop", 
    alt: "Cosmos", 
    span: "md:col-span-1 md:row-span-1",
    orientation: "landscape",
    description: "Staring into the void. The night sky captured in high contrast, revealing the infinite nature of our universe."
  },
  { 
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop", 
    alt: "Mist", 
    span: "md:col-span-1 md:row-span-1",
    orientation: "landscape",
    description: "Fog rolling over the hills, softening every edge and creating a dreamlike atmosphere where reality blurs."
  },
];

const concertImages = [
  { 
    src: "https://images.unsplash.com/photo-1459749411177-3c2ea11cf929?q=80&w=2000&auto=format&fit=crop", 
    alt: "Electric", 
    span: "md:col-span-2 md:row-span-1",
    orientation: "landscape",
    description: "The energy of the crowd meets the electricity of the stage. A moment of pure adrenaline captured in a single frame."
  },
  { 
    src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2000&auto=format&fit=crop", 
    alt: "The Crowd", 
    span: "md:col-span-1 md:row-span-1",
    orientation: "landscape",
    description: "Thousands of voices singing in unison. The collective joy of a live performance, visible in every raised hand."
  },
  { 
    src: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=2000&auto=format&fit=crop", 
    alt: "Lights", 
    span: "md:col-span-1 md:row-span-2",
    orientation: "portrait",
    description: "Stage lights cutting through the darkness, illuminating the performer in a halo of artificial glory."
  },
  { 
    src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=2000&auto=format&fit=crop", 
    alt: "Festival", 
    span: "md:col-span-2 md:row-span-1",
    orientation: "landscape",
    description: "Sunset at the main stage. The perfect end to a day of music, friends, and unforgettable memories."
  },
];

type Tab = 'color' | 'bw' | 'concerts';

export function Home() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<Tab>('color');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedImage, setSelectedImage] = useState<any>(null);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when image is selected
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedImage]);

  // Get current data based on tab
  const currentImages = activeTab === 'color' ? colorImages : activeTab === 'bw' ? bwImages : concertImages;
  
  const tabInfo = {
    color: { 
      number: '01', 
      label: 'COLOR', 
      title: 'Color', 
      desc: 'The world speaks in spectrums.',
      headerActiveClass: 'text-[#B35448] underline decoration-[#B35448]/40 underline-offset-4',
      stickyActiveClass: 'bg-[#B35448] text-white',
      textClass: 'text-[#B35448]'
    },
    bw: { 
      number: '02', 
      label: 'Monochrome', 
      title: 'Black & White', 
      desc: 'Stripped of color, revealing form.',
      headerActiveClass: 'text-foreground underline decoration-foreground/40 underline-offset-4',
      stickyActiveClass: 'bg-foreground text-background',
      textClass: 'text-foreground'
    },
    concerts: { 
      number: '03', 
      label: 'CONCERTS', 
      title: 'Concerts', 
      desc: 'Loud moments frozen in time.',
      headerActiveClass: 'text-[#605485] underline decoration-[#605485]/40 underline-offset-4',
      stickyActiveClass: 'bg-[#605485] text-white',
      textClass: 'text-[#605485]'
    }
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      
      {/* Navbar */}
      <nav className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-5 px-4 md:px-6 flex justify-between items-center border-b border-transparent", scrolled && "bg-background/90 backdrop-blur-sm border-border py-4")}>
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="z-50 relative block w-10 md:w-14">
          <img 
            src="https://ruben-mavarez.netlify.app/static/logo-ebf5f0a24588e2a70b8a296303a156ff.png" 
            alt="Just a life in" 
            className={cn("w-full h-full transition-all duration-300 hover:opacity-80 brightness-0 dark:invert", scrolled ? "" : "")} 
          />
        </a>

        <div className="flex items-center gap-6">
          {/* Desktop Nav - Tabs Control */}
          <div className="hidden md:flex items-center gap-1 font-mono text-xs tracking-widest uppercase text-foreground">
            {(['color', 'bw', 'concerts'] as Tab[]).map((tab) => (
              <div key={tab} className="flex items-center">
                <button 
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-3 py-1 transition-colors",
                    activeTab === tab ? tabInfo[tab].headerActiveClass : "hover:bg-foreground/5"
                  )}
                >
                  {tabInfo[tab].title}
                </button>
                {tab !== 'concerts' && <span className="text-foreground/20 mx-1">/</span>}
              </div>
            ))}
            <span className="text-foreground/20 mx-1">/</span>
            <Link to="/about" className="px-3 py-1 hover:text-foreground/60 transition-colors normal-case">Ruben</Link>
          </div>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="hidden md:flex p-2 rounded-full hover:bg-foreground/5 transition-colors z-50 relative text-foreground"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 md:hidden z-50 relative">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-foreground/5 transition-colors text-foreground"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="focus:outline-none text-foreground"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-background text-foreground z-40 flex flex-col items-center justify-center space-y-8 font-serif text-3xl italic"
          >
            {(['color', 'bw', 'concerts'] as Tab[]).map((tab) => (
              <button 
                key={tab}
                onClick={() => { setActiveTab(tab); setIsMenuOpen(false); }}
                className={cn("transition-colors", activeTab === tab ? cn("underline decoration-2 underline-offset-4", tabInfo[tab].textClass) : "")}
              >
                {tabInfo[tab].title}
              </button>
            ))}
            <Link to="/about" onClick={() => setIsMenuOpen(false)}>Ruben</Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 px-4 border-b border-border">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col items-end text-right md:items-center md:justify-center md:text-center space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-none text-foreground"
            >
              Just a life in
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-end md:items-center gap-4"
            >
              <div className="h-12 w-[1px] bg-foreground/20" />
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                [ Est. 2024 — Fragments of existence ]
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tab Navigation Bar (Sticky) */}
      <div className="sticky top-0 md:top-[73px] z-30 bg-background/95 backdrop-blur border-b border-border">
        <div className="grid grid-cols-3 divide-x divide-border">
          {(['color', 'bw', 'concerts'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative py-6 px-2 md:px-6 text-left transition-all duration-500 group overflow-hidden",
                activeTab === tab ? tabInfo[tab].stickyActiveClass : "hover:bg-muted text-foreground"
              )}
            >
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className={cn(
                  "flex flex-col font-mono text-xs md:text-sm uppercase tracking-widest",
                  activeTab === tab ? "opacity-100" : "opacity-60"
                )}>
                  <span>{tabInfo[tab].number} /</span>
                  <span>{tabInfo[tab].label}</span>
                </div>
                {activeTab === tab && <ArrowDownRight className="w-4 h-4 md:w-5 md:h-5" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area - Masonry Grid */}
      <section className="min-h-[80vh] px-4 md:px-8 py-12 bg-background">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="max-w-[1800px] mx-auto"
          >
            {/* Masonry Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[400px] md:auto-rows-[400px]">
              {currentImages.map((img, idx) => (
                <motion.div
                  key={`${activeTab}-${idx}`}
                  onClick={() => setSelectedImage(img)}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={cn(
                    "relative group overflow-hidden bg-gray-100 cursor-pointer",
                    img.span // Apply the span classes (col-span-X row-span-Y)
                  )}
                >
                  <img 
                    src={img.src} 
                    alt={img.alt}
                    className={cn(
                      "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                      activeTab === 'bw' ? "grayscale contrast-125" : ""
                    )}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-end p-6 opacity-0 group-hover:opacity-100">
                    <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="font-serif italic text-xl block">{img.alt}</span>
                      <span className="font-mono text-[10px] tracking-widest opacity-80 uppercase">View Project</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Image Detail Overlay */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[60] bg-background flex flex-col"
          >
             {/* Close Button Header - Fixed height and always visible */}
             <div className="shrink-0 h-16 md:h-20 flex items-center justify-end px-4 md:px-8 bg-background z-20">
               <button
                 onClick={() => setSelectedImage(null)}
                 className="p-2 hover:bg-foreground/5 rounded-full transition-colors group"
               >
                 <X className="w-8 h-8 md:w-10 md:h-10 text-foreground group-hover:rotate-90 transition-transform duration-300" />
               </button>
             </div>

             <div className="flex-1 overflow-y-auto w-full">
                <div className="min-h-full flex items-center justify-center p-4 md:p-12 pb-24">
                  <div className={cn(
                    "w-full max-w-7xl mx-auto flex gap-8 md:gap-16 lg:gap-24",
                    selectedImage.orientation === 'portrait'
                      ? "flex-col md:flex-row items-center md:items-center justify-center" // Portrait: Side by side
                      : "flex-col items-center" // Landscape: Stacked
                  )}>
                     {/* Image Container */}
                     <motion.div 
                       initial={{ opacity: 0, scale: 0.95, y: 20 }}
                       animate={{ opacity: 1, scale: 1, y: 0 }}
                       transition={{ delay: 0.1, duration: 0.5 }}
                       className={cn(
                         "relative shrink-0",
                         selectedImage.orientation === 'portrait'
                           ? "w-full md:w-auto md:h-[85vh] max-w-xl" 
                           : "w-full md:w-[90%]" 
                       )}
                     >
                        <img
                          src={selectedImage.src}
                          alt={selectedImage.alt}
                          className={cn(
                            "shadow-2xl object-cover bg-muted",
                            selectedImage.orientation === 'portrait'
                              ? "w-full h-auto md:w-auto md:h-full max-h-[85vh]"
                              : "w-full h-auto max-h-[70vh]"
                          )}
                        />
                     </motion.div>

                     {/* Content Container */}
                     <motion.div 
                       initial={{ opacity: 0, x: 20 }}
                       animate={{ opacity: 1, x: 0 }}
                       transition={{ delay: 0.3, duration: 0.5 }}
                       className={cn(
                         "flex flex-col gap-8",
                         selectedImage.orientation === 'portrait'
                           ? "w-full md:w-[400px] shrink-0"
                           : "w-full md:w-[90%] md:flex-row md:items-start md:justify-between"
                       )}
                     >
                        <div className="space-y-6 max-w-xl">
                          <div>
                            <h2 className="font-serif text-4xl md:text-5xl italic mb-2 text-foreground">{selectedImage.alt}</h2>
                            <div className="h-1 w-20 bg-foreground/10" />
                          </div>
                          <p className="font-mono text-sm leading-relaxed text-muted-foreground tracking-wide text-justify">
                            {selectedImage.description}
                          </p>
                        </div>

                        <div className={cn(
                          "flex flex-col gap-4 shrink-0",
                          selectedImage.orientation === 'portrait' ? "w-full" : "w-full md:w-auto md:min-w-[280px]"
                        )}>
                          <button 
                            onClick={() => navigate('/request-print', { state: { image: selectedImage } })}
                            className="bg-foreground text-background px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#B35448] hover:text-white transition-colors duration-300 text-center"
                          >
                            Request a signed print
                          </button>
                          <a 
                            href={selectedImage.src}  
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="border border-foreground px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors duration-300 text-center flex items-center justify-center gap-2 text-foreground"
                          >
                            Download free in Unsplash
                            <ArrowRight className="w-3 h-3 -rotate-45" />
                          </a>
                        </div>
                     </motion.div>
                  </div>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <section className="py-24 px-4 md:px-12 border-t border-border bg-background text-foreground">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 md:items-start">
            <div className="w-24 h-24 border border-foreground rounded-full flex items-center justify-center shrink-0 animate-spin-slow">
              <ArrowRight className="w-8 h-8 -rotate-45" />
            </div>
            <div className="space-y-8">
              <p className="font-serif text-3xl md:text-5xl leading-tight">
                "Photography is the art of frozen time... the ability to store emotion and feelings within a frame."
              </p>
              <div className="flex gap-8 font-mono text-xs uppercase tracking-widest pt-8 border-t border-foreground/10">
                <span>© 2024 Just a life in</span>
                <a href="#" className="hover:underline">Instagram</a>
                <a href="#" className="hover:underline">Contact</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
