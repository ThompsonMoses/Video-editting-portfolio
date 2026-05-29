import { CAL_URL } from '../../constants';
import Button from '../ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden hero-glow">
      <div className="absolute w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl left-[-10%] top-20" aria-hidden />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-3xl right-[-10%] bottom-0" aria-hidden />
      <div className="max-w-5xl mx-auto text-center relative z-10 pt-32">
        <div className="animate-fade-up inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 rounded-full px-4 py-2 text-sm text-orange-200 mb-8" style={{ animationDelay: '0s' }}>
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse-dot" />
          Only 5 slots left
        </div>
        <h1 className="animate-fade-up text-4xl sm:text-5xl md:text-7xl leading-tight font-bold max-w-5xl mx-auto font-[family-name:var(--font-hero)]" style={{ animationDelay: '0.2s' }}>
          Helping Purpose-Driven Brands & Creators Win Hearts with Strategic Video Editing.
        </h1>
        <p className="animate-fade-up text-gray-400 text-lg max-w-2xl mx-auto mt-8" style={{ animationDelay: '0.4s' }}>
          At FlowCut, I help purpose-driven brands and creators achieve their goals through strategic video editing.
        </p>
        <div className="animate-fade-up mt-10" style={{ animationDelay: '0.6s' }}>
          <Button href={CAL_URL} shimmer>Book a Free Call Now</Button>
        </div>
      </div>
    </section>
  );
}
