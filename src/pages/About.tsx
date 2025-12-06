import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Instagram, Twitter, ArrowLeft } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-24 px-6 relative">
      <Link to="/" className="absolute top-8 left-6 md:left-12 md:top-12 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-mono text-xs uppercase tracking-widest">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="order-2 md:order-1"
        >
          <div className="aspect-[4/5] bg-muted relative overflow-hidden">
             <img 
               src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
               alt="Portrait"
               className="w-full h-full object-cover grayscale sepia-[0.2]"
             />
          </div>
          <div className="flex gap-6 mt-8 justify-center md:justify-start">
            <a href="#" className="hover:text-foreground transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-foreground transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-foreground transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="order-1 md:order-2 space-y-8"
        >
          <h1 className="font-serif text-5xl md:text-6xl italic font-light text-foreground">Ruben</h1>
          <div className="space-y-6 font-sans font-light leading-loose text-lg text-muted-foreground">
            <p>
              I am a visual storyteller based in nowhere. My work is an exploration of the unseen currents that move through our daily lives—the quiet moments in a chaotic city, the hidden geometry of architecture, and the raw emotion of live performance.
            </p>
            <p>
              "JustALifeIn" is more than a portfolio; it is a journal of existence. I believe that photography is not just about capturing light, but about capturing time itself.
            </p>
          </div>
          
          <div className="pt-8 border-t border-border">
            <h3 className="font-serif text-xl mb-4 text-foreground">Selected Clients</h3>
            <ul className="grid grid-cols-2 gap-4 font-sans text-sm text-muted-foreground uppercase tracking-wider">
              <li>Vogue Italia</li>
              <li>Rolling Stone</li>
              <li>Architecture Digest</li>
              <li>Sony Music</li>
            </ul>
          </div>
        </motion.div>

      </div>
    </div>
  );
}