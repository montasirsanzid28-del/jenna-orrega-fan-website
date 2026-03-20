import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#050505] z-10" />
        <img 
          src="https://lh3.googleusercontent.com/blogger_img_proxy/AEn0k_t5EZLO5W9n0zXT6V4SnwiuqPancLdU-xIHoQpA-bS8wDIhU0DcEX573ineFUycy55uGOYDyT5G6cI7eIPE2hNE2c4MfwxaA_sU3mLvZJfs8ngV-m5KUZc_DIOOwfs0BZZwQJchCqud=w1200-h630-p-k-no-nu"
          alt="Jenna Ortega Hero"
          className="w-full h-full object-cover object-top filter brightness-75 contrast-125"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8 flex justify-center"
        >
          <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-mono uppercase tracking-widest text-zinc-400">
            A fan tribute <span className="text-purple-500 mx-2">|</span> Created by Mont
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500 drop-shadow-[0_0_30px_rgba(176,38,255,0.3)]">
            JENNA
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-purple-900 -mt-4 md:-mt-8 drop-shadow-[0_0_40px_rgba(176,38,255,0.5)]">
            ORTEGA
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="text-xl md:text-3xl font-light tracking-widest text-zinc-300 uppercase"
        >
          Celebrating the most beautiful person
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a href="#biography" className="px-8 py-4 rounded-full bg-white text-black font-semibold uppercase tracking-wider hover:bg-purple-500 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(176,38,255,0.6)] w-full sm:w-auto">
            Discover More
          </a>
          <a href="#gallery" className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold uppercase tracking-wider hover:bg-white/10 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto">
            View Gallery
          </a>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-pulse">
        <div className="w-[2px] h-24 bg-gradient-to-b from-purple-500 to-transparent" />
      </div>
    </section>
  );
}
