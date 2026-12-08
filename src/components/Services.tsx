import { motion } from 'motion/react';
import { Share2, Zap, Layout, Code, Wand2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Social Media Management',
      subtitle: 'Build a Community',
      desc: 'Social media is a way to get your message across without constantly talking about yourself. We create a customized mix of both promotional and related content, which we blend with your brand’s personal perspectives and voice to achieve an authentic and engaging representation of who you are.',
      icon: <Share2 className="w-6 h-6" />,
      color: 'bg-brand-blue',
      cta: 'BUILD A COMMUNITY ON SOCIAL MEDIA!'
    },
    {
      title: 'Web Design & Development',
      subtitle: 'Premium Digital Foundation',
      desc: 'Your great website is the foundation of any successful marketing campaign. We design exclusively on the Genesis Framework, the industry leader in premium WordPress themes, allowing us to build cutting edge websites at competitive prices.',
      icon: <Code className="w-6 h-6" />,
      color: 'bg-black',
      cta: 'BUILD A NEW BEAUTIFUL WEBSITE'
    },
    {
      title: 'Content Creation & Management',
      subtitle: 'Tell Your Story',
      desc: 'You are your brand. Get personal. People don’t relate to corporations. They don’t connect with companies. They connect with people. By showcasing what you’re passionate about, what’s important to you – your “why” – we tell your story.',
      icon: <Layout className="w-6 h-6" />,
      color: 'bg-brand-yellow',
      cta: 'GET CONTENT TAILORED FOR YOUR BRAND!'
    },
    {
      title: 'Marketing Strategies',
      subtitle: 'The Big Picture',
      desc: 'A marketing plan is a wheel, and the best marketing strategies serve as spokes in that wheel, with all the parts working together to move your business forward. Social media, blogging, graphic design… these things all work together.',
      icon: <Zap className="w-6 h-6" />,
      color: 'bg-brand-purple',
      cta: 'GET A PERSONALIZED DIGITAL MARKETING PLAN!'
    },
    {
      title: 'Consulting',
      subtitle: 'Expert Guidance',
      desc: 'We provide analysis, audits, and assessments to get your marketing up and running in the most efficient and effective way possible so that you can start seeing results and enjoying long-term benefits.',
      icon: <Wand2 className="w-6 h-6" />,
      color: 'bg-brand-green',
      cta: 'USE OUR BUSINESS CONSULTING SERVICES!'
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-zinc-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-20 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-blue">Our Capabilities</span>
            <h2 className="font-display text-4xl md:text-6xl font-bold dark:text-white leading-tight">
              Visibility. Credibility. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-green">
                Prosperity.
              </span>
            </h2>
            <div className="prose prose-xl prose-zinc dark:prose-invert mx-auto font-light">
              <p className="text-gray-400 dark:text-zinc-500">
                Strategic partners for digital evolution. From startups to Fortune 500s, we build the future.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-zinc-900 p-10 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-zinc-800 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden flex flex-col h-full"
            >
              <div className="flex-1">
                <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center text-white mb-8 group-hover:rotate-6 transition-transform`}>
                  {service.icon}
                </div>
                <h3 className="font-display text-2xl font-bold mb-2 dark:text-white">{service.title}</h3>
                <p className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] mb-6">{service.subtitle}</p>
                <p className="text-gray-500 dark:text-zinc-400 leading-relaxed mb-8">{service.desc}</p>
              </div>
              
              <button className="mt-auto pt-6 border-t border-gray-100 dark:border-zinc-800 text-[10px] font-bold text-brand-blue uppercase tracking-widest hover:translate-x-2 transition-transform inline-flex items-center space-x-2 text-left">
                <span>{service.cta}</span>
              </button>
              
              <div className={`absolute top-0 right-0 w-24 h-24 ${service.color} opacity-0 group-hover:opacity-5 blur-[80px] transition-opacity`} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
           <p className="font-display text-2xl font-bold dark:text-white italic">
             Let us help you create visibility, build credibility and increase prosperity.
           </p>
        </div>
      </div>
    </section>
  );
}
