import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { FEATURED } from '../data/caseStudies';
import CaseImageView from './CaseImageView';

/** One large card for the project that shows the most: design, agentic AI, full-stack build and testing. */
export default function Featured() {
  return (
    <section id="featured" className="w-full py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-left mb-14 flex flex-col items-start">
          <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-lime-100 text-lime-800 mb-3 border border-lime-200">
            Featured project
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            From idea to a tested AI product
          </h2>
          <p className="text-slate-500 font-medium text-sm mt-2 tracking-wide">
            Product design, an AI planning agent, a full-stack build and user acceptance testing
          </p>
        </div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to={`/work/${FEATURED.slug}`}
            className="group grid lg:grid-cols-12 rounded-3xl overflow-hidden border border-slate-100 bg-white shadow-xs hover:shadow-lg transition-all duration-300 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <div className="lg:col-span-7 overflow-hidden aspect-[16/9] lg:aspect-auto bg-[#C6F432]">
              <CaseImageView
                image={FEATURED.cover}
                className="w-full h-full object-cover lg:object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-center">
              <span className="block mb-2 text-xs font-bold tracking-widest text-indigo-600 uppercase">
                {FEATURED.platform}
              </span>
              <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight group-hover:text-brand transition-colors">
                {FEATURED.title}
              </h3>
              <p className="text-slate-600 leading-relaxed mt-3">{FEATURED.tagline}</p>
              <div className="flex flex-wrap gap-2 mt-6">
                {FEATURED.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold text-slate-500 bg-slate-50 border border-slate-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand group-hover:text-brand-dark">
                Read the case study
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
