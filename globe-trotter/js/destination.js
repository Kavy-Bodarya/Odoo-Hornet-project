/**
 * destination.js — Hornet Destination Information Hub
 * Handles dynamic content population for 9 handpicked global destinations
 */

const DESTINATIONS_DATA = {
  'new-york': {
    title: 'New York City',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
    cost: '$$$ COST',
    badge: 'POPULAR',
    rating: '4.8',
    description: 'Experience the unmatched energy of the Big Apple. From Broadway theater lights and the bustle of Times Square to the tranquil pathways of Central Park, world-class dining, and iconic skyscrapers, New York is a global hub of culture and exploration.',
    highlights: [
      { text: 'See a Broadway Show', icon: 'theater_comedy' },
      { text: 'Walk through Central Park', icon: 'park' },
      { text: 'Visit the Statue of Liberty & Ellis Island', icon: 'explore' },
      { text: 'Stunning views from Empire State Building', icon: 'apartment' },
      { text: 'Enjoy artisanal food at Chelsea Market', icon: 'restaurant' }
    ],
    reviews: [
      { name: 'Alice K.', rating: 5, comment: 'Hornet made planning my New York itinerary incredibly simple. The city is massive, but Table Mountain and central stays were easy to organize!' },
      { name: 'John D.', rating: 4, comment: 'Busy, noisy, but absolutely magnificent. Loved the dining recommendations.' }
    ]
  },
  'bali': {
    title: 'Bali',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    cost: '$ COST',
    badge: 'TRENDING',
    rating: '4.9',
    description: 'Indulge in an Indonesian paradise rich in spiritual heritage, tropical climates, and diverse ecosystems. Marvel at volcanic peaks, surf epic coastal swells, stroll through ancient temples, and recharge in emerald rice paddies.',
    highlights: [
      { text: 'Interact at Ubud Monkey Forest', icon: 'pets' },
      { text: 'Catch sunset at Uluwatu Temple', icon: 'wb_sunny' },
      { text: 'Surf & shop in vibrant Seminyak', icon: 'surfing' },
      { text: 'Trek the Tegallalang Rice Terraces', icon: 'landscape' },
      { text: 'Dive the coral reefs in Menjangan', icon: 'scuba_diving' }
    ],
    reviews: [
      { name: 'Sarah M.', rating: 5, comment: 'A spiritual getaway that surpassed all expectations. Super easy to log all hotel reservations!' },
      { name: 'Mike T.', rating: 5, comment: 'Surfing, relaxation, and fresh food. Highly recommend Seminyak beach houses.' }
    ]
  },
  'swiss-alps': {
    title: 'Swiss Alps',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80',
    cost: '$$$ COST',
    badge: 'WINTER',
    rating: '4.7',
    description: 'Breathe in pristine mountain air and scale dramatic ridges. The Swiss Alps are home to some of the world’s most renowned ski resorts, glacier lakes, and charming villages where cars are banned and adventure is a way of life.',
    highlights: [
      { text: 'Climb or ski near the Matterhorn', icon: 'ac_unit' },
      { text: 'Explore car-free Zermatt village', icon: 'pedestrian_gate' },
      { text: 'Skydive or hike in scenic Interlaken', icon: 'paragliding' },
      { text: 'Take the panoramic Bernina Express train', icon: 'train' }
    ],
    reviews: [
      { name: 'Chloe B.', rating: 5, comment: 'Seeing the snow caps in Zermatt was a highlights of my year. Definitely worth every dollar.' },
      { name: 'Daniel R.', rating: 4, comment: 'Premium and pricey, but transit and views are absolutely top-tier.' }
    ]
  },
  'marrakech': {
    title: 'Marrakech',
    image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80',
    cost: '$$ COST',
    badge: 'CULTURE',
    rating: '4.6',
    description: 'An ancient imperial capital bursting with color, spices, and historic masonry. Navigate narrow streets within the mediaeval medina, bargaining for artisan rugs, custom lanterns, and sampling traditional tagine.',
    highlights: [
      { text: 'Feel the energy at Jemaa el-Fnaa square', icon: 'festival' },
      { text: 'Admire the tilework of Bahia Palace', icon: 'domain' },
      { text: 'Walk through Majorelle Garden oasis', icon: 'forest' },
      { text: 'Bargain in the bustling Medina Souks', icon: 'local_mall' }
    ],
    reviews: [
      { name: 'Amina L.', rating: 5, comment: 'Majorelle Garden is beautiful. Bring a camera and plan early in the morning.' },
      { name: 'Liam W.', rating: 4, comment: 'Incredible atmosphere. The spices, markets, and street performances are unmatched.' }
    ]
  },
  'tokyo': {
    title: 'Tokyo',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    cost: '$$ COST',
    badge: 'TECH & ART',
    rating: '4.9',
    description: 'Tokyo, Japan’s bustling capital, blends ultramodern neon skyscrapers with historic temples. Celebrated for its unmatched public transport, cleanliness, safety, and a legendary food culture.',
    highlights: [
      { text: 'Cross the famous Shibuya Crossing', icon: 'directions_walk' },
      { text: 'Visit the historic Senso-ji Temple', icon: 'temple_buddhist' },
      { text: 'Explore tech and anime in Akihabara', icon: 'smart_toy' },
      { text: 'Walk the peaceful grounds of Meiji Shrine', icon: 'park' }
    ],
    reviews: [
      { name: 'Kenji S.', rating: 5, comment: 'Cleanest city I have ever visited. The food is incredible wherever you go.' },
      { name: 'Sophie L.', rating: 5, comment: 'Contrasting technology with ancient history was an absolute marvel.' }
    ]
  },
  'paris': {
    title: 'Paris',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    cost: '$$$ COST',
    badge: 'ROMANCE',
    rating: '4.8',
    description: 'Paris, France’s capital, is a global center for fashion, cuisine, architecture, and art. Its historic core is bordered by the River Seine, featuring romantic boulevards and sidewalk cafés.',
    highlights: [
      { text: 'Ascend the iconic Eiffel Tower', icon: 'tour' },
      { text: 'See the masterpieces at the Louvre', icon: 'palette' },
      { text: 'Cruise down the beautiful River Seine', icon: 'directions_boat' },
      { text: 'Explore the cobblestone streets of Montmartre', icon: 'storefront' }
    ],
    reviews: [
      { name: 'Jean P.', rating: 5, comment: 'Sipping espresso at a street corner café is the true definition of relaxation.' },
      { name: 'Emily G.', rating: 4, comment: 'Breathtaking architecture, though lines can be long. Purchase museum passes in advance!' }
    ]
  },
  'sydney': {
    title: 'Sydney',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
    cost: '$$ COST',
    badge: 'COASTAL',
    rating: '4.7',
    description: 'Sydney is a magnificent harbor city offering a dynamic blend of sandy coastlines, sprawling botanic gardens, and a landmark harbor architecture known worldwide.',
    highlights: [
      { text: 'Tour the iconic Sydney Opera House', icon: 'music_note' },
      { text: 'Walk the sandy trails at Bondi Beach', icon: 'beach_access' },
      { text: 'Climb the massive Sydney Harbour Bridge', icon: 'construction' },
      { text: 'Spend an afternoon at Darling Harbour', icon: 'directions_boat' }
    ],
    reviews: [
      { name: 'Luke W.', rating: 5, comment: 'The Harbour Bridge climb at sunset was the highlight of our trip. Absolutely breathtaking.' },
      { name: 'Anna F.', rating: 4, comment: 'Great coffee culture, beautiful beaches, and extremely walkable.' }
    ]
  },
  'cape-town': {
    title: 'Cape Town',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80',
    cost: '$$ COST',
    badge: 'ADVENTURE',
    rating: '4.8',
    description: 'Perched on the peninsula where two oceans meet, Cape Town is home to rich cultural histories, diverse nature reserves, rolling wine estates, and the imposing Table Mountain.',
    highlights: [
      { text: 'Ride the cableway up Table Mountain', icon: 'filter_hdr' },
      { text: 'See the penguins at Boulders Beach', icon: 'flutter_dash' },
      { text: 'Drive the scenic Cape Peninsula route', icon: 'directions_car' },
      { text: 'Learn history at Robben Island Museum', icon: 'menu_book' }
    ],
    reviews: [
      { name: 'David L.', rating: 5, comment: 'A stunning mix of coastlines, peaks, and wine valleys. Stellenbosch vineyards are incredible.' },
      { name: 'Lisa V.', rating: 5, comment: 'Watching penguins waddle around at Boulders Beach is an absolute dream come true.' }
    ]
  },
  'rome': {
    title: 'Rome',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
    cost: '$$ COST',
    badge: 'HISTORIC',
    rating: '4.8',
    description: 'Rome, the capital of Italy, is a sprawling metropolis with nearly 3,000 years of globally influential art, architecture, and ruins. Rome holds a special charm for food lovers and history buffs.',
    highlights: [
      { text: 'Walk inside the ancient Colosseum', icon: 'history' },
      { text: 'Visit the Vatican City & Sistine Chapel', icon: 'church' },
      { text: 'Toss a coin into the Trevi Fountain', icon: 'payments' },
      { text: 'Marvel at the dome of the Pantheon', icon: 'account_balance' }
    ],
    reviews: [
      { name: 'Marco B.', rating: 5, comment: 'Every street corner reveals a new ruins or beautiful basilica. And the pasta is heavenly.' },
      { name: 'Jessica R.', rating: 5, comment: 'Very busy but completely stunning. Rome captures the heart immediately.' }
    ]
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  // Auth guard (optional but lets us show user avatar)
  const session = await requireAuth();
  if (session) {
    setUserAvatar(session);
    setupLogout();
  }
  setupMobileNav();

  // Extract ID from URL
  const params = new URLSearchParams(window.location.search);
  const destId = params.get('id') || 'new-york';

  const destData = DESTINATIONS_DATA[destId];
  if (!destData) {
    window.location.href = '404.html';
    return;
  }

  // Populate HTML elements
  document.title = `${destData.title} — Destination Details`;
  document.getElementById('breadcrumb-dest').textContent = destData.title;
  document.getElementById('mobile-title').textContent     = destData.title;
  document.getElementById('dest-title').textContent       = destData.title;
  
  const heroImg = document.getElementById('dest-hero-image');
  if (heroImg) {
    heroImg.src = destData.image;
    heroImg.alt = destData.title;
  }

  const badgeEl = document.getElementById('dest-badge');
  if (badgeEl) {
    badgeEl.textContent = destData.badge;
  }

  const ratingEl = document.getElementById('dest-rating');
  if (ratingEl) {
    ratingEl.textContent = destData.rating;
  }

  const costEl = document.getElementById('dest-cost');
  if (costEl) {
    costEl.textContent = destData.cost.split(' ')[0]; // Show only '$', '$$', '$$$'
  }

  const descEl = document.getElementById('dest-description');
  if (descEl) {
    descEl.textContent = destData.description;
  }

  // Pre-fill CTA link
  const planCta = document.getElementById('plan-trip-cta');
  if (planCta) {
    planCta.href = `create-trip.html?dest=${encodeURIComponent(destData.title)}`;
  }

  // Highlights list
  const highlightsContainer = document.getElementById('dest-highlights');
  if (highlightsContainer) {
    highlightsContainer.innerHTML = destData.highlights.map(h => `
      <li class="flex items-center gap-3 p-3 bg-[#f8fafb] border border-[#eceeef] rounded-xl text-sm font-semibold text-[#191c1d]">
        <span class="material-symbols-outlined text-[#005e97] text-[20px]">${h.icon}</span>
        <span>${escapeHTML(h.text)}</span>
      </li>
    `).join('');
  }

  // Reviews list
  const reviewsContainer = document.getElementById('dest-reviews');
  if (reviewsContainer) {
    reviewsContainer.innerHTML = destData.reviews.map(r => {
      const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
      return `
        <div class="border-b border-[#f2f4f5] last:border-b-0 pb-4 last:pb-0">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="text-sm font-bold text-[#191c1d]">${escapeHTML(r.name)}</span>
            <span class="text-xs text-[#a43c12] font-semibold tracking-wide">${stars}</span>
          </div>
          <p class="text-xs text-[#707882] leading-relaxed italic">"${escapeHTML(r.comment)}"</p>
        </div>
      `;
    }).join('');
  }
});
