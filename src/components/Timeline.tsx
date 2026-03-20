import { motion } from 'motion/react';

const timelineEvents = [
  {
    year: "2012",
    title: "Acting Debut",
    description: "Made her acting debut with a minor guest appearance in the sitcom Rob."
  },
  {
    year: "2014",
    title: "Jane the Virgin",
    description: "Gained recognition for her role as Young Jane on The CW comedy-drama series."
  },
  {
    year: "2016",
    title: "Stuck in the Middle",
    description: "Breakthrough role starring as Harley Diaz in the Disney Channel series."
  },
  {
    year: "2019",
    title: "You",
    description: "Starred as Ellie Alves in the second season of the Netflix thriller series."
  },
  {
    year: "2021",
    title: "The Fallout",
    description: "Received critical acclaim for her performance in the teen drama film."
  },
  {
    year: "2022",
    title: "Wednesday & Scream",
    description: "Achieved global superstardom as Wednesday Addams and solidified her status as a scream queen."
  }
];

export function Timeline() {
  return (
    <section className="py-32 px-6 relative bg-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">Evolution</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
            CAREER <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">TIMELINE</span>
          </h3>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-900 via-purple-500 to-purple-900 md:-translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[20px] md:left-1/2 top-0 md:top-1/2 w-4 h-4 rounded-full bg-black border-2 border-purple-500 md:-translate-x-1/2 md:-translate-y-1/2 z-10 shadow-[0_0_15px_rgba(176,38,255,0.8)]" />

                {/* Content */}
                <div className={`ml-16 md:ml-0 w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16 md:text-right'}`}>
                  <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl hover:border-purple-500/30 transition-colors group">
                    <span className="text-purple-400 font-mono text-xl font-bold mb-2 block group-hover:text-purple-300 transition-colors">{event.year}</span>
                    <h4 className="text-2xl font-bold text-white mb-2">{event.title}</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
