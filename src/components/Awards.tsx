import { motion } from 'motion/react';
import { Trophy, Star, Award } from 'lucide-react';

const awards = [
  {
    year: "2023",
    ceremony: "MTV Movie & TV Awards",
    category: "Best Performance in a Show",
    project: "Wednesday",
    result: "Won",
    icon: Trophy
  },
  {
    year: "2023",
    ceremony: "Golden Globe Awards",
    category: "Best Actress – Television Series Musical or Comedy",
    project: "Wednesday",
    result: "Nominated",
    icon: Star
  },
  {
    year: "2023",
    ceremony: "Screen Actors Guild Awards",
    category: "Outstanding Performance by a Female Actor in a Comedy Series",
    project: "Wednesday",
    result: "Nominated",
    icon: Award
  },
  {
    year: "2024",
    ceremony: "Primetime Emmy Awards",
    category: "Outstanding Lead Actress in a Comedy Series",
    project: "Wednesday",
    result: "Nominated",
    icon: Star
  }
];

export function Awards() {
  return (
    <section id="awards" className="py-32 px-6 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">Recognition</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
            AWARDS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">HONORS</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, index) => {
            const Icon = award.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-purple-500/20 transition-colors" />
                <Icon className={`w-10 h-10 mb-6 ${award.result === 'Won' ? 'text-yellow-500' : 'text-purple-400'}`} />
                <div className="text-sm font-mono text-zinc-400 mb-2">{award.year}</div>
                <h4 className="text-xl font-bold text-white mb-2">{award.ceremony}</h4>
                <p className="text-sm text-zinc-300 mb-4">{award.category}</p>
                <div className="mt-auto">
                  <div className="text-xs uppercase tracking-wider text-purple-400 mb-1">{award.project}</div>
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${award.result === 'Won' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-white/10 text-zinc-300'}`}>
                    {award.result}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
