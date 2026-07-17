// ============================================================
//  AKR PVC PANELS — GLOBAL CONSTANTS
//  Edit this file to update all contact info, navigation,
//  products, testimonials and gallery data site-wide.
// ============================================================

// ------- BRAND -------
export const BRAND = {
  name: 'AKR PVC PANELS PVT.LTD.',
  shortName: 'AKR Panels',
  tagline: 'YOUR TRUST IS OUR HOPE',
  subTagline: 'Premium Interior Panel Solutions',
  logo: '/images/logo.png',
}

// ------- CONTACT (edit these values) ------
export const CONTACT = {
  whatsapp: '919945772061',                   // with country code, no +
  phone: '+91 99457 72061',
  email: 'akrpvcpanelspvtltd@gmail.com',             // ← replace with your email
  address: 'No.46/1, 2nd Cross, parvathi nagar, Vinayak Layout, Medahalli, Bengaluru, Karnataka 560049', // ← replace with your address
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.1256383375826!2d77.71471990983827!3d13.027670313595163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11646544e6a5%3A0x691ce675a27f455d!2sAKR%20PVC%20PANELS%20PVT%20LTD.!5e0!3m2!1sen!2sin!4v1781009419048!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',                            // ← paste your Google Maps iframe src URL here
}

// ------- DERIVED URLS (auto-built from CONTACT) -------
export const WHATSAPP_URL = `https://wa.me/${CONTACT.whatsapp}`
export const WHATSAPP_INQUIRY_URL = `https://wa.me/${CONTACT.whatsapp}?text=Hello%20AKR%20PVC%20Panels!%20I%20would%20like%20to%20inquire%20about%20your%20products.`
export const PHONE_URL = `tel:+919945772061`
export const EMAIL_URL = `mailto:${CONTACT.email}`

// ------- NAVIGATION -------
export const NAV_LINKS = [
  { label: 'Home',     path: '/' },
  { label: 'About',    path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Gallery',  path: '/gallery' },
  { label: 'Catalog',  path: '/catalog' },
  { label: 'Contact',  path: '/contact' },
]

// ------- BRAND COLORS (mirrors tailwind.config.js) -------
export const COLORS = {
  red:    '#E53935',
  yellow: '#FBC02D',
  green:  '#43A047',
  black:  '#212121',
  white:  '#FFFFFF',
}

// ------- DIRECTOR -------
export const DIRECTOR = {
  name: 'Director Name',                          // ← replace with actual name
  designation: 'Founder & Managing Director',
  photo: '/images/about/director.jpg',            // ← drop photo here
  quote: 'Our foundation has always been trust — trust from our customers, our partners, and our team. Every panel we sell carries that commitment. When you choose AKR, you are not just buying a product; you are investing in quality that we personally stand behind.',
  shortQuote: 'When you choose AKR, you are investing in quality we personally stand behind.',
}

// ------- HERO STATS -------
export const STATS = [
  { value: 10,   suffix: '+', label: 'Years Experience' },
  { value: 5000, suffix: '+', label: 'Projects Done' },
  { value: 500,  suffix: '+', label: 'Design Options' },
  { value: 98,   suffix: '%', label: 'Satisfaction Rate' },
]

// ------- PRODUCTS -------
export const PRODUCTS = [
  {
    id: 'pvc-panels',
    name: 'PVC Panels',
    tagline: 'Classic Elegance, Modern Durability',
    description:
      'Our premium PVC panels combine stunning aesthetics with unmatched functionality. Available in 200+ designs, textures and finishes — from wood-look to abstract — to suit every interior style.',
    // Replace with your own product photo once available — drop in /images/products/pvc-panels.jpg
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80',
    badge: 'Best Seller',
    badgeColor: 'red',
    accentColor: '#E53935',
    gradientFrom: '#fff5f5',
    gradientTo: '#ffe0e0',
    features: [
      '100% Waterproof & moisture resistant',
      'Fire retardant certified',
      'Easy click-fit installation',
      'Zero maintenance required',
      '200+ design options',
      '10-year product warranty',
    ],
    applications: ['Living Rooms', 'Bedrooms', 'Kitchens', 'Bathrooms', 'Offices', 'Hotels'],
    gallery: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27272f1a8c3f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 'fluted-panels',
    name: 'Fluted Panels',
    tagline: 'Architectural Texture, Timeless Appeal',
    description:
      'Elegant fluted panels that add depth, texture and architectural interest to any wall or ceiling. Perfect for statement feature walls that command attention in homes, offices and commercial spaces.',
    // Replace with your own photo — drop in /images/products/fluted-panels.jpg
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
    badge: 'Trending',
    badgeColor: 'yellow',
    accentColor: '#FBC02D',
    gradientFrom: '#fffbf0',
    gradientTo: '#fff3cc',
    features: [
      'Premium textured 3D finish',
      'Dimensional depth profile',
      'UV-resistant coating',
      'Lightweight yet strong',
      'Custom sizing available',
      'Natural wood-look options',
    ],
    applications: ['Feature Walls', 'Reception Areas', 'Living Rooms', 'Restaurants', 'Retail Stores', 'Corridors'],
    gallery: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 'uv-marble',
    name: 'UV Marble Sheets',
    tagline: 'Luxury Marble, Without the Cost',
    description:
      'Achieve the timeless beauty of natural marble at a fraction of the cost. High-resolution UV-printed patterns with superior durability, zero maintenance and the look of genuine stone.',
    // Replace with your own photo — drop in /images/products/uv-marble.jpg
    image: 'https://images.unsplash.com/photo-1615971677021-86ded0ccae97?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=1400&q=80',
    badge: 'Premium',
    badgeColor: 'green',
    accentColor: '#43A047',
    gradientFrom: '#f0faf0',
    gradientTo: '#d4edda',
    features: [
      'Photorealistic marble patterns',
      'High-resolution UV printing',
      'Scratch & stain resistant',
      'Seamless large-format sheets',
      'No sealing or polishing needed',
      'Consistent, gap-free patterns',
    ],
    applications: ['Dining Areas', 'Bathrooms', 'Reception Counters', 'Wall Cladding', 'Floor Coverings', 'Furniture Wrapping'],
    gallery: [
      'https://images.unsplash.com/photo-1615971677021-86ded0ccae97?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520637836862-4d197d617c13?auto=format&fit=crop&w=800&q=80',
    ],
  },
]

// ------- WHY CHOOSE US -------
export const WHY_CHOOSE_US = [
  {
    icon: 'Droplets',
    title: 'Waterproof',
    description: '100% waterproof materials ideal for kitchens, bathrooms and high-humidity environments.',
    color: '#1565C0',
    bg: '#EFF6FF',
  },
  {
    icon: 'ShieldCheck',
    title: 'Durable',
    description: 'Impact-resistant, long-lasting panels that keep their beauty and finish for years.',
    color: '#E53935',
    bg: '#FFF5F5',
  },
  {
    icon: 'Wrench',
    title: 'Easy Installation',
    description: 'Simple click-fit system means fast professional installation with no dust or mess.',
    color: '#FBC02D',
    bg: '#FFFBF0',
  },
  {
    icon: 'Sparkles',
    title: 'Elegant Designs',
    description: '500+ designs across textures, patterns and finishes to match every décor style.',
    color: '#43A047',
    bg: '#F0FAF0',
  },
  {
    icon: 'Star',
    title: 'Low Maintenance',
    description: 'Wipe-clean surface — no painting, polishing or expensive upkeep ever needed.',
    color: '#7B1FA2',
    bg: '#F5F0FF',
  },
  {
    icon: 'IndianRupee',
    title: 'Affordable Pricing',
    description: 'Premium quality at competitive prices. Best value interior transformation on the market.',
    color: '#E65100',
    bg: '#FFF8F0',
  },
]

// ------- TESTIMONIALS -------
export const TESTIMONIALS = [
  {
    name: 'Rahul Sharma',
    location: 'Mumbai',
    rating: 5,
    review:
      'Absolutely stunning panels! My living room looks like a 5-star hotel now. The installation team was professional and the quality is exceptional. Very happy with AKR!',
    product: 'PVC Panels',
    initials: 'RS',
    avatarColor: '#E53935',
  },
  {
    name: 'Priya Patel',
    location: 'Bangalore',
    rating: 5,
    review:
      'The fluted panels in my office reception transformed the entire space. Everyone who walks in compliments how premium it looks. Highly recommend AKR Panels!',
    product: 'Fluted Panels',
    initials: 'PP',
    avatarColor: '#FBC02D',
  },
  {
    name: 'Anita Singh',
    location: 'Delhi',
    rating: 5,
    review:
      'UV Marble sheets in my kitchen look absolutely real! Saved so much compared to actual marble and maintenance is a breeze. Would definitely order again.',
    product: 'UV Marble Sheets',
    initials: 'AS',
    avatarColor: '#43A047',
  },
  {
    name: 'Mohammed Khan',
    location: 'Hyderabad',
    rating: 5,
    review:
      'Used AKR panels for our entire commercial complex. Quality, pricing, and after-sales service are all outstanding. Will definitely use them for our next project too.',
    product: 'PVC Panels',
    initials: 'MK',
    avatarColor: '#1565C0',
  },
  {
    name: 'Deepa Menon',
    location: 'Chennai',
    rating: 5,
    review:
      "The marble sheets look so authentic that my guests always think it's real stone. Amazing product quality at very reasonable prices. AKR is the best!",
    product: 'UV Marble Sheets',
    initials: 'DM',
    avatarColor: '#7B1FA2',
  },
  {
    name: 'Vikram Reddy',
    location: 'Pune',
    rating: 5,
    review:
      'Quick delivery, super easy installation, beautiful result. The fluted panels on my accent wall are the absolute highlight of my home. Stunning work!',
    product: 'Fluted Panels',
    initials: 'VR',
    avatarColor: '#E65100',
  },
]

// ------- GALLERY -------
export const GALLERY_CATEGORIES = [
  { id: 'all',           label: 'All Projects' },
  { id: 'pvc-panels',   label: 'PVC Panels' },
  { id: 'fluted-panels', label: 'Fluted Panels' },
  { id: 'uv-marble',    label: 'UV Marble' },
]

// Gallery images use Unsplash until you drop in your own at /images/gallery/g1.jpg … g12.jpg
export const GALLERY_ITEMS = [
  { id: 1,  category: 'pvc-panels',    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',  title: 'Modern Living Room',     location: 'Mumbai' },
  { id: 2,  category: 'fluted-panels', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', title: 'Office Reception',       location: 'Bangalore' },
  { id: 3,  category: 'uv-marble',     image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80',    title: 'Luxury Bathroom',        location: 'Delhi' },
  { id: 4,  category: 'pvc-panels',    image: 'https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?auto=format&fit=crop&w=800&q=80', title: 'Bedroom Feature Wall',   location: 'Hyderabad' },
  { id: 5,  category: 'fluted-panels', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', title: 'Restaurant Interior',    location: 'Chennai' },
  { id: 6,  category: 'uv-marble',     image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',    title: 'Kitchen Cladding',       location: 'Pune' },
  { id: 7,  category: 'pvc-panels',    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=800&q=80',  title: 'Corridor Panels',        location: 'Mumbai' },
  { id: 8,  category: 'fluted-panels', image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',  title: 'Retail Store Wall',      location: 'Bangalore' },
  { id: 9,  category: 'uv-marble',     image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',  title: 'Dining Area',            location: 'Delhi' },
  { id: 10, category: 'pvc-panels',    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80',  title: 'Hotel Lobby',            location: 'Hyderabad' },
  { id: 11, category: 'fluted-panels', image: 'https://images.unsplash.com/photo-1586023492125-27272f1a8c3f?auto=format&fit=crop&w=800&q=80',  title: 'Home Theatre Wall',      location: 'Chennai' },
  { id: 12, category: 'uv-marble',     image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',  title: 'Commercial Reception',   location: 'Pune' },
]

// ------- CATALOG -------
export const CATALOG_ITEMS = [
  {
    id: 1,
    name: 'PVC Panels Collection 2024',
    description: 'Complete range of PVC panels with 200+ designs, textures and finishes.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    file: '/catalogs/pvc-panels-catalog.pdf',
    pages: 48,
    accentColor: '#E53935',
  },
  {
    id: 2,
    name: 'Fluted Panels Lookbook',
    description: 'Architectural fluted panel designs, profiles and installation guide.',
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=800&q=80',
    file: '/catalogs/fluted-panels-catalog.pdf',
    pages: 32,
    accentColor: '#FBC02D',
  },
  {
    id: 3,
    name: 'UV Marble Sheets Catalog',
    description: 'Premium marble patterns, finishes and application examples.',
    image: 'https://images.unsplash.com/photo-1615971677021-86ded0ccae97?auto=format&fit=crop&w=800&q=80',
    file: '/catalogs/uv-marble-catalog.pdf',
    pages: 36,
    accentColor: '#43A047',
  },
]
