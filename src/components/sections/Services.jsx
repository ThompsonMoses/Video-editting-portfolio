import { useState } from 'react';
import { CAL_URL } from '../../constants';
import { SERVICES } from '../../data/content';
import { cn } from '../../utils/cn';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-5xl mb-16">How We Help You Stand Out</h2>
      <div className="hidden md:block">
        <div className="flex gap-8 border-b border-white/10 mb-12" role="tablist">
          {SERVICES.map((service, index) => (
            <button key={service.title} type="button" role="tab" aria-selected={activeIndex === index} onClick={() => setActiveIndex(index)} className={cn('pb-4 text-lg font-semibold transition border-b-2 -mb-px', activeIndex === index ? 'text-white border-white' : 'text-gray-500 border-transparent hover:text-gray-300')}>
              {service.title}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[280px]">
          <div className="rounded-3xl bg-white/5 border border-white/5 h-64 flex items-center justify-center">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />
          </div>
          <div>
            <h3 className="text-3xl mb-4">{SERVICES[activeIndex].title}</h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">{SERVICES[activeIndex].description}</p>
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="text-amber-400 font-semibold hover:opacity-80 transition">Learn more →</a>
          </div>
        </div>
      </div>
      <div className="md:hidden grid gap-6">
        {SERVICES.map((service) => (
          <div key={service.title} className="bg-[#161616] rounded-3xl p-8 border border-white/5">
            <div className="w-16 h-16 rounded-2xl bg-white/5 mb-8" />
            <h3 className="text-2xl mb-4">{service.title}</h3>
            <p className="text-gray-400 leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
