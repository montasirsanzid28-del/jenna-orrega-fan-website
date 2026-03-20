import { motion } from 'motion/react';
import { PlayCircle } from 'lucide-react';

const interviews = [
  {
    title: "The Tonight Show Starring Jimmy Fallon",
    publication: "NBC",
    date: "Jan 2026",
    image: "https://i.ytimg.com/vi/4j2lkfEET-0/maxresdefault.jpg",
    link: "https://youtu.be/4j2lkfEET-0?si=qiX-dUrV3YwP5gL0"
  },
  {
    title: "Vogue Cover Story & Interview",
    publication: "Vogue Magazine",
    date: "Feb 2026",
    image: "https://i.ytimg.com/vi/RxyyqyczwgU/maxresdefault.jpg",
    link: "https://youtu.be/RxyyqyczwgU?si=nyN0swsHyyUqbVvs"
  },
  {
    title: "Hot Ones - Season 23",
    publication: "First We Feast",
    date: "Mar 2026",
    image: "https://i.ytimg.com/vi/UGuC6wunr-I/maxresdefault.jpg",
    link: "https://youtu.be/UGuC6wunr-I?si=-PCY9bx1SIw7ypNw"
  }
];

export function Interviews() {
  return (
    <section id="interviews" className="py-32 px-6 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">Press & Media</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
            LATEST <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">INTERVIEWS</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {interviews.map((interview, index) => (
            <motion.a
              href={interview.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-video mb-6">
                <img 
                  src={interview.image} 
                  alt={interview.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <PlayCircle className="w-16 h-16 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100" />
                </div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-400">{interview.publication}</span>
                <span className="w-1 h-1 rounded-full bg-zinc-600" />
                <span className="text-xs text-zinc-500 font-mono">{interview.date}</span>
              </div>
              <h4 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-2">
                {interview.title}
              </h4>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
