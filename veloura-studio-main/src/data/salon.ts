import interior from '@/assets/interior.webp';
import hair from '@/assets/beauty-0.webp';
import bridal from '@/assets/beauty-1.webp';
import facial from '@/assets/beauty-2.webp';
import nails from '@/assets/beauty-3.webp';
import color from '@/assets/beauty-4.webp';
import spa from '@/assets/beauty-5.webp';
import expert0 from '@/assets/expert-0.webp';
import expert1 from '@/assets/expert-1.webp';
import expert2 from '@/assets/expert-2.webp';
import expert3 from '@/assets/expert-3.webp';
import expert4 from '@/assets/expert-4.webp';
import expert5 from '@/assets/expert-5.webp';

export const images = { interior: interior, hair: hair, bridal: bridal, facial: facial, nails: nails, color: color, spa: spa };
export const services = [
 { id: 'haircut', name: 'Haircuts & Styling', category: 'Hair', description: 'Precision cuts and effortless styling, thoughtfully tailored to you.', price: 65, duration: 60, image: images.hair },
 { id: 'color', name: 'Hair Coloring', category: 'Hair', description: 'From luminous balayage to rich, dimensional color. Your signature shade.', price: 120, duration: 120, image: images.color },
 { id: 'treatment', name: 'Hair Treatments', category: 'Hair', description: 'Restore strength, shine and softness with a bespoke nourishing ritual.', price: 55, duration: 45, image: images.hair },
 { id: 'bridal', name: 'Bridal Makeup', category: 'Makeup', description: 'Timeless, radiant beauty for the day you will remember forever.', price: 180, duration: 90, image: images.bridal },
 { id: 'party', name: 'Party Makeup', category: 'Makeup', description: 'Refined glamour, beautifully balanced for your special occasion.', price: 85, duration: 60, image: images.bridal },
 { id: 'facial', name: 'Facial Treatments', category: 'Skin', description: 'Expert-led facials that leave your skin refreshed, balanced and glowing.', price: 75, duration: 60, image: images.facial },
 { id: 'skincare', name: 'Skincare', category: 'Skin', description: 'Personalised skin consultations and rituals for lasting radiance.', price: 60, duration: 45, image: images.facial },
 { id: 'manicure', name: 'Manicure & Pedicure', category: 'Nails', description: 'Considered care and impeccable finishes for hands and feet.', price: 45, duration: 60, image: images.nails },
 { id: 'nail-art', name: 'Nail Art', category: 'Nails', description: 'Minimalist details or expressive designs, individually created for you.', price: 55, duration: 60, image: images.nails },
 { id: 'spa', name: 'Spa & Relaxation', category: 'Wellness', description: 'A restorative escape. Slow down, reset and return to yourself.', price: 90, duration: 75, image: images.spa },
];
export const experts = [
 { name: 'Isabella Laurent', role: 'Creative Director', specialty: 'Signature cuts & creative direction', experience: '14 years', image: expert0, bio: 'Isabella brings an editorial eye and a deeply personal approach to every transformation. Her philosophy: beautiful hair should feel as natural as it looks.' },
 { name: 'Oliver James', role: 'Senior Hair Stylist', specialty: 'Precision cuts & effortless styling', experience: '10 years', image: expert1, bio: 'Known for his precision and warmth, Oliver creates wearable styles that work beautifully with your texture, personality and everyday life.' },
 { name: 'Sofia Bennett', role: 'Makeup Artist', specialty: 'Bridal beauty & occasion makeup', experience: '8 years', image: expert2, bio: 'Sofia celebrates your natural features with a light touch, thoughtful color and an exceptional attention to detail.' },
 { name: 'Emma Collins', role: 'Skincare Specialist', specialty: 'Advanced facials & skin health', experience: '11 years', image: expert3, bio: 'Emma pairs a science-led understanding of skin with calming, restorative care. Every ritual begins with listening.' },
 { name: 'Mia Chen', role: 'Nail Artist', specialty: 'Fine nail art & immaculate manicures', experience: '7 years', image: expert4, bio: 'From understated finishes to intricate hand-painted details, Mia turns a small moment of self-care into something extraordinary.' },
 { name: 'Amara Ellis', role: 'Color Specialist', specialty: 'Balayage & dimensional color', experience: '9 years', image: expert5, bio: 'Amara blends technical expertise and artistry to create luminous color that grows out gracefully and feels entirely yours.' },
];
export const gallery = [
 { image: images.hair, title: 'Soft waves, enduring elegance', category: 'Hair Styling' },
 { image: images.bridal, title: 'The modern bride', category: 'Bridal Makeup' },
 { image: images.facial, title: 'A moment of radiance', category: 'Skincare' },
 { image: images.nails, title: 'Beauty in the smallest details', category: 'Nail Art' },
 { image: images.color, title: 'Sunlit balayage', category: 'Hair Coloring' },
 { image: images.interior, title: 'Your sanctuary in the city', category: 'Salon Interior' },
 { image: images.bridal, title: 'Evening elegance', category: 'Party Makeup' },
 { image: images.spa, title: 'The art of slowing down', category: 'Wellness' },
];
export const faqs = [
 { question: 'Do I need a consultation before my appointment?', answer: 'Every visit begins with a personal consultation. For a major color change or bridal look, we recommend a separate consultation so we can thoughtfully plan your treatment.' },
 { question: 'How do I choose the right service?', answer: 'Our team can help you find your perfect treatment. Explore our services or send us a message about your hair, skin and beauty goals.' },
 { question: 'Can I choose my preferred stylist?', answer: 'Yes. You can select your preferred expert when creating a demo appointment, or choose “No preference” for any available team member.' },
 { question: 'Are the bookings on this website real?', answer: 'This is a portfolio demonstration. Appointment times are sample availability; bookings are not stored, sent to a salon or checked against a live calendar.' },
];
export function pageHead(title: string, description: string) {
 return { meta: [{ title: `${title} | Veloura Studio` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Veloura Studio` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
export const navLinks = [{ to: '/', label: 'Home' }, { to: '/services', label: 'Services' }, { to: '/about', label: 'About' }, { to: '/team', label: 'Our Team' }, { to: '/gallery', label: 'Gallery' }, { to: '/contact', label: 'Contact' }] as const;
