import { IMG } from './site'
import testimonialAarti from '../assets/testimonial-aarti.jpg'
import testimonialRohan from '../assets/testimonial-rohan.jpg'
import testimonialNeha from '../assets/testimonial-neha.jpg'
import testimonialImran from '../assets/testimonial-imran.jpg'

export const SERVICES = [
  {
    id: 'vertical',
    title: 'Vertical Gardening',
    blurb: 'Living green walls that turn blank surfaces into breathing art.',
    detail:
      'Modular and custom vertical gardens with smart irrigation, plant palettes matched to your light, and a maintenance plan so they stay lush.',
    img: IMG.vertical,
    icon: 'Sprout',
  },
  {
    id: 'landscaping',
    title: 'Landscaping',
    blurb: 'Gardens designed around how you actually live, from terraces to lawns.',
    detail:
      'Concept-to-completion landscape design: layout, hardscape, planting, lighting and irrigation, built for Hyderabad’s climate.',
    img: IMG.landscape,
    icon: 'Trees',
  },
  {
    id: 'balcony',
    title: 'Balcony Makeovers',
    blurb: 'Small spaces, big calm. Your balcony, reimagined as a retreat.',
    detail:
      'Compact-space design with wind-hardy plants, planters, seating and lighting so even a narrow balcony becomes your favourite room.',
    img: IMG.balcony,
    icon: 'Flower2',
  },
  {
    id: 'indoor',
    title: 'Indoor Plants',
    blurb: 'Curated, healthy plants that thrive in your rooms, not just survive.',
    detail:
      'Plant selection by light and care level, styled in premium planters, with guidance on watering and seasonal care.',
    img: IMG.indoor,
    icon: 'Leaf',
  },
  {
    id: 'gifting',
    title: 'Corporate Plant Gifting',
    blurb: 'Thoughtful, branded green gifts for clients, teams and events.',
    detail:
      'Bulk gifting with custom message cards, logo tags and doorstep delivery across Hyderabad for festivals, onboarding and milestones.',
    img: IMG.gifting,
    icon: 'Gift',
  },
  {
    id: 'restaurant-cafes',
    title: 'Restaurant & Cafes',
    blurb: 'Beautiful outdoor dining spaces, rooftop cafés, green walls, and custom landscapes designed to create memorable guest experiences.',
    detail:
      'Beautiful outdoor dining spaces, rooftop cafés, green walls, and custom landscapes designed to create memorable guest experiences.',
    img: IMG.restaurant,
    icon: 'Trees',
  },
]

export const PROJECTS = [
  { id: 1, cat: 'Vertical Garden', title: 'Living Wall, Bandra', img: IMG.g1, h: 'tall' },
  { id: 2, cat: 'Balcony', title: 'Sea-Breeze Balcony', img: IMG.g2, h: 'short' },
  { id: 3, cat: 'Indoor', title: 'Statement Corner', img: IMG.g3, h: 'short' },
  { id: 4, cat: 'Corporate', title: 'Office Atrium', img: IMG.g4, h: 'tall' },
  { id: 5, cat: 'Balcony', title: 'Evening Retreat', img: IMG.g5, h: 'short' },
  { id: 6, cat: 'Vertical Garden', title: 'Entrance Green Wall', img: IMG.g6, h: 'tall' },
]
export const PROJECT_CATS = ['All', 'Vertical Garden', 'Balcony', 'Indoor', 'Corporate']

export const FEATURES = [
  { icon: 'GraduationCap', title: 'Expert Horticulturist', text: 'Every design is led by a trained horticulturist, not a generic decorator.' },
  { icon: 'Sprout', title: 'Right Plant, Right Place', text: 'Plants chosen for your light, space and routine so they actually thrive.' },
  { icon: 'CalendarCheck', title: 'Care Plans', text: 'Ongoing maintenance and seasonal care so your garden stays beautiful.' },
  { icon: 'Droplets', title: 'Smart Irrigation', text: 'Efficient watering systems that save time and water.' },
  { icon: 'Palette', title: 'Custom Design', text: 'Tailored to your taste, building and budget, never a template.' },
  { icon: 'ShieldCheck', title: 'Transparent Pricing', text: 'Clear quotes with no surprises, from first visit to final plant.' },
]

export const PROCESS = [
  { title: 'Consult', text: 'We visit your space, understand light, layout and your lifestyle.' },
  { title: 'Design', text: 'You receive a plant palette, layout and a clear, itemised quote.' },
  { title: 'Install', text: 'Our team builds and plants with minimal mess and on schedule.' },
  { title: 'Care', text: 'We guide and maintain so your green space keeps flourishing.' },
]

export const TESTIMONIALS = [
  { name: 'Aarti Mehta', role: 'Homeowner, Bandra', text: 'Our dull balcony is now where we spend every evening. Vaishnavi understood exactly what would survive the sea wind.', img: testimonialAarti },
  { name: 'Rohan Desai', role: 'Interior Designer', text: 'I bring Maple Landscapes into my projects. Their plant selection and detailing are consistently excellent.', img: testimonialRohan },
  { name: 'Neha Kulkarni', role: 'HR Lead, Tech Firm', text: 'We gifted 150 plants to our team. The packaging, custom cards and delivery were flawless.', img: testimonialNeha },
  { name: 'Imran Shaikh', role: 'Apartment Owner, Powai', text: 'The vertical garden in our living room is the first thing guests notice. And it still looks great months later.', img: testimonialImran },
]

export const FAQS = [
  { q: 'Which areas do you serve?', a: 'We primarily serve Hyderabad and surrounding areas. For larger projects we can travel, so just ask.' },
  { q: 'How much does a balcony makeover cost?', a: 'It depends on size, plants and finishes. Use the estimator above for an indicative range, and we will confirm an exact quote after a site visit.' },
  { q: 'Do you provide maintenance after installation?', a: 'Yes. We offer monthly and quarterly care plans, plus a free care guide with every project.' },
  { q: 'Will vertical gardens damage my walls?', a: 'No. We use waterproofed, modular systems that protect your walls and have proper drainage.' },
  { q: 'Can you do bulk corporate gifting with branding?', a: 'Absolutely. We offer custom message cards, logo tags and scheduled delivery for any quantity.' },
  { q: 'How long does a typical project take?', a: 'Balconies and indoor setups usually take 2 to 5 days. Larger landscaping projects are scoped individually.' },
]

export const QUIZ = [
  { id: 'light', q: 'How much light does your space get?', opts: ['Low light', 'Bright, indirect', 'Direct sun'] },
  { id: 'space', q: 'What space are we greening?', opts: ['Balcony', 'Living room', 'Office', 'Wall / entrance'] },
  { id: 'care', q: 'How much care can you give?', opts: ['Very little', 'A few minutes a week', 'I love plant care'] },
  { id: 'budget', q: 'What is your budget?', opts: ['Under ₹5,000', '₹5,000 to ₹25,000', '₹25,000+'] },
]

export const PRICING = {
  // indicative ₹ per sq ft ranges (placeholder: replace with real pricing)
  Balcony: [450, 900],
  'Vertical Garden': [900, 1800],
  Landscaping: [350, 1200],
  'Indoor Styling': [300, 700],
}

export const MARQUEE = ['Monstera', 'Snake Plant', 'Areca Palm', 'Fiddle Leaf', 'Money Plant', 'Peace Lily', 'Bamboo Palm', 'Jade', 'Rubber Plant', 'Aloe Vera']

export const GIFTS = [
  { name: 'Desk Succulent Set', price: 'from ₹499', img: IMG.g3 },
  { name: 'Lucky Bamboo Trio', price: 'from ₹799', img: IMG.g5 },
  { name: 'Peace Lily Box', price: 'from ₹1,299', img: IMG.g1 },
  { name: 'Premium Statement Plant', price: 'from ₹2,499', img: IMG.g4 },
]
