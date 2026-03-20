import { motion } from 'motion/react';

export function Biography() {
  return (
    <section id="biography" className="py-32 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 border border-purple-500/30 rounded-2xl transform -rotate-3" />
          <img 
            src="https://jenna-ortega.com/photos/albums/Appearances/2020s/2023/02%2026%2029th%20Annual%20Screen%20Actors%20Guild%20Awards%20-%20Arrivals/111.jpg"
            alt="Jenna Ortega Portrait"
            className="w-full h-[600px] object-cover object-top rounded-2xl relative z-10 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-6 right-6 z-20 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10">
            <p className="text-purple-400 font-mono text-sm uppercase tracking-widest">Born</p>
            <p className="text-white font-bold text-xl">Sep 27, 2002</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">The Journey</h2>
          <h3 className="text-5xl md:text-7xl font-bold mb-8 text-white tracking-tighter">
            BEYOND <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">THE SCREEN</span>
          </h3>
          
          <div className="space-y-6 text-zinc-400 text-lg leading-relaxed font-light">
            <p>
              Jenna Marie Ortega began her career as a child actor, receiving recognition for her role as Young Jane on The CW comedy-drama series Jane the Virgin. She had her breakthrough for starring as Harley Diaz in the Disney Channel series Stuck in the Middle.
            </p>
            <p>
              Transitioning to more mature roles, she garnered critical acclaim for her performance in the teen drama The Fallout, and solidified her status as a modern scream queen with starring roles in the slasher films X and Scream.
            </p>
            <p>
              In 2022, she achieved global superstardom starring as Wednesday Addams in the Netflix horror comedy series Wednesday, receiving nominations for a Golden Globe, a Primetime Emmy, and a Screen Actors Guild Award.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-12">
            <div>
              <p className="text-4xl font-bold text-white mb-2">40+</p>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Credits</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">15+</p>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Awards</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-2">40M+</p>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Followers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
