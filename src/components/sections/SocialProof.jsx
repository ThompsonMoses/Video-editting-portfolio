import { MARQUEE_CLIENTS } from '../../data/content';
import Avatar from '../ui/Avatar';

function MarqueeGroup() {
  return (
    <div className="flex gap-6">
      {MARQUEE_CLIENTS.map((client) => (
        <div key={client.name} className="bg-[#161616] border border-white/5 rounded-2xl px-6 py-4 flex items-center gap-4 min-w-[260px] shrink-0">
          <Avatar name={client.name} size="md" />
          <div>
            <h4 className="font-semibold">{client.name}</h4>
            <p className="text-gray-500 text-sm">{client.result}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SocialProof() {
  return (
    <section className="py-16 border-y border-white/5 overflow-hidden" aria-label="Client results">
      <p className="text-center text-gray-500 mb-10">Trusted by 50+ Founders for growing their social media.</p>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <div className="flex gap-6 w-max animate-marquee">
          <MarqueeGroup />
          <div aria-hidden="true"><MarqueeGroup /></div>
        </div>
      </div>
    </section>
  );
}
