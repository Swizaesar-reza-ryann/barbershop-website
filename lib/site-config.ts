export const siteConfig = {
  // Business Info
  name: 'NOIR',
  tagline: 'Premium Grooming Experience',
  description: 'Where precision meets style',
  established: '2018',

  // Contact Info
  phone: '(+62) 82258526357',
  phoneRaw: '+6282258526357',
  email: 'info@noirbarbershop.com',

  // Address
  address: {
    street: '123 Main Street, Suite 100',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    full: '123 Main Street, Suite 100\nNew York, NY 10001',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle%20NYC!5e0!3m2!1sen!2sus!4v1635181234567!5m2!1sen!2sus',
  },

  // Business Hours
  hours: [
    { days: 'mondayFriday', time: '9:00 AM - 8:00 PM' },
    { days: 'saturday', time: '9:00 AM - 6:00 PM' },
    { days: 'sunday', time: '10:00 AM - 5:00 PM' },
  ],

  // Social Links
  social: {
    instagram: 'https://instagram.com/noirbarbershop',
    facebook: 'https://facebook.com/noirbarbershop',
    twitter: 'https://twitter.com/noirbarbershop',
  },

  // Hero Section
  hero: {
    headline: 'Premium Grooming',
    headlineAccent: 'Experience',
    subtitle: 'Precision cuts, classic style',
    image: '/images/hero-barbershop.jpg',
  },

  // Services
  services: [
    {
      id: 'haircut',
      key: 'haircut',
      icon: 'Scissors',
      title: 'Haircut',
      description:
        'Precision cuts tailored to your style. Includes consultation, wash, cut, and styling.',
      price: '$35',
      priceValue: 35,
    },
    {
      id: 'beard-trim',
      key: 'beardTrim',
      icon: 'Sparkles',
      title: 'Beard Trim',
      description:
        'Expert beard shaping and grooming. Hot towel treatment included for perfect finish.',
      price: '$25',
      priceValue: 25,
    },
    {
      id: 'hair-coloring',
      key: 'styling',
      icon: 'Palette',
      title: 'Hair Coloring',
      description: 'Professional color services from subtle highlights to bold transformations.',
      price: '$60+',
      priceValue: 60,
    },
    {
      id: 'kids-cut',
      key: 'kidsCut',
      icon: 'Baby',
      title: 'Kids Cut',
      description: 'Gentle, patient service for our youngest clients. Fun experience guaranteed.',
      price: '$20',
      priceValue: 20,
    },
    {
      id: 'haircut-beard',
      key: 'haircutBeard',
      icon: 'Scissors',
      title: 'Haircut + Beard Trim',
      description: 'Complete grooming package with precision haircut and expert beard styling.',
      price: '$55',
      priceValue: 55,
    },
  ],

  // Team Members
  team: [
    {
      name: 'Marcus Cole',
      specialty: 'Master Barber & Founder',
      image: '/images/barber-1.jpg',
      instagram: 'https://instagram.com/marcuscole',
    },
    {
      name: 'James Rivera',
      specialty: 'Fade Specialist',
      image: '/images/barber-2.jpg',
      instagram: 'https://instagram.com/jamesrivera',
    },
    {
      name: 'David Chen',
      specialty: 'Beard Expert',
      image: '/images/barber-3.jpg',
      instagram: 'https://instagram.com/davidchen',
    },
  ],

  // Gallery Images
  gallery: [
    { src: '/images/gallery-1.jpg', alt: 'Modern fade haircut' },
    { src: '/images/gallery-2.jpg', alt: 'Beard grooming' },
    { src: '/images/gallery-3.jpg', alt: 'Classic pompadour' },
    { src: '/images/gallery-4.jpg', alt: 'Textured crop' },
    { src: '/images/gallery-5.jpg', alt: 'Barber at work' },
    { src: '/images/gallery-6.jpg', alt: 'Hot towel treatment' },
  ],

  // Testimonials
  testimonials: [
    {
      name: 'Michael Thompson',
      text: 'Best barbershop in the city. Marcus always knows exactly what I want and the atmosphere is incredible. Been coming here for 3 years.',
      rating: 5,
    },
    {
      name: 'Robert Kim',
      text: 'Finally found a place that can handle my beard properly. The hot towel treatment is a game changer. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Daniel Martinez',
      text: 'The attention to detail here is unmatched. Every cut is precise and the team really cares about their craft. Worth every penny.',
      rating: 5,
    },
  ],

  // Booking Time Slots
  timeSlots: [
    '9:00 AM',
    '9:30 AM',
    '10:00 AM',
    '10:30 AM',
    '11:00 AM',
    '11:30 AM',
    '12:00 PM',
    '12:30 PM',
    '1:00 PM',
    '1:30 PM',
    '2:00 PM',
    '2:30 PM',
    '3:00 PM',
    '3:30 PM',
    '4:00 PM',
    '4:30 PM',
    '5:00 PM',
    '5:30 PM',
    '6:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
  ],
};

export type SiteConfig = typeof siteConfig;
