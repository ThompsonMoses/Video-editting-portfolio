import { TESTIMONIALS } from '../../data/content';
import Avatar from '../ui/Avatar';

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-[#171717] rounded-3xl p-8 border border-white/5 min-w-[320px] max-w-[360px] shrink-0">
      <p className="text-gray-300 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="flex items-center gap-4 mt-6">
        <Avatar name={testimonial.name} size="md" />
        <div>
          <h4 className="font-semibold">{testimonial.name}</h4>
          <p className="text-sm text-gray-500">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

function TestimonialRow({ items, direction = 'left' }) {
  const animation = direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right';
  return (
    <div className={`flex gap-8 w-max ${animation}`}>
      {[0, 1].map((dup) => (
        <div key={dup} className="flex gap-8">
          {items.map((t) => <TestimonialCard key={`${t.name}-${dup}`} testimonial={t} />)}
        </div>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const midpoint = Math.ceil(TESTIMONIALS.length / 2);
  const rowA = TESTIMONIALS.slice(0, midpoint);
  const rowB = TESTIMONIALS.slice(midpoint);
  return (
    <section id="testimonials" className="py-24 px-6 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full" aria-hidden />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full" aria-hidden />
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl text-center mb-16">There&apos;s a reason people are raving about us.</h2>
        <div className="hidden md:block space-y-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
          <TestimonialRow items={rowA} direction="left" />
          <TestimonialRow items={rowB.length ? rowB : rowA} direction="right" />
        </div>
        <div className="md:hidden flex flex-col gap-6">
          {TESTIMONIALS.map((t) => <TestimonialCard key={t.name} testimonial={t} />)}
        </div>
      </div>
    </section>
  );
}
