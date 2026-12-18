import { motion } from 'framer-motion';
import { STATS } from '@/src/data/portfolioData';

export function Stats() {
  return (
    <section id="stats" className="bg-bg py-16 md:py-24 border-t border-[#111111]/10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true, margin: '-80px' }}
              className="flex flex-col justify-between p-6 md:p-8 rounded-3xl bg-white/70 backdrop-blur-md border border-[#111111]/10"
            >
              <span className="text-5xl md:text-6xl lg:text-7xl font-display italic text-text-primary tabular-nums leading-none mb-4">
                {stat.value}
              </span>
              <div>
                <h3 className="text-base md:text-lg font-medium text-text-primary mb-2">
                  {stat.label}
                </h3>
                <p className="text-xs md:text-sm text-muted leading-relaxed">{stat.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
