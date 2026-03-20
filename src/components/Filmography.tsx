import { motion } from 'motion/react';
import { Play } from 'lucide-react';

const roles = [
  {
    title: "Wednesday",
    year: "2022-Present",
    role: "Wednesday Addams",
    image: "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/wednesday_8.png",
    desc: "A coming-of-age supernatural mystery comedy focusing on Wednesday Addams' years as a high school student at Nevermore Academy.",
    trailer: "https://youtu.be/03u4xyj0TH4?si=DpOt5bPwScE98aNl"
  },
  {
    title: "Scream VI",
    year: "2023",
    role: "Tara Carpenter",
    image: "https://m.media-amazon.com/images/I/610nLwJl5VL.jpg",
    desc: "The survivors of the Ghostface killings leave Woodsboro behind and start a fresh chapter in New York City.",
    trailer: "https://youtu.be/h74AXqw4Opc?si=dZMER7x6Z5-qxzqx"
  },
  {
    title: "You",
    year: "2019",
    role: "Ellie Alves",
    image: "https://cdn.flickeringmyth.com/wp-content/uploads/2025/01/You-season-5-poster.jpg",
    desc: "A dangerously charming, intensely obsessive young man goes to extreme measures to insert himself into the lives of those he is transfixed by.",
    trailer: "https://youtu.be/v99ooSjCVhg?si=cScqugKlszdoASGL"
  },
  {
    title: "The Babysitter: Killer Queen",
    year: "2020",
    role: "Phoebe Atwell",
    image: "https://static1.srcdn.com/wordpress/wp-content/uploads/2023/05/the-babysitter-killer-queen-poster.jpg",
    desc: "A teen horror-comedy movie series, revolving around a boy Cole and his battle with the forces of evil.",
    trailer: "https://youtu.be/8WzUYkzRgBE?si=RKigHlpO2fnjgKAx"
  }
];

export function Filmography() {
  return (
    <section id="filmography" className="py-32 px-6 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">Spotlight</h2>
            <h3 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
              ICONIC <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">ROLES</span>
            </h3>
          </motion.div>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="#"
            className="text-zinc-400 hover:text-white uppercase tracking-widest text-sm font-medium border-b border-purple-500/30 pb-1 hover:border-purple-500 transition-colors"
          >
            View Full Filmography
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {roles.map((role, index) => (
            <motion.a
              href={role.trailer}
              target="_blank"
              rel="noopener noreferrer"
              key={role.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer block"
            >
              <img 
                src={role.image} 
                alt={role.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-50 group-hover:brightness-75"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-purple-400 font-mono text-sm uppercase tracking-wider">{role.year}</p>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Play className="w-4 h-4 text-white fill-white" />
                  </div>
                </div>
                <h4 className="text-3xl font-bold text-white mb-1">{role.title}</h4>
                <p className="text-xl text-zinc-300 font-light mb-4">{role.role}</p>
                <p className="text-zinc-400 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {role.desc}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
