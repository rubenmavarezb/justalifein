import { motion } from 'framer-motion';

const images = [
  { src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1000&auto=format&fit=crop", alt: "Silent Forest" },
  { src: "https://images.unsplash.com/photo-1485550409059-9afb054cada4?q=80&w=1000&auto=format&fit=crop", alt: "Geometry" },
  { src: "https://images.unsplash.com/photo-1517816666814-a2c422cd4843?q=80&w=1000&auto=format&fit=crop", alt: "Gaze" },
  { src: "https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?q=80&w=1000&auto=format&fit=crop", alt: "Cosmos" },
  { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop", alt: "Mist" },
];

export function BlackAndWhite() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-12 px-6 md:px-12 lg:px-24">
      <div className="flex flex-col lg:flex-row gap-16">
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/3 lg:sticky lg:top-32 h-fit"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-light text-black mb-8 leading-tight">
            Black<br/>& White
          </h1>
          <div className="w-12 h-[1px] bg-black mb-8"></div>
          <p className="text-gray-500 font-sans font-light tracking-wide leading-relaxed mb-8">
            Stripped of color, photography reveals its bones. Texture, contrast, and light become the subject. A quiet observation of the world's form.
          </p>
        </motion.div>

        <div className="lg:w-2/3 flex flex-col gap-16">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full"
            >
              <div className="aspect-[4/5] md:aspect-[3/2] overflow-hidden bg-gray-100">
                <img 
                  src={img.src} 
                  alt={img.alt}
                  className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
              <p className="mt-4 font-serif italic text-right text-gray-400 text-sm">{img.alt}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}