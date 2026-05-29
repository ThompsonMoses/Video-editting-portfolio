import { WHY_US_CARDS } from '../../data/content';
import { cn } from '../../utils/cn';

export default function WhyUs() {
  return (
    <section id="why" className="py-24 px-6 max-w-7xl mx-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5" aria-hidden />
      <div className="relative z-10">
        <h2 className="text-5xl mb-16">Why choose us?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {WHY_US_CARDS.map((card) => (
            <article key={card.title} className="relative bg-[#151515] rounded-[32px] p-10 border border-white/5 hover:-translate-y-2 hover:border-white/20 transition duration-300 overflow-hidden">
              <div className={cn('absolute -right-8 -bottom-8 w-40 h-40 rounded-full blur-3xl bg-gradient-to-br to-transparent', card.accent)} aria-hidden />
              <h3 className="text-3xl mb-4 relative">{card.title}</h3>
              <p className="text-gray-400 text-lg leading-relaxed relative">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
