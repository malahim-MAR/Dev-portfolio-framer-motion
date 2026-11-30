import { SiReact, SiNextdotjs, SiTypescript, SiShopify, SiWordpress, SiTailwindcss, SiSupabase, SiGithub } from 'react-icons/si';
import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineEnvelope } from 'react-icons/hi2';

// Keep real destinations here. Add a résumé only when its PDF is available.
export const stack = [
  { name: 'React', category: 'INTERFACES', icon: SiReact, description: 'Component-driven interfaces, built for the way people use them.', href: 'https://github.com/malahim-mar?tab=repositories&q=react' },
  { name: 'Next.js', category: 'FULL STACK', icon: SiNextdotjs, description: 'From the first render to the final interaction.', href: 'https://github.com/malahim-mar?tab=repositories&q=next' },
  { name: 'TypeScript', category: 'LANGUAGE', icon: SiTypescript, description: 'A little more certainty. A lot more confidence.', href: 'https://github.com/malahim-mar?tab=repositories&q=typescript' },
  { name: 'React Native', category: 'MOBILE', icon: SiReact, description: 'Native experiences, with a shared foundation.', href: 'https://github.com/malahim-mar?tab=repositories&q=native' },
  { name: 'Shopify Liquid', category: 'COMMERCE', icon: SiShopify, description: 'Thoughtful storefronts, from browse to checkout.', href: 'https://github.com/malahim-mar?tab=repositories&q=shopify' },
  { name: 'WordPress', category: 'CONTENT', icon: SiWordpress, description: 'Flexible publishing. Carefully crafted experiences.', href: 'https://github.com/malahim-mar?tab=repositories&q=wordpress' },
  { name: 'Tailwind CSS', category: 'STYLING', icon: SiTailwindcss, description: 'Small utilities. A cohesive visual language.', href: 'https://github.com/malahim-mar?tab=repositories&q=tailwind' },
  { name: 'Supabase', category: 'BACKEND', icon: SiSupabase, description: 'The data layer behind the experience.', href: 'https://github.com/malahim-mar?tab=repositories&q=supabase' },
];

export const socials = [
  { name: 'GitHub', label: 'EXPLORE THE CODE', handle: '@malahim-mar', icon: SiGithub, href: 'https://github.com/malahim-mar' },
  { name: 'LinkedIn', label: 'LET’S CONNECT', handle: 'Sardar Malahim', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/sardar-malahim-515825417/' },
  { name: 'Email', label: 'START A CONVERSATION', handle: 'sardarmalahim.dev@gmail.com', icon: HiOutlineEnvelope, href: 'mailto:sardarmalahim.dev@gmail.com' },
  { name: 'WhatsApp', label: 'SAY HELLO', handle: '+92 348 2419504', icon: FaWhatsapp, href: 'https://wa.me/923482419504' },
];
