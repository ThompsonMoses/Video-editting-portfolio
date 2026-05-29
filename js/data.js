const MARQUEE_CLIENTS = [
  { name: 'Haley Lytle', result: '8k followers' },
  { name: 'Kylee Renouf', result: '20k followers' },
  { name: 'Jodie Cook', result: '38k followers' },
  { name: 'Joy Lewis', result: '100k Views' },
  { name: 'Chris Fenning', result: '50k Impressions' },
  { name: 'Christie Scanlon', result: '80k Views' },
  { name: 'Joanna Parsons', result: '50k views' },
  { name: 'Ricardo Steinbuch', result: '10k Views' },
  { name: 'Ranco Kraaijenbrink', result: '50k Views' },
  { name: 'David Pullan', result: '230k Impressions' },
  { name: 'Richard Hytner', result: '20k Impressions' },
];

const SHORT_VIDEOS = [
  { id: '9bZkp7q19f0', name: 'Kier Porter', followers: '13K' },
  { id: 'jNQXAC9IVRw', name: 'Ora', followers: '4k' },
  { id: 'dQw4w9WgXcQ', name: 'Kylee Renouf', followers: '20k' },
  { id: 'ScMzIvxBSi4', name: 'Prospect', followers: '10k' },
  { id: 'kJQP7kiw5Fk', name: 'Nico Torres', followers: '18k' },
  { id: 'OPf0YbXqDm0', name: 'Red Hoffman', followers: '10K' },
  { id: 'RgKAFK5djSk', name: 'Kendra Cato', followers: '4k' },
  { id: 'fJ9rUzIMcZQ', name: 'Camille Moore', followers: '31k' },
  { id: '3JZ_D3ELwOQ', name: 'Nikolett Jaksa', followers: '30k' },
];

const LONG_VIDEOS = [
  'qSG7rTTH7LE', 'Z_xOSW4o8jI', 'P7wpKSNgMR4',
  'qpwzHCtxHvY', 'BMbrCNc-MfA', 'FDUKaNJFWy0',
];

const TESTIMONIALS = [
  { quote: 'FlowCut transformed our content strategy. Our engagement tripled within weeks.', name: 'Christie Scanlon', role: 'Academic & Founder' },
  { quote: 'Professional, fast, and incredibly creative. They truly understand storytelling.', name: 'Joanna Parsons', role: 'Comms Expert' },
  { quote: 'The podcast clips they produced drove more leads than any campaign we\'ve run.', name: 'Ricardo Steinbuch', role: 'Learning Expert' },
  { quote: 'Seamless collaboration from start to finish. Highly recommend FlowCut.', name: 'Ranco Kraaijenbrink', role: 'Agile Leadership Expert' },
  { quote: 'They brought our brand story to life in ways we couldn\'t have imagined.', name: 'David Pullan', role: 'Storytelling Consultant' },
  { quote: 'Our funnel videos finally convert. FlowCut gets the strategy behind the edit.', name: 'Haley Lytle', role: 'Funnel Expert' },
  { quote: 'Best video editing partner we\'ve ever worked with. Results speak for themselves.', name: 'Kylee Renouf', role: 'Marketing Director' },
  { quote: 'Coachvox content has never looked better. Thompson is exceptional.', name: 'Jodie Cook', role: 'Founder, Coachvox' },
  { quote: 'From raw footage to polished gold — FlowCut delivers every single time.', name: 'Joy Lewis', role: 'Founder & CEO' },
  { quote: 'Their edits helped my speaking content reach audiences I never thought possible.', name: 'Chris Fenning', role: 'Speaker & Author' },
  { quote: 'Workshop promo videos that actually fill seats. Couldn\'t ask for more.', name: 'Richard Hytner', role: 'Workshop Facilitator' },
];

const FAQ_ITEMS = [
  { q: 'What types of videos do you edit?', a: 'I specialize in short-form content (Reels, TikToks, YouTube Shorts), long-form YouTube videos, and podcast clips tailored for social media distribution.' },
  { q: 'How long does a typical project take?', a: 'Turnaround depends on scope — short-form edits typically take 2–3 business days, while long-form projects may take 5–7 business days. Rush options are available.' },
  { q: 'What do I need to provide to get started?', a: 'Simply share your raw footage via cloud storage (Google Drive, Dropbox, etc.), along with any brand guidelines, reference videos, and your creative brief.' },
  { q: 'Do you offer revisions?', a: 'Yes — every project includes two rounds of revisions to ensure the final edit matches your vision perfectly.' },
  { q: 'How does pricing work?', a: 'I offer flexible monthly retainer packages and per-project pricing. Book a free strategy call and I\'ll recommend the best plan for your goals.' },
  { q: 'Who will I be working with?', a: 'You work directly with me — Thompson Moses, founder of FlowCut.' },
  { q: 'How do I book a call?', a: 'Click any "Book a call" button on this page to schedule a free 30-minute content audit — no pitch, no pressure.' },
];

function avatarUrl(name) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2a2a2a&color=e8e4df&size=96`;
}
