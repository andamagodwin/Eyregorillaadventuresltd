export type SearchDestination = '' | 'uganda' | 'rwanda' | 'tanzania';
export type SearchCategory =
    | ''
    | 'gorilla-trekking'
    | 'wildlife-safari'
    | 'chimpanzee-tracking'
    | 'bird-watching'
    | 'cultural-tours'
    | 'adventure-activities'
    | 'private-tours'
    | 'honeymoon';

export type SearchDuration = '' | 'short' | 'classic' | 'extended' | 'grand';
export type SearchPriceRange = '' | 'under-1500' | '1500-3000' | '3000-5000' | '5000-plus';

export interface SafariSearchFilters {
    destination: SearchDestination;
    category: SearchCategory;
    duration: SearchDuration;
    price: SearchPriceRange;
}

export interface SafariCatalogItem {
    id: string;
    title: string;
    destinations: Exclude<SearchDestination, ''>[];
    category: Exclude<SearchCategory, ''>;
    categoryLabel: string;
    days: number;
    durationLabel: string;
    priceUsd: number;
    priceLabel: string;
    summary: string;
    highlights: string[];
    image: string;
    route: string;
}

export const destinationOptions: { value: SearchDestination; label: string }[] = [
    { value: '', label: 'Destination' },
    { value: 'uganda', label: 'Uganda' },
    { value: 'rwanda', label: 'Rwanda' },
    { value: 'tanzania', label: 'Tanzania' },
];

export const categoryOptions: { value: SearchCategory; label: string }[] = [
    { value: '', label: 'Category' },
    { value: 'gorilla-trekking', label: 'Gorilla Trekking' },
    { value: 'wildlife-safari', label: 'Wildlife Safaris' },
    { value: 'chimpanzee-tracking', label: 'Chimpanzee Tracking' },
    { value: 'bird-watching', label: 'Birdwatching Tours' },
    { value: 'cultural-tours', label: 'Cultural Tours' },
    { value: 'adventure-activities', label: 'Adventure & Hiking' },
    { value: 'private-tours', label: 'Private & Tailor-Made' },
    { value: 'honeymoon', label: 'Honeymoon Safaris' },
];

export const durationOptions: { value: SearchDuration; label: string }[] = [
    { value: '', label: 'Duration' },
    { value: 'short', label: 'Short (2–4 Days)' },
    { value: 'classic', label: 'Classic (5–7 Days)' },
    { value: 'extended', label: 'Extended (8–11 Days)' },
    { value: 'grand', label: 'Grand Safari (12+ Days)' },
];

export const priceRangeOptions: { value: SearchPriceRange; label: string }[] = [
    { value: '', label: 'Price Range' },
    { value: 'under-1500', label: 'Under $1,500' },
    { value: '1500-3000', label: '$1,500 – $3,000' },
    { value: '3000-5000', label: '$3,000 – $5,000' },
    { value: '5000-plus', label: '$5,000+' },
];

export const safariCatalog: SafariCatalogItem[] = [
    // GORILLA TREKKING
    {
        id: 'ug-3d-gorilla',
        title: '3 Days Bwindi Gorilla Trekking Safari',
        destinations: ['uganda'],
        category: 'gorilla-trekking',
        categoryLabel: 'Gorilla Trekking',
        days: 3,
        durationLabel: '3 Days',
        priceUsd: 1500,
        priceLabel: 'From $1,500 pp',
        summary: 'Encounter endangered mountain gorillas in Bwindi Impenetrable National Park with a scenic Batwa community walk.',
        highlights: ['Bwindi mountain gorilla permit & trek', 'Batwa cultural walk', 'Private 4x4 transfer via the Equator'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293915/eyre_gorilla/images/gorilla/gorilla1.jpg',
        route: '/services/gorilla-trekking',
    },
    {
        id: 'ug-5d-gorilla-chimps',
        title: '5 Days Uganda Gorillas & Chimpanzees Fly-In Safari',
        destinations: ['uganda'],
        category: 'gorilla-trekking',
        categoryLabel: 'Gorilla Trekking',
        days: 5,
        durationLabel: '5 Days',
        priceUsd: 2650,
        priceLabel: 'From $2,650 pp',
        summary: 'Combine chimpanzee tracking in Kibale Forest with mountain gorilla trekking in Bwindi and a scenic return flight to Entebbe.',
        highlights: ['Kibale chimpanzee tracking', 'Bwindi gorilla trekking', 'Bigodi community & return flight'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022159/eyre_gorilla/gorilla_guide/guide-04.jpg',
        route: '/services/gorilla-trekking',
    },
    {
        id: 'ug-7d-gorilla-wildlife',
        title: '7 Days Uganda Primates & Wildlife Classic',
        destinations: ['uganda'],
        category: 'gorilla-trekking',
        categoryLabel: 'Gorilla Trekking',
        days: 7,
        durationLabel: '7 Days',
        priceUsd: 3250,
        priceLabel: 'From $3,250 pp',
        summary: 'Kibale chimpanzees, Queen Elizabeth game drives & Kazinga Channel cruise, Bwindi gorillas, and Lake Mburo zebras.',
        highlights: ['Gorillas in Bwindi + Chimps in Kibale', 'Kazinga Channel boat cruise', 'Lake Mburo game drive'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293926/eyre_gorilla/images/image3.jpg',
        route: '/services/gorilla-trekking',
    },
    {
        id: 'rw-3d-gorilla',
        title: '3 Days Rwanda Volcanoes Gorilla Trek',
        destinations: ['rwanda'],
        category: 'gorilla-trekking',
        categoryLabel: 'Gorilla Trekking',
        days: 3,
        durationLabel: '3 Days',
        priceUsd: 2450,
        priceLabel: 'From $2,450 pp',
        summary: 'Short luxury-access mountain gorilla trek in Volcanoes National Park starting and ending in Kigali.',
        highlights: ['Volcanoes NP gorilla trekking', 'Kigali Genocide Memorial visit', 'Scenic Virunga volcano views'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293916/eyre_gorilla/images/gorilla/gorilla2.jpg',
        route: '/services/gorilla-trekking',
    },
    {
        id: 'ug-rw-14d-grand-gorilla',
        title: '14 Days Ultimate Uganda Gorillas, Primates & Savannah',
        destinations: ['uganda', 'rwanda'],
        category: 'gorilla-trekking',
        categoryLabel: 'Gorilla Trekking',
        days: 14,
        durationLabel: '14 Days',
        priceUsd: 5400,
        priceLabel: 'From $5,400 pp',
        summary: 'Complete circuit from Murchison Falls and Kibale to Semuliki, Queen Elizabeth tree-climbing lions, Bwindi gorillas, and Lake Mburo.',
        highlights: ['Murchison Falls Nile boat safari', 'Ishasha tree-climbing lions', 'Bwindi gorillas & Batwa heritage'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022156/eyre_gorilla/gorilla_guide/guide-03.jpg',
        route: '/services/gorilla-trekking',
    },

    // WILDLIFE SAFARIS
    {
        id: 'ug-3d-murchison',
        title: '3 Days Murchison Falls & Ziwa Rhino Safari',
        destinations: ['uganda'],
        category: 'wildlife-safari',
        categoryLabel: 'Wildlife Safaris',
        days: 3,
        durationLabel: '3 Days',
        priceUsd: 1150,
        priceLabel: 'From $1,150 pp',
        summary: 'Track southern white rhinos on foot at Ziwa Sanctuary, enjoy savannah game drives, and cruise the Nile to Murchison Falls.',
        highlights: ['On-foot rhino tracking at Ziwa', 'Top of Murchison Falls & Nile boat cruise', 'Lions, giraffes & elephants'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293911/eyre_gorilla/images/elephant.jpg',
        route: '/services/wildlife-safari',
    },
    {
        id: 'ug-10d-wildlife',
        title: '10 Days 9 Nights Uganda Wildlife & Primate Safari',
        destinations: ['uganda'],
        category: 'wildlife-safari',
        categoryLabel: 'Wildlife Safaris',
        days: 10,
        durationLabel: '10 Days',
        priceUsd: 1428,
        priceLabel: 'From $1,428 pp',
        summary: 'Discover Uganda’s premier savannah parks, Kazinga Channel wildlife cruises, Kibale chimps, and Lake Mburo walking safaris.',
        highlights: ['Queen Elizabeth & Murchison Falls', 'Kazinga Channel & Nile boat cruises', 'Big Five wildlife opportunities'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293941/eyre_gorilla/images/safari2.jpg',
        route: '/services/wildlife-safari',
    },
    {
        id: 'ug-15d-best-of-uganda',
        title: '15 Days Best of Uganda Grand Safari',
        destinations: ['uganda'],
        category: 'wildlife-safari',
        categoryLabel: 'Wildlife Safaris',
        days: 15,
        durationLabel: '15 Days',
        priceUsd: 5500,
        priceLabel: '$11,000 for 2 ($5,500 pp)',
        summary: 'Our flagship 15-day journey covering gorillas, chimpanzees, Big Five wildlife, Murchison Falls, Lake Bunyonyi, and cultural visits.',
        highlights: ['All flagship Uganda national parks', 'Gorilla & chimpanzee permits included', 'Private 4x4 & curated lodges'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293925/eyre_gorilla/images/image2.jpg',
        route: '/services/15-days-best-of-uganda',
    },
    {
        id: 'rw-5d-akagera-nyungwe',
        title: '5 Days Rwanda Akagera Big Five & Nyungwe Safari',
        destinations: ['rwanda'],
        category: 'wildlife-safari',
        categoryLabel: 'Wildlife Safaris',
        days: 5,
        durationLabel: '5 Days',
        priceUsd: 2150,
        priceLabel: 'From $2,150 pp',
        summary: 'Big Five savannah game drives and Lake Ihema boat safari in Akagera paired with Nyungwe canopy walk and primates.',
        highlights: ['Akagera Big Five game drives', 'Lake Ihema wildlife cruise', 'Nyungwe rainforest canopy walk'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293926/eyre_gorilla/images/image4.jpg',
        route: '/services/wildlife-safari',
    },
    {
        id: 'tz-7d-serengeti-ngorongoro',
        title: '7 Days Tanzania Serengeti & Ngorongoro Crater Safari',
        destinations: ['tanzania'],
        category: 'wildlife-safari',
        categoryLabel: 'Wildlife Safaris',
        days: 7,
        durationLabel: '7 Days',
        priceUsd: 3450,
        priceLabel: 'From $3,450 pp',
        summary: 'Classic northern Tanzania safari across Tarangire elephant herds, endless Serengeti plains, and the Ngorongoro Crater floor.',
        highlights: ['Serengeti Big Five & migration plains', 'Ngorongoro Crater game drive', 'Tarangire baobabs & elephants'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978038/eyre_gorilla/honeymoon/honeymoon-02.jpg',
        route: '/services/wildlife-safari',
    },

    // CHIMPANZEE TRACKING
    {
        id: 'ug-3d-kibale-chimps',
        title: '3 Days Kibale Forest Chimpanzee Tracking Safari',
        destinations: ['uganda'],
        category: 'chimpanzee-tracking',
        categoryLabel: 'Chimpanzee Tracking',
        days: 3,
        durationLabel: '3 Days',
        priceUsd: 1050,
        priceLabel: 'From $1,050 pp',
        summary: 'Track wild chimpanzees in the primate capital of the world with a guided Bigodi Wetland Sanctuary walk.',
        highlights: ['Kibale chimpanzee tracking permit', 'Bigodi Wetland primate & bird walk', 'Scenic Fort Portal crater lakes'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293927/eyre_gorilla/images/image5.jpg',
        route: '/services/chimpanzee-tracking',
    },
    {
        id: 'ug-6d-chimps-gorillas',
        title: '6 Days Uganda Chimpanzee & Gorilla Tracking Safari',
        destinations: ['uganda'],
        category: 'chimpanzee-tracking',
        categoryLabel: 'Chimpanzee Tracking',
        days: 6,
        durationLabel: '6 Days',
        priceUsd: 2920,
        priceLabel: 'From $2,920 pp',
        summary: 'The ultimate East African primate pairing: Kibale chimpanzees, Queen Elizabeth wildlife, and Bwindi mountain gorillas.',
        highlights: ['Kibale chimp tracking', 'Bwindi gorilla trekking', 'Queen Elizabeth game drive & boat cruise'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293864/eyre_gorilla/images/chimp6.jpg',
        route: '/services/chimpanzee-tracking',
    },

    // BIRDWATCHING
    {
        id: 'ug-4d-shoebill-birding',
        title: '4 Days Mabamba Shoebill & Lake Mburo Birding Tour',
        destinations: ['uganda'],
        category: 'bird-watching',
        categoryLabel: 'Birdwatching Tours',
        days: 4,
        durationLabel: '4 Days',
        priceUsd: 1200,
        priceLabel: 'From $1,200 pp',
        summary: 'Search for the iconic shoebill stork by canoe in Mabamba Swamp and explore Lake Mburo’s acacia woodland & wetland birds.',
        highlights: ['Mabamba Swamp shoebill canoe search', 'Specialist East African birding guide', 'Lake Mburo boat & walking birding'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293845/eyre_gorilla/images/bird.jpg',
        route: '/services/bird-watching',
    },
    {
        id: 'ug-11d-albertine-birding',
        title: '11 Days Uganda Albertine Rift Endemics Birdwatching',
        destinations: ['uganda'],
        category: 'bird-watching',
        categoryLabel: 'Birdwatching Tours',
        days: 11,
        durationLabel: '11 Days',
        priceUsd: 3600,
        priceLabel: 'From $3,600 pp',
        summary: 'Dedicated birding expedition spanning Mabamba, Semuliki, Kibale, Queen Elizabeth, and Bwindi’s renowned Albertine Rift endemics.',
        highlights: ['Bwindi & Semuliki forest endemics', 'Mabamba shoebill & Nile delta birds', 'Expert ornithological guiding'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/bird01_kgta1o',
        route: '/services/bird-watching',
    },

    // CULTURAL TOURS
    {
        id: 'ug-3d-cultural-batwa',
        title: '3 Days Uganda Heritage & Community Cultural Tour',
        destinations: ['uganda'],
        category: 'cultural-tours',
        categoryLabel: 'Cultural Tours',
        days: 3,
        durationLabel: '3 Days',
        priceUsd: 800,
        priceLabel: 'From $800 pp',
        summary: 'Discover Ugandan traditions, local cuisine, craft centres, and authentic village encounters with welcoming host communities.',
        highlights: ['Traditional music, dance & food', 'Guided village & craft walks', 'Direct support to local communities'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293870/eyre_gorilla/images/culture.jpg',
        route: '/services/cultural-tours',
    },
    {
        id: 'ug-6d-batwa-bunyonyi-culture',
        title: '6 Days Batwa Forest Heritage & Lake Bunyonyi Cultural Safari',
        destinations: ['uganda'],
        category: 'cultural-tours',
        categoryLabel: 'Cultural Tours',
        days: 6,
        durationLabel: '6 Days',
        priceUsd: 1650,
        priceLabel: 'From $1,650 pp',
        summary: 'Immerse yourself in the ancient forest traditions of the Batwa people around Bwindi and island communities on Lake Bunyonyi.',
        highlights: ['Batwa trail & storytelling', 'Lake Bunyonyi island canoe visits', 'Traditional Ugandan cooking experience'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796028860/eyre_gorilla/batwa-mission.jpg',
        route: '/services/cultural-tours',
    },

    // ADVENTURE & HIKING
    {
        id: 'ug-3d-jinja-adventure',
        title: '3 Days Jinja Source of the Nile & Rafting Adventure',
        destinations: ['uganda'],
        category: 'adventure-activities',
        categoryLabel: 'Adventure & Hiking',
        days: 3,
        durationLabel: '3 Days',
        priceUsd: 900,
        priceLabel: 'From $900 pp',
        summary: 'Grade 5 white-water rafting, sunset Nile cruises, kayaking, and Mabira Forest zip-lining around East Africa’s adventure capital.',
        highlights: ['White-water rafting on the Nile', 'Source of the Nile sunset cruise', 'Mabira Forest nature walk'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293844/eyre_gorilla/images/adventure.jpg',
        route: '/services/adventure-activities',
    },
    {
        id: 'ug-tz-8d-mountain-hiking',
        title: '8 Days Rwenzori / Mount Elgon & Volcano Hiking Safari',
        destinations: ['uganda', 'tanzania'],
        category: 'adventure-activities',
        categoryLabel: 'Adventure & Hiking',
        days: 8,
        durationLabel: '8 Days',
        priceUsd: 2800,
        priceLabel: 'From $2,800 pp',
        summary: 'Trek dramatic alpine trails across the Mountains of the Moon, Mount Elgon waterfalls, or Kilimanjaro’s iconic slopes.',
        highlights: ['Experienced mountain guides & porters', 'Spectacular alpine & caldera scenery', 'Customisable route difficulty'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022152/eyre_gorilla/gorilla_guide/guide-01.jpg',
        route: '/services/adventure-activities',
    },

    // PRIVATE & TAILOR-MADE
    {
        id: 'ea-6d-private-couple',
        title: '5–7 Days Private East African Safari for Two',
        destinations: ['uganda', 'rwanda', 'tanzania'],
        category: 'private-tours',
        categoryLabel: 'Private & Tailor-Made',
        days: 6,
        durationLabel: '5–7 Days',
        priceUsd: 1250,
        priceLabel: 'From $2,500 for 2 ($1,250 pp)',
        summary: 'Private 4x4 safari vehicle, dedicated driver-guide, and mid-range full-board lodges tailored completely around your pace.',
        highlights: ['100% private 4x4 & driver-guide', 'Mid-range full-board accommodation', 'Custom dates & flexible itinerary'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796026823/eyre_gorilla/private-tour.jpg',
        route: '/services/private-tours',
    },

    // HONEYMOONS
    {
        id: 'ug-5d-honeymoon',
        title: '5 Days Romantic Uganda Escape & Lake Bunyonyi Honeymoon',
        destinations: ['uganda'],
        category: 'honeymoon',
        categoryLabel: 'Honeymoon Safaris',
        days: 5,
        durationLabel: '5 Days',
        priceUsd: 2400,
        priceLabel: 'From $2,400 pp',
        summary: 'Intimate mountain gorilla trekking in Bwindi paired with candlelit evenings and island serenity at Lake Bunyonyi.',
        highlights: ['Private Bwindi gorilla encounter', 'Romantic lakeside suite at Lake Bunyonyi', 'Personalised honeymoon touches'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978045/eyre_gorilla/honeymoon/honeymoon-05.jpg',
        route: '/honeymoons',
    },
    {
        id: 'ug-rw-10d-honeymoon',
        title: '10 Days Uganda & Rwanda Luxury Primate Honeymoon',
        destinations: ['uganda', 'rwanda'],
        category: 'honeymoon',
        categoryLabel: 'Honeymoon Safaris',
        days: 10,
        durationLabel: '10 Days',
        priceUsd: 4600,
        priceLabel: 'From $4,600 pp',
        summary: 'Two countries, one romantic journey: misty rainforest lodges, mountain gorillas, Lake Bunyonyi, and Lake Kivu sunsets.',
        highlights: ['Luxury forest & lakeside retreats', 'Private sundowners & bush dinners', 'Seamless Uganda–Rwanda transfers'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978047/eyre_gorilla/honeymoon/honeymoon-06.jpg',
        route: '/honeymoons',
    },
    {
        id: 'tz-14d-honeymoon-zanzibar',
        title: '14 Days Tanzania Safari & Zanzibar Beach Honeymoon',
        destinations: ['tanzania'],
        category: 'honeymoon',
        categoryLabel: 'Honeymoon Safaris',
        days: 14,
        durationLabel: '14 Days',
        priceUsd: 5800,
        priceLabel: 'From $5,800 pp',
        summary: 'Iconic Serengeti, Ngorongoro Crater, and Tarangire wildlife safaris followed by barefoot luxury on Zanzibar’s Indian Ocean beaches.',
        highlights: ['Serengeti & Ngorongoro Big Five safari', 'Zanzibar beachfront honeymoon suite', 'Private candlelit dinners & sundowners'],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978036/eyre_gorilla/honeymoon/honeymoon-01.jpg',
        route: '/honeymoons',
    },
];

export const matchesDuration = (days: number, duration: SearchDuration): boolean => {
    if (!duration) return true;
    if (duration === 'short') return days >= 1 && days <= 4;
    if (duration === 'classic') return days >= 5 && days <= 7;
    if (duration === 'extended') return days >= 8 && days <= 11;
    if (duration === 'grand') return days >= 12;
    return true;
};

export const matchesPriceRange = (priceUsd: number, range: SearchPriceRange): boolean => {
    if (!range) return true;
    if (range === 'under-1500') return priceUsd < 1500;
    if (range === '1500-3000') return priceUsd >= 1500 && priceUsd <= 3000;
    if (range === '3000-5000') return priceUsd > 3000 && priceUsd <= 5000;
    if (range === '5000-plus') return priceUsd > 5000;
    return true;
};

export const filterSafaris = (
    items: SafariCatalogItem[],
    filters: SafariSearchFilters
): SafariCatalogItem[] => {
    return items.filter((item) => {
        if (filters.destination && !item.destinations.includes(filters.destination)) {
            return false;
        }
        if (filters.category && item.category !== filters.category) {
            return false;
        }
        if (!matchesDuration(item.days, filters.duration)) {
            return false;
        }
        if (!matchesPriceRange(item.priceUsd, filters.price)) {
            return false;
        }
        return true;
    });
};
