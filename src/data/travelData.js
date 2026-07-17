import santoriniImg from '../assets/santorini.png';
import kyotoImg from '../assets/kyoto.png';
import swissAlpsImg from '../assets/swiss_alps.png';
import serengetiImg from '../assets/serengeti.png';

export const destinationsData = [
  {
    id: 1,
    title: "Santorini",
    location: "Greece",
    image: santoriniImg,
    price: 1200,
    rating: 4.9,
    duration: "5 Days",
    category: "Beaches"
  },
  {
    id: 2,
    title: "Kyoto",
    location: "Japan",
    image: kyotoImg,
    price: 1500,
    rating: 4.8,
    duration: "7 Days",
    category: "Culture"
  },
  {
    id: 3,
    title: "Swiss Alps",
    location: "Switzerland",
    image: swissAlpsImg,
    price: 1800,
    rating: 4.9,
    duration: "6 Days",
    category: "Mountains"
  },
  {
    id: 4,
    title: "Serengeti",
    location: "Tanzania",
    image: serengetiImg,
    price: 2200,
    rating: 4.7,
    duration: "8 Days",
    category: "Adventure"
  }
];

export const packagesData = [
  {
    id: 1,
    title: "Mediterranean Luxury Getaway",
    location: "Santorini, Greece",
    image: santoriniImg,
    price: 1200,
    rating: 4.9,
    duration: "5 Days",
    description: "Relax in luxury with white-domed suites overlooking the Aegean Sea, private boat tours, and wine tasting.",
    features: ["Infinity Pool Suite", "Private Sunset Cruise", "Wine Tasting Tour", "Airport Transfers Included"]
  },
  {
    id: 2,
    title: "Kyoto Historic Heritage Tour",
    location: "Kyoto, Japan",
    image: kyotoImg,
    price: 1500,
    rating: 4.8,
    duration: "7 Days",
    description: "Explore the ancient temples, walk through bamboo forests, witness tea ceremonies, and sleep in a traditional Ryokan.",
    features: ["Ryokan Experience", "Guided Temple & Shrine Tour", "Kimono Dress-up Session", "Shinkansen Bullet Train Pass"]
  },
  {
    id: 3,
    title: "Swiss Alpine Wonders & Ski",
    location: "Zermatt, Switzerland",
    image: swissAlpsImg,
    price: 1800,
    rating: 4.9,
    duration: "6 Days",
    description: "Breathtaking views of the Matterhorn, luxury ski resort lodging, scenic train rides, and alpine cheese fondues.",
    features: ["Matterhorn View Chalet", "Ski Pass & Equipment Hire", "Glacier Express Tickets", "Fondue Dining Experience"]
  },
  {
    id: 4,
    title: "Grand Serengeti Wild Safari",
    location: "Serengeti National Park, Tanzania",
    image: serengetiImg,
    price: 2200,
    rating: 4.7,
    duration: "8 Days",
    description: "Witness the Great Migration, enjoy guided game drives in open-top 4x4s, and stay in premium eco-safari tents.",
    features: ["Luxury Eco-Safari Glamping", "Daily Game Drives with Experts", "Hot Air Balloon Flight", "All Meals Included"]
  }
];

export const servicesData = [
  {
    id: 1,
    icon: "✈️",
    title: "Easy Flight Booking",
    description: "We book your flights with the top airlines, securing the best flight routes and price match guarantees."
  },
  {
    id: 2,
    icon: "🏨",
    title: "Premium Accommodation",
    description: "Handpicked hotels, villas, and resorts evaluated for exceptional service, location, and comfort."
  },
  {
    id: 3,
    icon: "🗺️",
    title: "Curated Guided Tours",
    description: "Local expert guides who reveal hidden spots and share rich histories to bring destinations to life."
  },
  {
    id: 4,
    icon: "🛡️",
    title: "Complete Travel Insurance",
    description: "Full-coverage medical, cancellation, and luggage insurance policies for ultimate peace of mind."
  }
];

export const testimonialsData = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Adventure Blogger",
    avatar: "👩‍🦰",
    rating: 5,
    text: "The Santorini getaway was perfectly organized! The private sunset cruise was the highlight of our trip. Props to the tour planner!"
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Family Traveler",
    avatar: "👨‍💻",
    rating: 5,
    text: "Our family loved the Kyoto tour. The balance between organized activities and free time was excellent. Highly recommend the Ryokan experience!"
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Frequent Flyer",
    avatar: "👩‍⚕️",
    rating: 4,
    text: "Swiss Alps was breathtaking. The Glacier Express booking was seamless, and the ski lodge was absolute luxury. Will definitely book again!"
  }
];
