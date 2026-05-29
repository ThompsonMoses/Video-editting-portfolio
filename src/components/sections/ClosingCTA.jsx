import { CAL_URL } from '../../constants';
import Button from '../ui/Button';

export default function ClosingCTA() {
  return (
    <section className="py-24 px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]" aria-hidden />
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl mb-6">Ready to Grow Your Brand?</h2>
        <p className="text-gray-400 text-lg mb-10">Book a free strategy call — no pitch, no pressure.</p>
        <Button href={CAL_URL} shimmer size="lg">Book a Free Call Now</Button>
      </div>
    </section>
  );
}
