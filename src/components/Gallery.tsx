import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const images = [
  "https://tse4.mm.bing.net/th/id/OIP.0T9m6Aw4-X15-_jpUcNtvQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://www.usmagazine.com/wp-content/uploads/2022/12/Jenna-Ortega-16-Nov-2022.jpg?quality=86&strip=all",
  "https://tse1.mm.bing.net/th/id/OIP.HK7f4QCVRinM060eoMtuCwHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://i.pinimg.com/originals/6f/41/24/6f41249a8154dcbf858f170de6803c03.jpg",
  "https://th.bing.com/th?id=OIF.36zB2XC63i1bak63Pmi1%2fQ&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse1.explicit.bing.net/th/id/OIP.Irk8cO9hqduElUna3dakdgHaID?rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://jennaortega.world/wp-content/uploads/2025/10/G4DjDWVWkAAoWLk-683x1024.jpg",
  "https://jennaortega.world/wp-content/uploads/2025/10/Jenna-Ortega-180455-684x1024.jpg",
  "https://jennaortega.world/wp-content/uploads/2025/10/G3qIn_RXkAAvx7U-682x1024.jpg",
  "https://jennaortega.world/wp-content/uploads/2025/11/G400ir9W4AAJ-0F-691x1024.jpg"
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length);
    }
  };

  return (
    <section id="gallery" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">Visuals</h2>
          <h3 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">GALLERY</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((src, index) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-purple-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/20">
                  <Maximize2 className="w-5 h-5 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            
            <button 
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              src={images[selectedImage]}
              alt={`Gallery image ${selectedImage + 1}`}
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-[0_0_50px_rgba(176,38,255,0.15)]"
              referrerPolicy="no-referrer"
            />

            <button 
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 font-mono text-sm tracking-widest">
              {selectedImage + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
