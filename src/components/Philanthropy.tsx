import { motion } from 'motion/react';
import { HeartHandshake, Globe, Users } from 'lucide-react';

const causes = [
  {
    title: "UNAIDS Ambassador & Cancer Fundraising",
    description: "Working to help end the AIDS epidemic and supporting those living with HIV. In 2016, Jenna organized a meet-and-greet to raise money for 5-year-old Riley Rose Sherman, who was battling neuroblastoma. The event raised $4100.00. Jenna's friend Desirae \"Desi\" Cechin – who much like Riley Rose garnered much support from the community – died at age 6 after a two-year battle with the same type of cancer.",
    image: "https://www.unaids.org/sites/default/files/styles/large/public/2025-04/20170510_we-day01_800x449px.jpg?itok=XrWBr7SC",
    link: "https://www.unaids.org/en/aboutunaids/unaidsambassadors/jenna-ortega",
    icon: Globe
  },
  {
    title: "Social Activism & Anti-Bullying",
    description: "Advocating for kindness, acceptance, and inclusion among youth, and speaking out against injustices.",
    quote: "In June 2018, I attended the Radio Disney Music Awards and wore one of the most controversial outfits of my life. I was hosting part of the awards, and I knew it was an opportunity to use media attention to spotlight an injustice I was upset about. At the time, news about our country's immigration detention centers was breaking, and First Lady Melania Trump visited the camps wearing a jacket that said 'I really don't care, do you?' I found it inappropriate and heartless. I was planning to wear a similar military-style green jacket to the show, so I worked with my stylist to come up with a fashion response. My jacket featured this on the back: 'I do care and u should too.' - Jenna",
    image: "https://jennaortega.world/wp-content/uploads/2023/11/Jenna-I-do-care.jpg",
    link: "https://jennaortega.world/philanthropy/",
    icon: Users
  },
  {
    title: "WE Organization - Kenya Trip",
    description: "In 2018, Jenna went on a trip to Kenya with the WE organization. She traveled there because many communities in Kenya don't have access to clean water, and many children don't have access to education. WE works to raise money and build infrastructure for clean water wells and schools.",
    quote: "It was a life-changing experience that put things into perspective for me. We worked on bringing awareness to the importance of accessible water supplies and education, we built schools ourselves, working with the community to mix and pour the concrete. It's easy to forget how fortunate I am, taking basic needs like clean water for granted. Until I made the trek alongside some Kenyan women, I had never thought about the daily challenge of having to walk miles for water that wasn't even clean.",
    image: "https://jenna-ortega.com/photos/albums/Appearances/2010s/2018/09%2026%20WE%20Day%20Un/016.jpg",
    link: "https://youtu.be/fxsleQyuFxA",
    icon: HeartHandshake
  }
];

export function Philanthropy() {
  return (
    <section id="philanthropy" className="py-32 px-6 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm text-purple-500 font-mono uppercase tracking-[0.3em] mb-4">Giving Back</h2>
            <h3 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
              PHILANTHROPY & <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">CAUSES</span>
            </h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {causes.map((cause, index) => {
            const Icon = cause.icon;
            return (
              <motion.a
                href={cause.link}
                target="_blank"
                rel="noopener noreferrer"
                key={cause.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-black border border-white/5 flex flex-col min-h-[600px] p-8"
              >
                <div className="absolute inset-0">
                  <img 
                    src={cause.image} 
                    alt={cause.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-50 group-hover:opacity-30"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/20" />
                
                <div className="relative z-10 flex flex-col h-full justify-end">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-purple-500/20 p-3 rounded-full backdrop-blur-md">
                      <Icon className="w-6 h-6 text-purple-400" />
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">{cause.title}</h4>
                  <p className="text-zinc-300 text-sm mb-4">
                    {cause.description}
                  </p>
                  {cause.quote && (
                    <blockquote className="border-l-2 border-purple-500 pl-4 mb-4 text-sm text-zinc-400 italic">
                      "{cause.quote}"
                    </blockquote>
                  )}
                  <div className="mt-auto pt-4 flex items-center gap-2 text-purple-400 font-bold uppercase tracking-wider text-sm opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                    Learn More <HeartHandshake className="w-4 h-4" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
