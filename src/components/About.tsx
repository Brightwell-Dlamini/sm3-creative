import { motion } from 'motion/react';
import { Target, ShieldCheck, Heart, Sparkles, TrendingDown, Users, TrendingUp, ArrowRight } from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { Link } from 'react-router-dom';

export default function About() {
  const values = [
    { 
      title: 'Our Values and Creativity', 
      desc: 'Harnessing the power of imagination to drive innovation.',
      icon: <Sparkles className="w-10 h-10 text-brand-blue" />
    },
    { 
      title: 'Honesty and Commitment', 
      desc: 'Transparent partnerships built on trust and reliability.',
      icon: <ShieldCheck className="w-10 h-10 text-brand-purple" />
    },
    { 
      title: 'Quality and Professionalism', 
      desc: 'Excellence in every pixel and every strategy.',
      icon: <Target className="w-10 h-10 text-brand-yellow" />
    },
    { 
      title: 'Customer Interest First', 
      desc: 'Your vision is our priority, your success our mission.',
      icon: <Heart className="w-10 h-10 text-red-500" />
    },
  ];

  return (
    <div className="bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Intro Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-start mb-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-brand-blue inline-block px-4 py-1.5 bg-brand-blue/10 rounded-full border border-brand-blue/20">
                WHAT WE DO
              </span>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] dark:text-white">
                WHEN IT'S <span className="text-brand-blue italic">EMOTIONAL</span>,<br />
                IT GETS RESULTS.
              </h2>
              <div className="h-1 w-24 bg-black dark:bg-white" />
              <div className="space-y-6 text-xl text-gray-600 dark:text-zinc-400 font-light leading-relaxed max-w-xl">
                <p>
                  At SM3 Creative, we believe that when it’s emotional  and personalized, it gets results.
                </p>
                <p>
                  Our digital marketing specialists combine tried-and-true strategies with innovative marketing tech to scale your business and drive growth. With an exceptional team of hustlers equipped with the knowledge, tools, and talent to reconstruct your strategy, you’ll experience the transformative difference a full-spectrum digital agency can make for your business.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative md:sticky md:top-32"
            >
              <div className="aspect-[4/5] bg-gray-100 dark:bg-zinc-900 rounded-[3rem] overflow-hidden shadow-2xl transition-colors">
                <img 
                  src={ASSETS.ABOUT_IMAGE} 
                  alt="Creative team workspace" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-black dark:bg-white p-8 rounded-3xl shadow-2xl max-w-[280px]">
                <p className="text-white dark:text-black font-display font-bold text-lg leading-tight">
                  Accelerating growth through strategic innovation.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Key Metrics / Highlights */}
          <div className="grid md:grid-cols-3 gap-8 mb-32">
            {[
              { label: 'REDUCE SPEND', icon: <TrendingDown className="w-8 h-8 text-brand-green" /> },
              { label: 'INCREASE LEADS', icon: <Users className="w-8 h-8 text-brand-blue" /> },
              { label: 'GROW YOUR REVENUE', icon: <TrendingUp className="w-8 h-8 text-brand-purple" /> },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 dark:bg-zinc-900/50 p-12 rounded-[2.5rem] border border-gray-100 dark:border-white/5 text-center group hover:bg-black dark:hover:bg-white transition-all duration-500"
              >
                <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-2xl mb-4 group-hover:text-white dark:group-hover:text-black transition-colors">{item.label}</h3>
                <p className="text-gray-500 group-hover:text-gray-400 dark:text-zinc-500 transition-colors uppercase tracking-widest text-xs font-bold">with SM3 Creative</p>
              </motion.div>
            ))}
          </div>

          {/* Detailed Narrative Section */}
          <div className="grid md:grid-cols-2 gap-16 mb-32 items-center">
            <motion.div
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               className="order-2 md:order-1"
            >
              <h3 className="font-display text-4xl font-bold mb-8 dark:text-white leading-tight">
                Reduce Cost. Increase Leads. <br />
                <span className="text-brand-yellow">Grow Your Revenue.</span>
              </h3>
              <div className="prose prose-lg prose-zinc dark:prose-invert font-light space-y-6">
                <p>
                  We’re a full-service digital agency that adopts an aggregate approach to your marketing strategy. Whether you want to improve your PPC strategy or understand your clients better, we have the credentials and track record to make it happen.
                </p>
                <p>
                  With a thorough understanding of new technologies and how they apply to your business, we take brand-building to the next tier and never settle for mediocre results.
                </p>
                <p>
                  Our team knows what it takes to build something from the ground up and nurture it until it thrives. From our humble beginnings as an SEO company to our substantial growth over the years, we’re working with industry leaders to drive the same results we’ve accomplished for ourselves, sans the hassle and fortified with experience.
                </p>
              </div>
            </motion.div>
            
            <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-brand-blue/5 p-12 rounded-[3rem] border border-brand-blue/10 order-1 md:order-2"
            >
              <div className="space-y-4">
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl">
                   <h4 className="font-bold text-brand-blue mb-2">Aggregate Approach</h4>
                   <p className="text-gray-500 dark:text-zinc-400 text-sm">Synchronizing multiple channels for maximum impact.</p>
                </div>
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl">
                   <h4 className="font-bold text-brand-purple mb-2">Innovative Tech</h4>
                   <p className="text-gray-500 dark:text-zinc-400 text-sm">Leveraging cutting-edge tools to gain a competitive edge.</p>
                </div>
                <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl">
                   <h4 className="font-bold text-brand-yellow mb-2">Industry Leaders</h4>
                   <p className="text-gray-500 dark:text-zinc-400 text-sm">Proven track record with major brands globally.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Involvement Section */}
          <div className="bg-black dark:bg-white p-12 md:p-24 rounded-[3.5rem] text-center mb-32 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-display text-4xl md:text-6xl font-bold text-white dark:text-black mb-8">
                Be as Involved <br />as You Want
              </h3>
              <p className="text-gray-400 dark:text-zinc-600 text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                Our clients know that they can be involved as much as they want (or don’t want) to be. Hand over everything to our digital marketing specialists or work collaboratively with us. This is about your voice, your brand, and helping you reach your potential.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center space-x-4 px-10 py-5 bg-white dark:bg-black text-black dark:text-white rounded-full font-bold text-lg hover:scale-105 transition-transform group"
              >
                <span>Let's Talk</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-yellow/20 rounded-full blur-[100px]" />
          </div>

          {/* Original Values Section */}
          <div className="mb-24">
            <div className="text-center mb-16">
               <h3 className="font-display text-3xl font-bold dark:text-white uppercase tracking-widest">Our Core Values</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 border border-gray-100 dark:border-zinc-900 rounded-2xl hover:border-black dark:hover:border-white transition-colors group bg-white dark:bg-zinc-900 shadow-sm"
                >
                  <div className="mb-6 transform group-hover:scale-110 transition-transform">
                    {value.icon}
                  </div>
                  <h3 className="font-display font-bold text-lg mb-3 dark:text-white">{value.title}</h3>
                  <p className="text-gray-500 dark:text-zinc-400 text-sm leading-relaxed">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
