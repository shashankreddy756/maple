import about from '../assets/about.jpg'
import verticalOne from '../assets/vertical_1-optimized.jpg'
import verticalTwo from '../assets/vertical_2-optimized.jpg'
import hero from '../assets/hero-optimized.jpg'
import vertical from '../assets/vertical-optimized.jpg'
import balcony from '../assets/balcony-optimized.jpg'
import indoor from '../assets/indoor-optimized.jpg'
import landscape from '../assets/landscape-optimized.jpg'
import gifting from '../assets/gifting-optimized.jpg'
import before from '../assets/before-optimized.jpg'
import after from '../assets/after-optimized.jpg'
import g1 from '../assets/g1.png'
import g2 from '../assets/g2.png'
import g3 from '../assets/g3.png'
import g4 from '../assets/g4.png'
import g5 from '../assets/compact-garden-unsplash.jpg'
import g6 from '../assets/feature-wall-unsplash.jpg'
import restaurant from '../assets/restaurant-optimized.jpg'
// Central place for contact details and site-wide constants.
// TODO: replace placeholders with real details.
export const SITE = {
  name: 'Maple Landscapes',
  founder: 'Patwari Vaishnavi',
  phone: '+91 79934 64462',
  phoneHref: 'tel:+917993464462',
  whatsapp: '917993464462', // country code + number, no "+"
  email: 'vaishpatwari7@gmail.com',
  address: 'Hyderabad, Telangana, India',
  instagram: 'https://instagram.com/',
  mapEmbed:
    'https://www.google.com/maps?q=Hyderabad%2C+Telangana&output=embed',
}

export const waLink = (text = 'Hi Maple Landscapes, I would like a free quote.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
]

export const IMG = {
  about,
  vertical,
  balcony,
  indoor,
  landscape,
  gifting,
  before,
  after,
  g1,
  g2,
  g3,
  g4,
  g5,
  g6,
  restaurant,
  hero,
  verticalOne,
  verticalTwo,
}
