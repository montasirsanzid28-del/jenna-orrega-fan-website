import { motion } from 'motion/react';
import { Calendar, Film, Tv } from 'lucide-react';

const projects = [
  {
    title: "Wednesday Season 3",
    type: "TV Series",
    status: "In Production",
    image: "https://i.ytimg.com/vi/03u4xyj0TH4/maxresdefault.jpg",
    description: "The highly anticipated third season of the hit Netflix series. Jenna returns as Wednesday Addams, exploring more supernatural mysteries at Nevermore Academy.",
    icon: Tv,
    trailer: "https://youtu.be/sgFNlnr2O8A?si=aYAUzaCwvFHtpAF4"
  },
  {
    title: "The Gallerist",
    type: "Feature Film",
    status: "Pre-Production",
    image: "https://media.themoviedb.org/t/p/w780/cQpTCPdaJCKm88BBuwJb5wecWZL.jpg",
    description: "Jenna Ortega stars in this upcoming feature film directed by Cathy Yan, following a desperate gallerist.",
    icon: Film,
    trailer: "#"
  },
  {
    title: "Klara and the Sun",
    type: "Feature Film",
    status: "Pre-Production",
    image: "https://litfind.bookscape.com/wp-content/uploads/2025/01/4-Klara-and-the-Sun.jpg",
    description: "Adaptation of Kazuo Ishiguro's dystopian sci-fi novel about an Artificial Friend designed to prevent loneliness.",
    icon: Film,
    trailer: "#"
  }
];

export function UpcomingProjects() {
  return (
    <section id="upcoming" className="py-32 px-6 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">What's Next</h2>
            <h3 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
              UPCOMING <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">PROJECTS</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.a
                href={project.trailer}
                target="_blank"
                rel="noopener noreferrer"
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-black border border-white/5 block"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-90" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-purple-400">
                      <Icon className="w-4 h-4" />
                      <span className="text-xs font-mono uppercase tracking-wider">{project.type}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
                      <Calendar className="w-3 h-3 text-zinc-300" />
                      <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">{project.status}</span>
                    </div>
                  </div>
                  <h4 className="text-3xl font-bold text-white mb-3">{project.title}</h4>
                  <p className="text-zinc-400 text-sm line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
