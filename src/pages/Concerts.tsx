import { motion } from 'framer-motion';

const images = [
  { src: "https://images.unsplash.com/photo-1459749411177-3c2ea11cf929?q=80&w=2000&auto=format&fit=crop", alt: "Electric" },
  { src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2000&auto=format&fit=crop", alt: "The Crowd" },
  { src: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=2000&auto=format&fit=crop", alt: "Lights" },
  { src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=2000&auto=format&fit=crop", alt: "Festival" },
];

export function Concerts() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <section className="h-[70vh] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2000&auto=format&fit=crop"
             alt="Concert Background"
             className="w-full h-full object-cover opacity-30 blur-sm"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black"></div>
        </div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="font-sans font-black text-6xl md:text-9xl tracking-tighter uppercase z-10 mix-blend-overlay text-center"
        >
          Live <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Loud</span>
        </motion.h1>
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-32 space-y-32">
        {images.map((img, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center`}
          >
            <div className="w-full md:w-2/3 aspect-video overflow-hidden bg-neutral-900">
              <img 
                src={img.src} 
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="w-full md:w-1/3 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold font-sans uppercase tracking-wide mb-4">{img.alt}</h2>
              <p className="text-gray-400 font-mono text-sm">
                1/125s &bull; f/2.8 &bull; ISO 3200
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}