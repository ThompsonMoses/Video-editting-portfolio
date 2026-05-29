export const MARQUEE_CLIENTS = [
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

export const SHORT_VIDEOS = [
  // { id: 'qSG7rTTH7LE', name: 'Kier Porter', followers: '13K' },
  { id: '1rS0Rkr0CHcORzyPpHNxiEasp36HnRTN0', name: 'Rob Colins', source: 'drive' },
   { id: '5vXM0QFvt3I', name: 'Nikolett Jaksa', followers: '30k' },
  { id: '1aZQAOhiclpHtPUwSodgibfe_sdcnKYWX', name: 'Mel Robins', source: 'drive' },
 { id: '1JYJdJpdoJ_7o1Bqr4A39G89sX4zEiF6N', name: 'Mindset6',  source: 'drive' },
  { id: '9bZkp7q19f0', name: 'Prospect', },
  { id: '1y2R0EmaxrJbAo9AtRGG-1G3BWJDpQbJ5', name: 'Monica Hairs', source: 'drive' },
  { id: '1rAg0TtKTk8Ja6HpIeIdNjanYCKEhvI4Z', name: 'Monica', source: 'drive' },
  { id: 'RgKAFK5djSk', name: 'Kendra Cato' },
  // { id: 'DNqrjyaM-N1', name: 'Instagram Post', followers: '5k', source: 'instagram' },
  { id: '1MYudoTa3kw8xFiCXjVwot-7NgW2YfPYd', name: 'Connectiveclinc', source: 'drive' },
];

export const LONG_VIDEOS = [
  { id: '1YnOOtxpRC4S_fcUVgapm0XthIf3EGuPH', source: 'drive' },
  { id: 'YjZaLqC9_z8?si', source: 'youtube' },
  { id: 'rKpltaOMFdc?si', source: 'youtube' },
  { id: 'blk8NdhOvaQ?si', source: 'youtube' },
  { id: '7p52oBedH8I?si', source: 'youtube' },
  { id: 'cGIFClOvycc?si', source: 'youtube' },
];

export const TESTIMONIALS = [
  { quote: 'Working with FlowCut completely elevated our content quality and audience engagement.', name: 'Christie Scanlon', role: 'Academic & Founder' },
  { quote: 'Professional, fast, and incredibly creative. They truly understand storytelling.', name: 'Joanna Parsons', role: 'Comms Expert' },
  { quote: 'From raw footage to polished gold — FlowCut delivers every single time.', name: 'Joy Lewis', role: 'Founder & CEO' },
  { quote: 'Coachvox content has never looked better. Thompson is exceptional.', name: 'Jodie Cook', role: 'Founder, Coachvox' },
  { quote: 'Best video editing partner we have ever worked with. Results speak for themselves.', name: 'Kylee Renouf', role: 'Marketing Director' },
  { quote: 'They brought our brand story to life in ways we could not have imagined.', name: 'David Pullan', role: 'Storytelling Consultant' },
];

export const SERVICES = [
  { title: 'Short Form', description: 'I craft scroll-stopping short-form videos that grab attention and boost engagement.' },
  { title: 'Long Form', description: 'I create captivating long-form videos that keep viewers engaged throughout.' },
  { title: 'Podcast Clips', description: 'I craft compelling podcast clips that highlight key moments and drive engagement.' },
];

export const PROCESS_STEPS = [
  { number: '01', title: 'Send Raw Files', description: 'Kickstart the project by sharing your raw footage or materials.' },
  { number: '02', title: 'Share Requirements', description: 'Tell us your vision, preferences, and specific needs.' },
  { number: '03', title: 'I Craft Your Edit', description: 'I work on your project with creativity and precision.' },
  { number: '04', title: 'Receive the Project', description: 'Get the polished, high-quality result — ready to go live and shine.' },
];

export const WHY_US_CARDS = [
  { title: 'Strategic Storytelling', description: 'Craft videos that not only look great but also drive real results.', accent: 'from-amber-500/20' },
  { title: 'Seamless Experience', description: 'Enjoy a smooth process from concept to delivery.', accent: 'from-cyan-500/20' },
];

export const FAQ_ITEMS = [
  { question: 'How long does editing take?', answer: 'Short-form edits typically take 2–3 business days. Long-form projects may take 5–7 business days depending on scope. Rush options are available.' },
  { question: 'Do you help with content strategy?', answer: 'Yes. I align edits with your funnel, platform, and audience goals so every video supports measurable growth.' },
  { question: 'Can you edit podcasts?', answer: 'Absolutely. I create compelling podcast clips optimized for Reels, TikTok, LinkedIn, and YouTube Shorts.' },
  { question: 'Do you provide revisions?', answer: 'Every project includes two rounds of revisions to ensure the final edit matches your vision.' },
  { question: 'How do we get started?', answer: 'Book a free strategy call, share your raw files and brief, and I handle the rest.' },
  { question: 'Who will I be working with?', answer: 'You work directly with me — Thompson Moses, founder of FlowCut.' },
  { question: 'How does pricing work?', answer: 'I offer flexible retainer packages and per-project pricing. Book a call for a tailored recommendation.' },
];

export function avatarUrl(name) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=333&color=fff&size=96`;
}

export function youtubeEmbed(id) {
  return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&autoplay=0`;
}

export function googleDriveEmbed(id) {
  return `https://drive.google.com/file/d/${id}/preview`;
}

export function instagramEmbed(id) {
  return `https://www.instagram.com/p/${id}/embed/`;
}