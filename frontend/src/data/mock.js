// Mock data for Studio CHAVIVI Photography Portfolio

export const heroData = {
  name: "Studio CHAVIVI",
  title: "Visual Artist & Web3 Builder",
  heroImage: "https://images.unsplash.com/photo-1614644176846-4f7069a61177?w=1920&q=95"
};

// Collection A: The Analog Pulse (Film Photography - B&W)
export const analogCollection = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1429292394373-ddbcc6bb7468?w=1200&q=90",
    title: "Urban Shadows",
    camera: "Leica M6",
    film: "Kodak Tri-X 400",
    location: "New York",
    collection: "analog"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1522897048979-e407743f3603?w=1200&q=90",
    title: "Crosswalk Geometry",
    camera: "Hasselblad 500CM",
    film: "Ilford HP5 Plus",
    location: "Tokyo",
    collection: "analog"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1652985808809-08b53267628b?w=1200&q=90",
    title: "Portrait in Noir",
    camera: "Leica M6",
    film: "Kodak Portra 400",
    location: "Paris",
    collection: "analog"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1518041381468-c69524b5daf9?w=1200&q=90",
    title: "The Photographer",
    camera: "Contax T2",
    film: "Cinestill 800T",
    location: "Berlin",
    collection: "analog"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1471377375227-29eb574e942b?w=1200&q=90",
    title: "Subway Solitude",
    camera: "Olympus Mju II",
    film: "Kodak Tri-X 400",
    location: "London",
    collection: "analog"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1523572989266-8239d24ebb68?w=1200&q=90",
    title: "Street Companion",
    camera: "Leica M6",
    film: "Ilford Delta 3200",
    location: "Milan",
    collection: "analog"
  }
];

// Collection B: Digital Fragments (Digital Photography - Color + B&W)
export const digitalCollection = [
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1699289644404-5bb3b9889705?w=1200&q=90",
    title: "Golden Hour",
    camera: "Sony α7R IV",
    lens: "Zeiss 55mm f/1.8",
    location: "Los Angeles",
    collection: "digital"
  },
  {
    id: 8,

export const fragmentsData = {
  title: "Fragments",
  bio: "Fragments of a shadow. Between the mechanical click of a Leica and the digital pulse of the blockchain, I search for the 'indestructible'—that which Kafka sought in letters, I seek in light and grain. Navigating the quiet architecture of existence. These are my remnants."
};

    url: "https://images.unsplash.com/photo-1614582222696-8027eeaa31e1?w=1200&q=90",
    title: "Rails to Infinity",
    camera: "Canon EOS R5",
    lens: "RF 24-70mm f/2.8",
    location: "Chicago",
    collection: "digital"
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1680698334862-81a24b4eefbf?w=1200&q=90",
    title: "Tokyo Nights",
    camera: "Fujifilm X-T4",
    lens: "XF 23mm f/1.4",
    location: "Tokyo",
    collection: "digital"
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1653336251522-23cc02b96f6a?w=1200&q=90",
    title: "Architectural Flow",
    camera: "Sony α7R IV",
    lens: "Sony 16-35mm f/2.8",
    location: "Dubai",
    collection: "digital"
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1643878585016-e026fa8b6166?w=1200&q=90",
    title: "Modern Facade",
    camera: "Nikon Z9",
    lens: "Nikkor Z 24-120mm f/4",
    location: "Singapore",
    collection: "digital"
  },
  {
    id: 12,
    url: "https://images.unsplash.com/photo-1688818228795-d465bf6e3c35?w=1200&q=90",
    title: "Red Structure",
    camera: "Canon EOS R5",
    lens: "RF 70-200mm f/2.8",
    location: "Copenhagen",
    collection: "digital"
  }
];

// Combined gallery for all collections view
export const galleryImages = [...analogCollection, ...digitalCollection];

export const journalEntries = [
  {
    id: 1,
    title: "The Weight of Light",
    date: "2024.12.15",
    excerpt: "In the space between shadow and illumination, there exists a truth that no algorithm can replicate—the grain of existence itself.",
    link: "https://paragraph.xyz/@the_observer/the-weight-of-light"
  },
  {
    id: 2,
    title: "Grain and Silence",
    date: "2024.11.28",
    excerpt: "Each frame is a fragment of time, suspended in silver halide and memory. The mechanical click becomes a meditation.",
    link: "https://paragraph.xyz/@the_observer/grain-and-silence"
  },
  {
    id: 3,
    title: "Digital Permanence",
    date: "2024.10.03",
    excerpt: "Between the immutable ledger and the ephemeral moment, I archive what cannot be destroyed—the indestructible Kafka sought.",
    link: "https://paragraph.xyz/@the_observer/digital-permanence"
  }
];

export const seriesData = {
  title: "April 2026: The First Exhibition",
  curatorNote: "In the liminal space between analog grain and digital precision, Studio CHAVIVI presents a meditation on permanence and impermanence. These photographs—some captured on silver halide, others on silicon sensors—converge in their pursuit of the indestructible. Each frame is both a fragment and a whole, a moment suspended between the mechanical and the infinite.",
  featured: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1614644176846-4f7069a61177?w=1200&q=90",
      title: "Midnight Walk",
      medium: "Film Photography",
      year: "2024"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1680698334862-81a24b4eefbf?w=1200&q=90",
      title: "Tokyo Nights",
      medium: "Digital Photography",
      year: "2025"
    }
  ]
};

export const socialLinks = {
  farcaster: "https://warpcast.com/chavivi",
  twitter: "https://twitter.com/chavivi_su",
  paragraph: "https://paragraph.xyz/@the_observer",
  ethDomain: "suguanxi.eth"
};
