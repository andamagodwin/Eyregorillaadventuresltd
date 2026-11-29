export const honeymoonImages = [
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978036/eyre_gorilla/honeymoon/honeymoon-01.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978038/eyre_gorilla/honeymoon/honeymoon-02.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978040/eyre_gorilla/honeymoon/honeymoon-03.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978042/eyre_gorilla/honeymoon/honeymoon-04.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978045/eyre_gorilla/honeymoon/honeymoon-05.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978047/eyre_gorilla/honeymoon/honeymoon-06.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978049/eyre_gorilla/honeymoon/honeymoon-07.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978051/eyre_gorilla/honeymoon/honeymoon-08.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978053/eyre_gorilla/honeymoon/honeymoon-09.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978056/eyre_gorilla/honeymoon/honeymoon-10.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978058/eyre_gorilla/honeymoon/honeymoon-11.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978060/eyre_gorilla/honeymoon/honeymoon-12.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978063/eyre_gorilla/honeymoon/honeymoon-13.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978065/eyre_gorilla/honeymoon/honeymoon-14.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978067/eyre_gorilla/honeymoon/honeymoon-15.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978069/eyre_gorilla/honeymoon/honeymoon-16.jpg',
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978071/eyre_gorilla/honeymoon/honeymoon-17.jpg',
];

export const romanticExperiences = [
    {
        title: 'Private Romantic Dinners',
        description:
            'Enjoy memorable dining experiences in beautiful surroundings, from intimate lodge settings to specially arranged dinners beneath the African sky.',
    },
    {
        title: 'Unforgettable Wildlife Adventures',
        description:
            'Discover Africa together through exciting game drives, boat cruises, chimpanzee tracking and gorilla trekking. Share the excitement of encountering wildlife in its natural home.',
    },
    {
        title: 'Scenic Sundowners',
        description:
            'End the day together while watching the African sun disappear over the savannah, mountains or beautiful lakeshores.',
    },
    {
        title: 'Romantic Accommodation',
        description:
            'Stay in carefully selected lodges and retreats offering beautiful views, welcoming hospitality, comfort and an atmosphere suited to a special celebration.',
    },
    {
        title: 'Private and Relaxing Moments',
        description:
            'Enjoy peaceful time together with opportunities for relaxation, beautiful scenery, private lodge experiences and a slower pace of travel.',
    },
    {
        title: 'Cultural Experiences',
        description:
            'Discover the traditions, stories and lifestyles of local communities. Experience the richness of East African culture and create meaningful memories beyond the ordinary safari.',
    },
    {
        title: 'Personalised Honeymoon Surprises',
        description:
            'We can help arrange thoughtful honeymoon touches, including room decorations, special celebrations, private dining and other personalised requests through our accommodation partners.',
    },
];

export interface HoneymoonDestination {
    id: string;
    tabLabel: string;
    title: string;
    tagline: string;
    intro: string[];
    experiences: string[];
    whyChooseTitle: string;
    whyChoose: string;
    image: string;
}

export const honeymoonDestinations: HoneymoonDestination[] = [
    {
        id: 'uganda',
        tabLabel: 'Uganda',
        title: 'UGANDA – The Pearl of Africa',
        tagline: 'Wildlife, adventure, culture and peaceful nature retreats',
        intro: [
            'Uganda offers a beautiful combination of wildlife, adventure, culture and natural beauty. It is an ideal honeymoon destination for couples who want to experience the diversity of Africa while enjoying peaceful retreats surrounded by nature.',
        ],
        experiences: [
            'Gorilla trekking in Bwindi Impenetrable National Park.',
            'Chimpanzee tracking in Kibale Forest National Park.',
            'Romantic lakeside escapes along Lake Bunyonyi.',
            'Wildlife safaris and boat cruises in Queen Elizabeth National Park.',
            'Exploring the spectacular Murchison Falls.',
            'Cultural encounters and scenic countryside experiences.',
        ],
        whyChooseTitle: 'Why choose Uganda?',
        whyChoose:
            'Uganda is perfect for couples seeking an adventurous honeymoon with extraordinary wildlife encounters, beautiful landscapes and opportunities to enjoy intimate moments in nature.',
        image: honeymoonImages[8],
    },
    {
        id: 'rwanda',
        tabLabel: 'Rwanda',
        title: 'RWANDA – The Land of a Thousand Hills',
        tagline: 'Rolling green hills, volcanic landscapes and exceptional hospitality',
        intro: [
            'Rwanda offers couples a peaceful and scenic honeymoon experience, characterised by rolling green hills, beautiful lakes, volcanic landscapes and exceptional hospitality.',
            'Its beautiful scenery, remarkable wildlife and carefully selected accommodation make it an attractive destination for couples seeking both adventure and relaxation.',
        ],
        experiences: [
            'Mountain gorilla trekking in Volcanoes National Park.',
            'Relaxing lakeside experiences along Lake Kivu.',
            'Chimpanzee tracking and canopy walks in Nyungwe National Park.',
            'Wildlife safaris in Akagera National Park.',
            'Discovering Rwanda’s cultural heritage and beautiful countryside.',
        ],
        whyChooseTitle: 'Why choose Rwanda?',
        whyChoose:
            'Rwanda is an excellent choice for couples looking for mountain gorilla encounters, scenic landscapes, comfortable accommodation and a relatively compact travel experience.',
        image: honeymoonImages[9],
    },
    {
        id: 'tanzania',
        tabLabel: 'Tanzania',
        title: 'TANZANIA – Where Romance Meets the Wild',
        tagline: 'Vast savannah landscapes and the turquoise waters of Zanzibar',
        intro: [
            'Tanzania offers an extraordinary honeymoon experience, combining spectacular wildlife, vast savannah landscapes and beautiful tropical beaches.',
            'From the famous northern safari circuit to the turquoise waters of Zanzibar, couples can enjoy a wonderful balance of adventure and relaxation.',
        ],
        experiences: [
            'Wildlife game drives in Serengeti National Park.',
            'Exploring the spectacular Ngorongoro Crater.',
            'Elephant encounters in Tarangire National Park.',
            'Romantic beach escapes in Zanzibar.',
            'Coastal excursions, ocean activities and sunset experiences.',
        ],
        whyChooseTitle: 'Why choose Tanzania?',
        whyChoose:
            'Tanzania is ideal for couples dreaming of a classic African safari followed by a relaxing tropical beach holiday.',
        image: honeymoonImages[10],
    },
    {
        id: 'multi-country',
        tabLabel: 'Multi-Country',
        title: 'MULTI-COUNTRY HONEYMOON JOURNEYS',
        tagline: 'Combine Uganda, Rwanda and Tanzania into one seamless adventure',
        intro: [
            'Why limit your honeymoon to one destination when you can discover more of East Africa together?',
            'For couples seeking a more extensive adventure, we can design multi-country journeys combining Uganda, Rwanda and Tanzania, depending on travel preferences, available time and budget.',
            'Imagine beginning your honeymoon with gorilla trekking in the rainforest, continuing with wildlife adventures across the African savannah and ending with peaceful days along the Indian Ocean.',
        ],
        experiences: [
            'Seamless cross-border itinerary design across Uganda, Rwanda and Tanzania.',
            'Gorilla & chimpanzee trekking paired with Serengeti savannah safaris.',
            'Tropical beach finale along Zanzibar’s Indian Ocean coastline.',
            'Coordinated regional flights, private transfers, permits and lodges.',
        ],
        whyChooseTitle: 'Seamless Coordination',
        whyChoose:
            'Our team will coordinate the different destinations, accommodation, transportation and experiences to create a seamless journey.',
        image: honeymoonImages[11],
    },
];

export const stayCategories = [
    {
        number: '01',
        title: 'Luxury Honeymoon Retreats',
        paragraphs: [
            'For couples seeking an elevated experience, we can arrange stays at selected luxury lodges and safari retreats offering elegant accommodation, beautiful surroundings, attentive hospitality and carefully curated experiences.',
            'Depending on the property, couples may enjoy private terraces, spacious suites, scenic views, swimming pools, spa facilities and personalised dining arrangements.',
        ],
    },
    {
        number: '02',
        title: 'Romantic Boutique Lodges',
        paragraphs: [
            'Discover charming boutique properties that combine character, comfort and beautiful natural surroundings.',
            'These stays are ideal for couples who appreciate intimate settings, personalised hospitality and accommodation with a distinctive local atmosphere.',
        ],
    },
    {
        number: '03',
        title: 'Mid-Range Romantic Accommodation',
        paragraphs: [
            'A memorable honeymoon does not always require the most expensive accommodation.',
            'We also offer carefully selected mid-range lodges and hotels that provide comfort, quality service, attractive surroundings and excellent access to the destinations you wish to explore.',
        ],
    },
    {
        number: '04',
        title: 'Lakeside and Nature Retreats',
        paragraphs: [
            'Enjoy peaceful escapes beside beautiful lakes, forests and scenic landscapes.',
            'These properties provide opportunities to relax, enjoy nature, take in beautiful views and spend quality time together away from busy surroundings.',
        ],
    },
    {
        number: '05',
        title: 'Safari Lodges and Wilderness Stays',
        paragraphs: [
            'Experience the beauty of Africa while staying close to its remarkable wildlife and natural landscapes.',
            'Selected safari lodges offer opportunities to enjoy the wilderness, scenic views and memorable evenings after a day of exploration.',
        ],
    },
];

export const accommodationPreferences = [
    'Preferred accommodation category and budget.',
    'Location and proximity to planned activities.',
    'Room type, privacy and comfort.',
    'Available honeymoon arrangements and special requests.',
    'Dining options and meal plans.',
    'Facilities and additional experiences offered by the property.',
];

export const sampleJourneys = [
    {
        badge: '5 Days · Uganda',
        title: 'Five-Day Romantic Escape – Uganda',
        subtitle: 'A Short Journey Filled With Beautiful Memories',
        description:
            'Perfect for couples with limited time who want to experience Uganda’s natural beauty and enjoy a romantic escape.',
        highlights: [
            'Explore the beautiful landscapes of southwestern Uganda.',
            'Experience mountain gorilla trekking in Bwindi Impenetrable National Park.',
            'Enjoy a relaxing stay around Lake Bunyonyi.',
            'Discover local culture and scenic countryside.',
            'Enjoy peaceful evenings at carefully selected accommodation.',
        ],
        image: honeymoonImages[15],
    },
    {
        badge: '7 Days · Uganda',
        title: 'Seven-Day African Honeymoon – Uganda',
        subtitle: 'Wildlife, Adventure and Romantic Retreats',
        description:
            'A wonderful introduction to Uganda for couples who want to combine wildlife encounters with beautiful natural surroundings.',
        highlights: [
            'Gorilla trekking in Bwindi Impenetrable National Park.',
            'Relaxation and scenic experiences at Lake Bunyonyi.',
            'Wildlife game drives in Queen Elizabeth National Park.',
            'A boat cruise along the Kazinga Channel.',
            'Chimpanzee tracking in Kibale Forest, subject to itinerary timing and logistics.',
            'Romantic accommodation and personalised experiences.',
        ],
        image: honeymoonImages[16],
    },
    {
        badge: '10 Days · Uganda & Rwanda',
        title: 'Ten-Day East African Adventure – Uganda and Rwanda',
        subtitle: 'Two Countries, One Unforgettable Journey',
        description:
            'Discover the beauty of two neighbouring countries through a combination of rainforest adventures, scenic landscapes and cultural experiences.',
        highlights: [
            'Gorilla trekking in Uganda or Rwanda.',
            'Exploring the beautiful landscapes around Lake Bunyonyi.',
            'Discovering Rwanda’s rolling hills and cultural heritage.',
            'Relaxing along the shores of Lake Kivu.',
            'Exploring selected national parks and nature experiences.',
            'Comfortable accommodation and carefully coordinated transfers.',
        ],
        image: honeymoonImages[5],
    },
    {
        badge: '14 Days · Tanzania',
        title: 'Fourteen-Day Ultimate African Honeymoon – Tanzania',
        subtitle: 'From the African Wilderness to Tropical Beaches',
        description:
            'For couples dreaming of an extended honeymoon, Tanzania offers an exciting combination of wildlife adventures and coastal relaxation.',
        highlights: [
            'Wildlife safaris in Serengeti National Park.',
            'Exploring the Ngorongoro Crater.',
            'Discovering the wildlife and landscapes of Tarangire National Park.',
            'Relaxing on the beautiful beaches of Zanzibar.',
            'Romantic accommodation and selected private experiences.',
            'Enjoying coastal excursions and beautiful Indian Ocean sunsets.',
        ],
        image: honeymoonImages[6],
    },
];

export const specialTouches = [
    {
        number: '01',
        title: 'Romantic Room Arrangements',
        description:
            'Arrive at your accommodation to find a welcoming romantic atmosphere. Subject to the property’s arrangements, we can request special room decorations, flowers and other honeymoon touches.',
    },
    {
        number: '02',
        title: 'Private Dining Experiences',
        description:
            'Celebrate special moments over a carefully arranged dinner in beautiful surroundings. Whether at a safari lodge, beside a lake or in another scenic setting, we can help coordinate a memorable dining experience.',
    },
    {
        number: '03',
        title: 'Special Celebrations',
        description:
            'Whether you are celebrating your honeymoon, wedding anniversary or another meaningful occasion, we can help coordinate personalised arrangements to make the moment extra special.',
    },
    {
        number: '04',
        title: 'Scenic Breakfast Experiences',
        description:
            'Enjoy a beautiful start to your day with breakfast in a scenic setting, where available, surrounded by nature and peaceful landscapes.',
    },
    {
        number: '05',
        title: 'Sunset and Sundowner Experiences',
        description:
            'Take time to appreciate Africa’s beautiful sunsets together. We can help arrange selected sundowner experiences at suitable lodges and safari locations.',
    },
    {
        number: '06',
        title: 'Personalised Travel Surprises',
        description:
            'Have something special in mind? From personalised welcome arrangements to thoughtful requests for your partner, our team can coordinate with accommodation and activity partners to bring your ideas to life.',
    },
    {
        number: '07',
        title: 'Photography and Memory-Making Experiences',
        description:
            'Your honeymoon deserves memories worth keeping. We can help arrange photography experiences, subject to availability, so you can capture beautiful moments from your African adventure.',
    },
    {
        number: '08',
        title: 'Thoughtful Attention Throughout Your Journey',
        description:
            'We believe exceptional service is reflected in the details. Our team works to coordinate your travel arrangements, communicate with accommodation partners and ensure your journey is organised around your preferences.',
    },
];

export const pricingTiers = [
    {
        badge: 'Elevated Escape',
        title: 'Luxury Honeymoon Experiences',
        featured: true,
        description:
            'For couples seeking an elevated African honeymoon, our luxury arrangements focus on exceptional accommodation, personalised service, beautiful surroundings and exclusive experiences.',
        points: [
            'Luxury safari lodges and boutique retreats.',
            'Spacious suites and selected private accommodation.',
            'Beautiful views overlooking forests, lakes or savannah landscapes.',
            'Fine dining and selected private dining arrangements.',
            'Premium safari experiences and private transfers where available.',
            'Selected spa and relaxation experiences.',
            'Special honeymoon arrangements upon request.',
        ],
        idealFor:
            'Couples looking for premium accommodation, personalised attention, privacy and exceptional safari experiences.',
    },
    {
        badge: 'Balanced Comfort',
        title: 'Mid-Range Honeymoon Experiences',
        featured: false,
        description:
            'Enjoy the beauty of East Africa through carefully selected accommodation offering comfort, welcoming hospitality and beautiful natural surroundings while keeping your budget manageable.',
        points: [
            'Comfortable boutique lodges and hotels.',
            'Well-appointed rooms and en-suite facilities.',
            'Beautiful natural surroundings and scenic locations.',
            'Selected wildlife and cultural activities.',
            'Comfortable safari transportation.',
            'Opportunities for romantic dining and relaxation.',
        ],
        idealFor:
            'Couples seeking a comfortable and memorable honeymoon with a balanced approach to accommodation and overall travel costs.',
    },
    {
        badge: 'Fully Flexible',
        title: 'Tailor-Made Honeymoon Packages',
        featured: false,
        description:
            'Not every couple fits into a standard accommodation category. We create tailor-made honeymoon journeys combining different accommodation levels and experiences.',
        points: [
            'Mix luxury forest lodges for gorilla trekking with comfortable mid-range stays.',
            'Prioritise the experiences and properties that matter most to you.',
            'Flexible durations from 5 days to 14+ days across East Africa.',
            'Personalised quotations with complete clarity on inclusions.',
        ],
        idealFor:
            'Couples who want full flexibility to blend luxury splurges with smart mid-range comfort.',
    },
];

export const costFactors = [
    'Your chosen destination and number of countries visited.',
    'Number of travel days and nights.',
    'Accommodation category and room preferences.',
    'Number of travellers.',
    'Gorilla and chimpanzee trekking permits, where applicable.',
    'Safari activities and excursions.',
    'Transportation and domestic flights.',
    'Meal arrangements and additional experiences.',
    'Travel season and availability.',
];

export const planningSteps = [
    {
        number: '01',
        title: 'Tell Us Your Dreams',
        description:
            'Share your preferred destinations, travel dates, estimated budget and the experiences you would love to enjoy together.',
    },
    {
        number: '02',
        title: 'We Design Your Journey',
        description:
            'Our team develops a personalised honeymoon itinerary based on your interests, travel preferences and budget.',
    },
    {
        number: '03',
        title: 'Review and Personalise',
        description:
            'Take time to review your proposed itinerary. You can suggest changes, add experiences or adjust accommodation until the journey reflects your expectations.',
    },
    {
        number: '04',
        title: 'Confirm Your Honeymoon',
        description:
            'Once you are happy with the itinerary and quotation, we coordinate the necessary arrangements, including accommodation, permits, transportation and activities.',
    },
    {
        number: '05',
        title: 'Begin Your African Adventure',
        description:
            'With the arrangements confirmed, all that remains is to enjoy your journey together and create memories that will last a lifetime.',
    },
];
