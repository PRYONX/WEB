import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/site-data';
import { Button } from '../components/ui/Button';
import { ParticleBackground } from '../components/ui/ParticleBackground';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20 px-4">
      <ParticleBackground particleCount={45} interactive={false} />
      <div className="absolute inset-0 bg-gradient-to-b from-pryonx-dark-bg/60 via-transparent to-pryonx-dark-bg pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-pryonx-cyan font-mono text-xs uppercase tracking-widest mb-6"
          >
            Custom AI · Automation · Products · Voice Agents
          </motion.p>

          <motion.h1
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.05] font-space-grotesk tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {siteData.tagline}
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            PRYONX designs and builds AI systems around a specific business problem —
            automation, custom applications, voice agents, and products that run in production.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Button href={siteData.googleFormUrl} size="lg">
              {siteData.cta.primary}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button href="/solutions" variant="outline" size="lg">
              {siteData.cta.secondary}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
