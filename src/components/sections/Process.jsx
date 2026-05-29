import { CAL_URL } from '../../constants';
import { PROCESS_STEPS } from '../../data/content';
import Button from '../ui/Button';

export default function Process() {
  return (
    <section className="py-24 px-6 border-t border-white/5 border-b border-white/5">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl">My 4 Step Process</h2>
        <p className="text-gray-400 mt-4 mb-16">Reliable and hassle-free process for your brand success</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="bg-[#151515] rounded-3xl p-8 border border-white/5 hover:border-white/10 transition">
              <span className="text-6xl text-white/20 font-bold font-[family-name:var(--font-display)]">{step.number}</span>
              <h3 className="text-2xl mt-6 mb-4">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-14"><Button href={CAL_URL} shimmer>Book a call</Button></div>
      </div>
    </section>
  );
}
