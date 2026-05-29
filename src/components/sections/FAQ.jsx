import { useState } from 'react';
import { FAQ_ITEMS } from '../../data/content';
import { cn } from '../../utils/cn';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (index) => setOpenIndex((current) => (current === index ? null : index));

  return (
    <section id="faq" className="py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-5xl text-center mb-16">Frequently Asked Questions</h2>
      <div className="divide-y divide-white/10">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question} className="py-6">
              <button type="button" className="w-full flex justify-between items-center gap-4 text-left text-lg font-medium hover:text-white transition group" aria-expanded={isOpen} onClick={() => toggle(index)}>
                <span className={cn(isOpen && 'text-white')}>{item.question}</span>
                <span className={cn('text-2xl font-light transition duration-300 group-hover:scale-110', isOpen && 'rotate-45')}>+</span>
              </button>
              <div className={cn('grid transition-all duration-400 ease-out', isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0')}>
                <div className="overflow-hidden">
                  <p className="text-gray-400 leading-relaxed max-w-3xl pb-2">{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
