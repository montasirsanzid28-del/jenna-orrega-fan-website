import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, Heart, Share2 } from 'lucide-react';

const news = [
  {
    date: "Mar 15, 2026",
    title: "Jenna Ortega to Star in New Sci-Fi Thriller",
    category: "Casting",
    image: "https://tse4.mm.bing.net/th/id/OIP.ua6WYXDGtbonvSjOanWYGAAAAA?w=300&h=300&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    date: "Feb 28, 2026",
    title: "Wednesday Season 2 Wraps Filming in Ireland",
    category: "TV Series",
    image: "https://tse1.mm.bing.net/th/id/OIP.Ad9GKw11B5d6GqAyHYUzkQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    date: "Jan 10, 2026",
    title: "Red Carpet Look: Golden Globes 2026",
    category: "Style",
    image: "https://tse3.mm.bing.net/th/id/OIP.eQ-2N4Gz-5UoJTE1mere3gHaLH?rs=1&pid=ImgDetMain&o=7&rm=3"
  }
];

export function NewsAndCommunity() {
  return (
    <section id="news" className="py-32 px-6 bg-zinc-950 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* News Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">Updates</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
                LATEST <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">NEWS</span>
              </h3>
            </motion.div>

            <div className="space-y-8">
              {news.map((item, index) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group flex gap-6 items-center cursor-pointer"
                >
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">{item.category}</span>
                      <span className="text-xs text-zinc-500">{item.date}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-2 mb-2">{item.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-zinc-400 group-hover:text-white transition-colors">
                      Read More <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Community Section */}
          <div id="community">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">Connect</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
                FAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">COMMUNITY</span>
              </h3>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-black/50 border border-white/10 rounded-2xl p-8 backdrop-blur-md relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                      <MessageSquare className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">Discord Server</h4>
                      <p className="text-sm text-zinc-400">Join 50,000+ fans</p>
                    </div>
                  </div>
                  <a href="https://discord.gg/EfPwsuY8" target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full bg-white text-black text-sm font-bold uppercase tracking-wider hover:bg-purple-500 hover:text-white transition-colors">
                    Join Now
                  </a>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-white">@jackmcd_2008</span>
                      <span className="text-xs text-zinc-500">2h ago</span>
                    </div>
                    <p className="text-sm text-zinc-300 mb-3">jenna was in scream 6 i was in love with this</p>
                    <div className="flex items-center gap-4 text-zinc-500">
                      <button className="flex items-center gap-1 hover:text-purple-400 transition-colors"><Heart className="w-4 h-4" /> 245</button>
                      <button className="flex items-center gap-1 hover:text-white transition-colors"><MessageSquare className="w-4 h-4" /> 12</button>
                      <button className="flex items-center gap-1 hover:text-white transition-colors"><Share2 className="w-4 h-4" /> Share</button>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-white">@enidsinclai</span>
                      <span className="text-xs text-zinc-500">5h ago</span>
                    </div>
                    <p className="text-sm text-zinc-300 mb-3"> Jenna Ortega ahead of 2026 Actor Awards bts backstage,she looked so good!</p>
                    <div className="flex items-center gap-4 text-zinc-500">
                      <button className="flex items-center gap-1 hover:text-purple-400 transition-colors"><Heart className="w-4 h-4" /> 89</button>
                      <button className="flex items-center gap-1 hover:text-white transition-colors"><MessageSquare className="w-4 h-4" /> 34</button>
                      <button className="flex items-center gap-1 hover:text-white transition-colors"><Share2 className="w-4 h-4" /> Share</button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
