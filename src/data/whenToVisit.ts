export type Rating = 'Excellent' | 'Very Good' | 'Good' | 'Fair';

export interface MonthGuide {
    id: string;
    name: string;
    shortName: string;
    season: string;
    rating: Rating;
    rainfall: string;
    note: string;
    headline: string;
    paragraphs: string[];
    whyVisit: string[];
    destinations: string[];
    bestSuitedFor: string;
}

export const ratingConfig: Record<Rating, { badge: string; dot: string }> = {
    Excellent: {
        badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
        dot: 'bg-emerald-400',
    },
    'Very Good': {
        badge: 'bg-sky-50 text-sky-700 border border-sky-200',
        dot: 'bg-sky-400',
    },
    Good: {
        badge: 'bg-amber-50 text-amber-700 border border-amber-200',
        dot: 'bg-amber-400',
    },
    Fair: {
        badge: 'bg-rose-50 text-rose-600 border border-rose-200',
        dot: 'bg-rose-400',
    },
};

export const seasonOverview = [
    {
        period: 'January–February',
        highlight: 'Generally drier conditions, wildlife safaris and primate tracking',
    },
    {
        period: 'March–May',
        highlight: 'Green landscapes, birdwatching and quieter travel',
    },
    {
        period: 'June–September',
        highlight: 'Main dry season and popular safari experiences',
    },
    {
        period: 'October–November',
        highlight: 'Green scenery, birdwatching and nature exploration',
    },
    {
        period: 'December',
        highlight: 'Festive holidays, wildlife adventures and primate experiences',
    },
];

export const ugandaMonths: MonthGuide[] = [
    {
        id: 'january',
        name: 'January',
        shortName: 'Jan',
        season: 'Short Dry Season',
        rating: 'Excellent',
        rainfall: 'Low',
        note: 'Warm & dry — great for gorillas and safaris',
        headline: 'JANUARY – Discover Uganda During the Short Dry Season',
        paragraphs: [
            'January is one of the most attractive months for exploring Uganda. It generally brings warm temperatures, relatively low rainfall and favourable conditions for many outdoor activities.',
            'It is an excellent time to combine mountain gorilla trekking, chimpanzee tracking and traditional wildlife safaris. The generally drier conditions can make forest trails and safari roads more manageable.',
        ],
        whyVisit: [
            'Enjoy mountain gorilla trekking in Bwindi and Mgahinga.',
            'Explore savannah landscapes through guided game drives.',
            'Experience chimpanzee tracking in Kibale Forest.',
            'Enjoy boat cruises along the Nile and Kazinga Channel.',
            'Discover Uganda’s beautiful lakes, landscapes and cultural experiences.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Mountain gorilla trekking.',
            'Queen Elizabeth National Park – Wildlife safaris, tree-climbing lions and boat cruises.',
            'Kibale National Park – Chimpanzee tracking.',
            'Murchison Falls National Park – Game drives, Nile boat cruises and the spectacular waterfalls.',
            'Lake Mburo National Park – Zebras, giraffes and nature walks.',
            'Jinja – Source of the Nile and adventure activities.',
        ],
        bestSuitedFor:
            'Wildlife enthusiasts, first-time visitors, couples, families and travellers interested in combining primate encounters with traditional safaris.',
    },
    {
        id: 'february',
        name: 'February',
        shortName: 'Feb',
        season: 'Short Dry Season',
        rating: 'Excellent',
        rainfall: 'Low',
        note: 'Warm, dry & ideal for remote wilderness',
        headline: 'FEBRUARY – Explore Uganda’s Wildlife and Wilderness',
        paragraphs: [
            'February is generally one of Uganda’s warmer and drier months, particularly across many popular safari destinations. It provides favourable opportunities to explore national parks, enjoy outdoor adventures and travel between different regions.',
            'The relatively dry conditions can make wildlife viewing and forest activities more comfortable. It is also a wonderful month to discover some of Uganda’s less-visited wilderness areas.',
        ],
        whyVisit: [
            'Enjoy rewarding wildlife-viewing opportunities.',
            'Experience mountain gorilla and chimpanzee trekking.',
            'Explore remote wilderness destinations.',
            'Enjoy photography in open savannah landscapes.',
            'Combine wildlife adventures with cultural and nature experiences.',
        ],
        destinations: [
            'Kidepo Valley National Park – Remote wilderness, lions, elephants and beautiful open landscapes.',
            'Bwindi Impenetrable National Park – Mountain gorilla trekking.',
            'Queen Elizabeth National Park – Game drives, Kazinga Channel and Ishasha tree-climbing lions.',
            'Murchison Falls National Park – Wildlife encounters and boat cruises.',
            'Lake Mburo National Park – Zebras, giraffes and guided nature walks.',
        ],
        bestSuitedFor:
            'Wildlife photographers, adventure travellers, safari enthusiasts and visitors looking for a combination of remote wilderness and primate experiences.',
    },
    {
        id: 'march',
        name: 'March',
        shortName: 'Mar',
        season: 'Green Season Begins',
        rating: 'Good',
        rainfall: 'Moderate',
        note: 'Lush greenery, quieter parks & birding',
        headline: 'MARCH – Experience Uganda’s Beautiful Green Season',
        paragraphs: [
            'March marks the beginning of the longer rainy season across much of southern and western Uganda. The countryside gradually becomes greener, forests appear fresh and the natural environment becomes particularly beautiful.',
            'Although rainfall can make some forest trails and rural roads more challenging, it also creates rewarding opportunities for photography, birdwatching and nature exploration.',
        ],
        whyVisit: [
            'Enjoy beautiful green landscapes and fresh forest scenery.',
            'Experience rewarding birdwatching opportunities.',
            'Explore destinations with generally fewer visitors.',
            'Discover Uganda’s natural beauty at a quieter pace.',
            'Enjoy potentially attractive accommodation offers.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Gorilla trekking and forest experiences.',
            'Kibale National Park – Chimpanzee tracking.',
            'Mabamba Swamp – Shoebill tracking and wetland birdwatching.',
            'Queen Elizabeth National Park – Wildlife safaris and birdwatching.',
            'Lake Bunyonyi – Canoeing, island exploration and scenic relaxation.',
            'Semuliki National Park – Tropical forest exploration and birdwatching.',
        ],
        bestSuitedFor:
            'Nature lovers, birdwatchers, photographers and travellers who appreciate quieter destinations and lush tropical scenery.',
    },
    {
        id: 'april',
        name: 'April',
        shortName: 'Apr',
        season: 'Lush Green Season',
        rating: 'Fair',
        rainfall: 'High',
        note: 'Vibrant landscapes & low-season value',
        headline: 'APRIL – Discover Uganda’s Lush Tropical Landscapes',
        paragraphs: [
            'April is generally one of the wettest months in much of southern and western Uganda. Rainfall transforms the countryside into a vibrant green environment, creating beautiful scenery across forests, hills, lakes and national parks.',
            'While some roads and trekking trails may become muddy or slippery, travelling during this period offers a different perspective of Uganda. With proper planning and flexible schedules, visitors can still enjoy many unforgettable experiences.',
        ],
        whyVisit: [
            'Experience Uganda’s lush tropical landscapes.',
            'Enjoy beautiful scenery for nature photography.',
            'Explore popular attractions during a quieter travel period.',
            'Discover rewarding birdwatching opportunities.',
            'Potentially benefit from low-season accommodation rates.',
        ],
        destinations: [
            'Lake Bunyonyi – Canoeing, island visits and peaceful lakeside experiences.',
            'Bwindi Impenetrable National Park – Mountain gorilla trekking and rainforest exploration.',
            'Mabamba Swamp – Shoebill tracking and wetland birdwatching.',
            'Murchison Falls National Park – Discover the Nile, wildlife and powerful waterfalls.',
            'Lake Mburo National Park – Zebras, giraffes, guided nature walks and wildlife encounters.',
            'Kibale National Park – Chimpanzee tracking and tropical forest experiences.',
        ],
        bestSuitedFor:
            'Nature enthusiasts, photographers, birdwatchers and flexible travellers who enjoy green landscapes and quieter safari experiences.',
    },
    {
        id: 'may',
        name: 'May',
        shortName: 'May',
        season: 'Green & Birding Season',
        rating: 'Good',
        rainfall: 'Moderate to High',
        note: 'Prime birdwatching & lush forests',
        headline: 'MAY – A Season for Birdwatching and Nature Exploration',
        paragraphs: [
            'May continues Uganda’s longer rainy season, particularly across the southwestern and western regions. Forests remain lush, wetlands attract diverse birdlife and the countryside offers wonderful opportunities for nature photography.',
            'Although rainfall can affect road and trail conditions, it does not prevent visitors from enjoying Uganda’s major attractions. With experienced guides and carefully planned itineraries, travellers can still discover the country’s remarkable biodiversity.',
        ],
        whyVisit: [
            'Enjoy excellent birdwatching opportunities.',
            'Discover Uganda’s rich forest and wetland ecosystems.',
            'Experience beautiful scenery and photography opportunities.',
            'Explore destinations that may be quieter than during peak travel periods.',
            'Enjoy potentially attractive accommodation and safari packages.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Mountain gorilla trekking and Albertine Rift birdwatching.',
            'Mgahinga Gorilla National Park – Golden monkey tracking and mountain gorilla experiences.',
            'Mabamba Swamp – Search for the famous shoebill stork.',
            'Semuliki National Park – Tropical forest birding and Sempaya hot springs.',
            'Queen Elizabeth National Park – Wildlife safaris, boat cruises and birdwatching.',
            'Lake Bunyonyi – Relaxation, canoeing and cultural encounters.',
        ],
        bestSuitedFor:
            'Birdwatchers, wildlife enthusiasts, nature photographers and travellers interested in Uganda’s biodiversity.',
    },
    {
        id: 'june',
        name: 'June',
        shortName: 'Jun',
        season: 'Main Dry Season',
        rating: 'Excellent',
        rainfall: 'Low',
        note: 'Main dry season begins — book permits early',
        headline: 'JUNE – Welcome to Uganda’s Main Dry Season',
        paragraphs: [
            'June generally marks the beginning of the main dry season in many parts of Uganda. Rainfall tends to decrease across popular safari destinations, making it an excellent period for outdoor adventures and longer journeys.',
            'Forest trekking conditions are often more manageable, while savannah landscapes provide rewarding opportunities for wildlife viewing.',
            'This is also the beginning of a popular international safari season, so travellers planning gorilla trekking should arrange their permits and accommodation early.',
        ],
        whyVisit: [
            'Enjoy favourable conditions for mountain gorilla trekking.',
            'Explore national parks through guided game drives.',
            'Experience chimpanzee tracking in Kibale Forest.',
            'Enjoy boat cruises and outdoor adventures.',
            'Combine several destinations in one safari itinerary.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Mountain gorilla trekking.',
            'Queen Elizabeth National Park – Game drives, tree-climbing lions and Kazinga Channel boat cruises.',
            'Murchison Falls National Park – Wildlife viewing and Nile boat safaris.',
            'Kibale National Park – Chimpanzee tracking.',
            'Lake Mburo National Park – Walking safaris and wildlife encounters.',
            'Rwenzori Mountains National Park – Mountain hiking and spectacular landscapes.',
        ],
        bestSuitedFor:
            'First-time visitors, wildlife enthusiasts, couples, families and travellers planning multi-destination safaris.',
    },
    {
        id: 'july',
        name: 'July',
        shortName: 'Jul',
        season: 'Main Dry Season',
        rating: 'Excellent',
        rainfall: 'Very Low',
        note: 'Peak dry season for complete safaris',
        headline: 'JULY – One of the Best Months for a Complete Uganda Safari',
        paragraphs: [
            'July is among the most popular months for visiting Uganda. It falls within the main dry season, with generally favourable conditions across many of the country’s leading safari destinations.',
            'The reduced rainfall makes travelling between national parks more comfortable, while forest trails are often easier to navigate. Wildlife experiences, gorilla trekking and chimpanzee tracking make July particularly attractive.',
            'As this is a busy international travel period, early reservations are strongly recommended.',
        ],
        whyVisit: [
            'Enjoy excellent opportunities for mountain gorilla trekking.',
            'Experience rewarding chimpanzee tracking.',
            'Explore wildlife-rich savannah landscapes.',
            'Enjoy boat cruises and guided game drives.',
            'Discover Uganda’s forests, mountains, lakes and cultural heritage.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Mountain gorilla encounters.',
            'Queen Elizabeth National Park – Elephants, lions, buffaloes and boat cruises.',
            'Murchison Falls National Park – Wildlife safaris and the mighty Nile.',
            'Kibale National Park – Chimpanzee tracking.',
            'Lake Mburo National Park – Zebras, giraffes and walking safaris.',
            'Jinja – Source of the Nile and adventure activities.',
        ],
        bestSuitedFor:
            'Families, honeymooners, first-time safari travellers, wildlife photographers and visitors seeking a complete Ugandan adventure.',
    },
    {
        id: 'august',
        name: 'August',
        shortName: 'Aug',
        season: 'Main Dry Season',
        rating: 'Excellent',
        rainfall: 'Very Low',
        note: 'Prime wildlife & primate trekking',
        headline: 'AUGUST – Explore Uganda’s Extraordinary Wildlife',
        paragraphs: [
            'August continues the main dry season across many of Uganda’s popular safari destinations. It is a wonderful month for travellers looking to explore different national parks, enjoy primate experiences and discover the country’s remarkable landscapes.',
            'The relatively favourable conditions support game drives, nature walks and forest adventures. It is also an excellent time to combine Uganda’s famous gorilla trekking experiences with traditional wildlife safaris.',
        ],
        whyVisit: [
            'Enjoy rewarding wildlife-viewing opportunities.',
            'Experience mountain gorilla and golden monkey trekking.',
            'Explore different national parks in one itinerary.',
            'Enjoy beautiful scenery and photography opportunities.',
            'Discover Uganda’s cultural and natural attractions.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Mountain gorilla trekking.',
            'Mgahinga Gorilla National Park – Golden monkey tracking and gorilla experiences.',
            'Queen Elizabeth National Park – Tree-climbing lions and Kazinga Channel cruises.',
            'Kibale National Park – Chimpanzee tracking.',
            'Lake Mburo National Park – Wildlife encounters and guided nature walks.',
            'Kidepo Valley National Park – Remote wilderness and remarkable wildlife.',
        ],
        bestSuitedFor:
            'Adventure seekers, wildlife photographers, families and travellers looking for diverse safari experiences.',
    },
    {
        id: 'september',
        name: 'September',
        shortName: 'Sep',
        season: 'Season Transition',
        rating: 'Excellent',
        rainfall: 'Low',
        note: 'Favourable conditions & quieter late month',
        headline: 'SEPTEMBER – Enjoy the Transition Between Uganda’s Seasons',
        paragraphs: [
            'September generally begins with relatively favourable safari conditions across many southern and western destinations, although rainfall may gradually return towards the end of the month.',
            'It is an attractive period for visitors interested in combining wildlife encounters, forest adventures and relaxation. Travellers can enjoy Uganda’s national parks while experiencing the changing character of the landscapes.',
        ],
        whyVisit: [
            'Enjoy mountain gorilla and chimpanzee trekking.',
            'Explore wildlife-rich national parks.',
            'Experience beautiful landscapes and scenic photography opportunities.',
            'Discover Uganda’s lakes, forests and cultural experiences.',
            'Enjoy a potentially quieter travel period after the main holiday season.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Gorilla trekking.',
            'Queen Elizabeth National Park – Game drives, boat cruises and Ishasha.',
            'Murchison Falls National Park – Wildlife and the Nile.',
            'Kibale National Park – Chimpanzee tracking.',
            'Lake Bunyonyi – Canoeing and scenic relaxation.',
            'Jinja – Adventure activities and Source of the Nile experiences.',
        ],
        bestSuitedFor:
            'Couples, wildlife enthusiasts, photographers and travellers seeking a balanced combination of adventure and relaxation.',
    },
    {
        id: 'october',
        name: 'October',
        shortName: 'Oct',
        season: 'Short Green Season',
        rating: 'Very Good',
        rainfall: 'Moderate',
        note: 'Fresh greenery, birding & quieter parks',
        headline: 'OCTOBER – Discover the Beauty of Uganda’s Green Season',
        paragraphs: [
            'October generally marks the beginning of the shorter rainy season across much of southern and western Uganda. Occasional rainfall brings fresh greenery to forests, hills and savannah landscapes, creating beautiful scenery for visitors.',
            'Although some roads and forest trails may become muddy, most major safari activities continue throughout the month. Travellers who enjoy quieter destinations and nature photography may find October particularly rewarding.',
        ],
        whyVisit: [
            'Experience Uganda’s refreshing green landscapes.',
            'Enjoy rewarding birdwatching opportunities.',
            'Discover beautiful forest and lakeside scenery.',
            'Explore national parks during a potentially quieter period.',
            'Enjoy potentially attractive accommodation options.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Gorilla trekking and rainforest exploration.',
            'Mabamba Swamp – Shoebill tracking.',
            'Lake Bunyonyi – Canoeing, islands and scenic relaxation.',
            'Queen Elizabeth National Park – Wildlife and birdwatching.',
            'Murchison Falls National Park – Waterfalls, wildlife and boat cruises.',
            'Kibale National Park – Chimpanzee tracking.',
        ],
        bestSuitedFor:
            'Nature lovers, photographers, birdwatchers and travellers seeking a quieter safari experience.',
    },
    {
        id: 'november',
        name: 'November',
        shortName: 'Nov',
        season: 'Short Green Season',
        rating: 'Very Good',
        rainfall: 'Moderate',
        note: 'Migratory birds & peaceful nature escapes',
        headline: 'NOVEMBER – A Rewarding Month for Birdwatching and Nature Lovers',
        paragraphs: [
            'November continues the shorter rainy season across much of southern and western Uganda. The landscapes remain green, wetlands become particularly interesting for bird enthusiasts, and the country offers rewarding opportunities for nature exploration.',
            'It is also a wonderful period for travellers who prefer less-crowded experiences and want to discover Uganda beyond its traditional safari routes.',
        ],
        whyVisit: [
            'Enjoy excellent opportunities for birdwatching.',
            'Search for resident and migratory bird species.',
            'Experience beautiful green landscapes and forest scenery.',
            'Explore quieter destinations and enjoy personalised experiences.',
            'Discover Uganda’s remarkable biodiversity.',
        ],
        destinations: [
            'Mabamba Swamp – Shoebill tracking and wetland birdwatching.',
            'Bwindi Impenetrable National Park – Gorilla trekking and forest birding.',
            'Semuliki National Park – Tropical forest exploration and birdwatching.',
            'Queen Elizabeth National Park – Wildlife safaris and birding.',
            'Lake Mburo National Park – Zebras, giraffes and nature walks.',
            'Kibale National Park – Chimpanzee tracking.',
        ],
        bestSuitedFor:
            'Birdwatchers, photographers, nature enthusiasts and travellers seeking peaceful wildlife experiences.',
    },
    {
        id: 'december',
        name: 'December',
        shortName: 'Dec',
        season: 'Short Dry Season',
        rating: 'Excellent',
        rainfall: 'Low',
        note: 'Festive dry season — book early',
        headline: 'DECEMBER – End the Year with an Unforgettable African Safari',
        paragraphs: [
            'December is a wonderful month to experience Uganda, particularly as the shorter dry season returns across many parts of the country. The festive period attracts international visitors, families and couples looking to enjoy memorable holidays surrounded by nature.',
            'It offers excellent opportunities to combine wildlife safaris, primate experiences, cultural encounters and relaxation.',
            'With Christmas and New Year being popular travel periods, booking accommodation, permits and transport in advance is recommended.',
        ],
        whyVisit: [
            'Enjoy rewarding mountain gorilla and chimpanzee trekking experiences.',
            'Explore Uganda’s national parks through guided wildlife safaris.',
            'Enjoy beautiful landscapes and outdoor adventures.',
            'Plan memorable family holidays and romantic escapes.',
            'Celebrate the festive season with extraordinary African experiences.',
        ],
        destinations: [
            'Bwindi Impenetrable National Park – Mountain gorilla trekking.',
            'Queen Elizabeth National Park – Wildlife safaris and Kazinga Channel boat cruises.',
            'Murchison Falls National Park – Game drives, Nile cruises and the spectacular waterfalls.',
            'Kibale National Park – Chimpanzee tracking.',
            'Lake Bunyonyi – Relaxation and scenic lakeside experiences.',
            'Jinja – Source of the Nile, adventure activities and sunset cruises.',
            'Lake Mburo National Park – Wildlife encounters and nature walks.',
        ],
        bestSuitedFor:
            'Families, honeymooners, couples, first-time visitors and travellers wishing to celebrate the festive season with an unforgettable safari.',
    },
];
