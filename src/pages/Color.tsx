import { motion } from 'framer-motion';

const images = [
  { src: "https://images.unsplash.com/photo-1504198458649-3128b932f49e?q=80&w=1000&auto=format&fit=crop", alt: "Neon Nights", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop", alt: "Parisian Light", span: "col-span-1 row-span-2" },
  { src: "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?q=80&w=1000&auto=format&fit=crop", alt: "Autumn", span: "col-span-2 row-span-1" },
  { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop", alt: "Nature", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop", alt: "Venice", span: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop", alt: "Synthwave", span: "col-span-2 row-span-2" },
];

export function Color() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-12 px-6 md:px-12 lg:px-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <h1 className="font-serif text-5xl md:text-7xl font-light italic text-black mb-4">Color</h1>
        <p className="text-gray-500 max-w-lg font-sans font-light tracking-wide">
          The world speaks in spectrums. A collection of vibrant moments.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className={`relative group overflow-hidden bg-gray-100 ${img.span}`}
          >
            <img 
              src={img.src} 
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-end p-6 opacity-0 group-hover:opacity-100">
              <span className="text-white font-serif italic text-lg">{img.alt}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}