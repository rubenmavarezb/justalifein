import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, X } from 'lucide-react';

// Utility for classes
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export function RequestPrint() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Get the image from state, or redirect if accessed directly without state
  const image = location.state?.image;

  useEffect(() => {
    if (!image) {
      navigate('/');
    }
  }, [image, navigate]);

  if (!image) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-5 px-4 md:px-6 flex justify-between items-center bg-background/90 backdrop-blur-sm border-b border-border/50">
        <Link to="/" className="block w-10 md:w-14 hover:opacity-80 transition-opacity">
          <img 
            src="https://ruben-mavarez.netlify.app/static/logo-ebf5f0a24588e2a70b8a296303a156ff.png" 
            alt="Just a life in" 
            className="w-full h-auto brightness-0 dark:invert transition-all duration-300" 
          />
        </Link>
        
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-foreground/5 rounded-full transition-colors group"
          aria-label="Close"
        >
          <X className="w-6 h-6 text-foreground group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </nav>

      <main className="flex-1 flex items-center justify-center p-4 md:p-8 pt-24 md:pt-24">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          
          {/* Left Column: Image Preview */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full flex flex-col gap-4 order-2 md:order-1"
          >
             <div className="relative aspect-[4/3] md:aspect-auto md:h-[70vh] overflow-hidden bg-muted shadow-xl">
               <img 
                 src={image.src} 
                 alt={image.alt}
                 className="w-full h-full object-cover"
               />
             </div>
             <div className="font-serif text-2xl italic text-center md:text-left md:hidden text-foreground">
               {image.alt}
             </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-md mx-auto md:mx-0 order-1 md:order-2"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-2 text-center md:text-left">
                    <h1 className="font-serif text-4xl md:text-5xl italic text-foreground">Request a Print</h1>
                    <p className="font-mono text-sm text-muted-foreground tracking-wide">
                      You are requesting a signed print of <span className="text-foreground font-medium">"{image.alt}"</span>
                    </p>
                    <div className="h-1 w-20 bg-foreground/10 mx-auto md:mx-0 mt-4" />
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="text-xs uppercase tracking-widest text-muted-foreground">First Name</label>
                        <input 
                          required
                          type="text" 
                          id="firstName"
                          className="w-full bg-transparent border-b border-input py-2 px-1 text-sm focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground/50"
                          placeholder="Jane"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="lastName" className="text-xs uppercase tracking-widest text-muted-foreground">Last Name</label>
                        <input 
                          required
                          type="text" 
                          id="lastName"
                          className="w-full bg-transparent border-b border-input py-2 px-1 text-sm focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground/50"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                      <input 
                        required
                        type="email" 
                        id="email"
                        className="w-full bg-transparent border-b border-input py-2 px-1 text-sm focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground/50"
                        placeholder="jane@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-xs uppercase tracking-widest text-muted-foreground">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        id="phone"
                        className="w-full bg-transparent border-b border-input py-2 px-1 text-sm focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground/50"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    <div className="pt-4">
                      <button 
                        type="submit"
                        className="w-full bg-foreground text-background py-4 font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#B35448] hover:text-white transition-colors duration-300"
                      >
                        Send Request
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 py-12 bg-card p-8 shadow-sm border border-border"
                >
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-8 h-8" />
                  </div>
                  <h2 className="font-serif text-3xl italic text-foreground">Request Sent</h2>
                  <p className="font-mono text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                    Thank you for your interest. We will be in touch with you shortly to discuss the details of your signed print.
                  </p>
                  <button 
                    onClick={() => navigate('/')}
                    className="inline-flex items-center gap-2 border-b border-foreground pb-1 text-xs uppercase tracking-widest hover:opacity-60 transition-opacity mt-4 text-foreground"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    Back to Gallery
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </main>
    </div>
  );
}