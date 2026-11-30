export interface ServicePlace {
    name: string;
    description: string;
}

export interface ServiceDetailCopy {
    number: string;
    displayTitle: string;
    heroSubtitle: string;
    heroSummary: string;
    introParagraphs: string[];
    includesHeading: string;
    includes: string[];
    placesHeading?: string;
    places?: ServicePlace[];
    extraSections?: {
        heading: string;
        paragraphs: string[];
    }[];
    closing: string;
}

export const completeTravelArrangements = [
    'Safari itinerary development & quotations',
    'Gorilla and chimpanzee trekking permit arrangements',
    'Accommodation recommendations and reservations',
    'Private 4x4 safari vehicles and professional driver-guides',
    'Airport and airstrip transfers',
    'Domestic flight arrangements',
    'National park activities and entry arrangements',
    'Boat cruises, guided excursions & cultural visits',
    'Multi-country travel planning across Uganda, Rwanda & Tanzania',
];

export const serviceDetailsCopy: Record<string, ServiceDetailCopy> = {
    'gorilla-trekking': {
        number: '01',
        displayTitle: 'Gorilla Trekking Experiences',
        heroSubtitle: 'Come Face-to-Face with the Mountain Gorillas',
        heroSummary:
            'Deep within the ancient rainforests of Uganda and Rwanda, encounter endangered mountain gorillas in their natural habitat with carefully organised permits, accommodation, transport and professional guiding.',
        introParagraphs: [
            'Mountain gorilla trekking is one of Africa’s most extraordinary wildlife experiences. Deep within the ancient rainforests of East Africa, visitors have the rare opportunity to encounter endangered mountain gorillas in their natural habitat.',
            'At Eyre Gorilla Adventures Ltd, we organise unforgettable gorilla trekking experiences in Uganda and Rwanda, helping you arrange permits, accommodation, transport and professional guiding. Our team assists with choosing suitable trekking destinations, preparing for the forest experience and arranging the necessary logistics.',
        ],
        includesHeading: 'What your experience can include',
        includes: [
            'Mountain gorilla trekking in Bwindi Impenetrable National Park.',
            'Gorilla trekking in Mgahinga Gorilla National Park.',
            'Gorilla trekking experiences in Volcanoes National Park, Rwanda.',
            'Gorilla habituation experiences where available.',
            'Gorilla permit reservations and arrangements.',
            'Accommodation recommendations, reservations and private safari transport.',
            'Porter arrangements for additional trekking assistance.',
        ],
        placesHeading: 'Where Can You Go Gorilla Trekking?',
        places: [
            {
                name: 'Bwindi Impenetrable National Park – Uganda',
                description:
                    'Home to a significant population of endangered mountain gorillas, Bwindi offers an unforgettable trekking experience through its ancient rainforest across four sectors: Buhoma, Ruhija, Rushaga and Nkuringo.',
            },
            {
                name: 'Mgahinga Gorilla National Park – Uganda',
                description:
                    'Located in southwestern Uganda, Mgahinga offers a beautiful setting for encountering mountain gorillas within the Virunga Mountains.',
            },
            {
                name: 'Volcanoes National Park – Rwanda',
                description:
                    'Known for its dramatic volcanic landscapes and bamboo forests, Volcanoes National Park offers another exceptional opportunity to encounter mountain gorillas.',
            },
        ],
        extraSections: [
            {
                heading: 'What Does the Experience Involve?',
                paragraphs: [
                    'Your trekking experience begins with a briefing by park authorities, followed by a guided walk through the forest in search of a habituated gorilla family. The duration of the trek varies depending on the location of the gorillas and the terrain. Once the gorillas are located, visitors are generally allowed one hour with them under the applicable trekking regulations.',
                ],
            },
            {
                heading: 'Gorilla Habituation Experience',
                paragraphs: [
                    'For travellers seeking a longer encounter, Uganda also offers a gorilla habituation experience in designated areas of Bwindi, subject to permit availability and current park regulations.',
                ],
            },
        ],
        closing:
            'Whether it is your first African adventure or a lifelong dream, we help make your gorilla trekking journey as comfortable and memorable as possible.',
    },

    'wildlife-safari': {
        number: '02',
        displayTitle: 'Wildlife Safaris',
        heroSubtitle: 'Discover Africa’s Extraordinary Wildlife',
        heroSummary:
            'Experience the beauty of Africa’s wilderness through exciting game drives, guided nature experiences and boat cruises across Uganda, Rwanda and Tanzania’s most remarkable national parks.',
        introParagraphs: [
            'Africa’s wilderness offers some of the most spectacular wildlife encounters in the world. From elephants crossing open savannahs to lions resting beneath acacia trees, every game drive brings the possibility of a new discovery.',
            'Uganda offers incredible opportunities to encounter elephants, lions, leopards, buffaloes, giraffes, zebras, antelopes and numerous other wildlife species. At Eyre Gorilla Adventures Ltd, we organise wildlife safaris across Uganda, Rwanda and Tanzania that allow you to explore diverse ecosystems at your own pace.',
        ],
        includesHeading: 'What your experience can include',
        includes: [
            'Guided morning and afternoon game drives.',
            'Wildlife photography experiences.',
            'Boat cruises along wildlife-rich waterways.',
            'Big Five wildlife experiences.',
            'Tree-climbing lion encounters in Queen Elizabeth National Park.',
            'Rhino tracking at Ziwa Rhino Sanctuary.',
            'Multi-park and multi-country wildlife safari itineraries.',
        ],
        placesHeading: 'Explore East Africa’s National Parks',
        places: [
            {
                name: 'Queen Elizabeth National Park – Uganda',
                description:
                    'Discover elephants, buffaloes, antelopes, hippos, crocodiles and abundant birdlife, plus famous tree-climbing lions in the Ishasha sector.',
            },
            {
                name: 'Murchison Falls National Park – Uganda',
                description:
                    'Experience thrilling game drives, magnificent landscapes and boat cruises along the Nile towards the spectacular Murchison Falls.',
            },
            {
                name: 'Lake Mburo National Park – Uganda',
                description:
                    'Enjoy beautiful savannah scenery and opportunities to encounter zebras, impalas, giraffes, buffaloes and guided nature walks.',
            },
            {
                name: 'Kidepo Valley National Park – Uganda',
                description:
                    'Explore one of Uganda’s most remote wilderness destinations, known for its dramatic landscapes and impressive wildlife diversity.',
            },
            {
                name: 'Ziwa Rhino Sanctuary – Uganda',
                description:
                    'Include a guided rhino-tracking experience on foot to encounter southern white rhinos under the sanctuary’s safety procedures.',
            },
            {
                name: 'Akagera National Park – Rwanda',
                description:
                    'Enjoy savannah landscapes, lakes and wildlife experiences with opportunities to see Africa’s iconic large mammals.',
            },
            {
                name: 'Serengeti National Park – Tanzania',
                description:
                    'Explore the famous Serengeti plains, renowned for their wildlife populations and the spectacular Great Migration.',
            },
            {
                name: 'Ngorongoro Conservation Area – Tanzania',
                description:
                    'Discover the remarkable Ngorongoro Crater, one of Africa’s most celebrated wildlife destinations.',
            },
        ],
        closing:
            'Every safari is planned to give you meaningful wildlife encounters and a deeper appreciation of Africa’s natural heritage.',
    },

    'bird-watching': {
        number: '03',
        displayTitle: 'Birdwatching Tours',
        heroSubtitle: 'Discover Africa Through Its Remarkable Birdlife',
        heroSummary:
            'Explore Uganda’s 1,000+ recorded bird species — from the iconic shoebill stork in Mabamba Swamp to rare Albertine Rift endemics in Bwindi and Kibale.',
        introParagraphs: [
            'East Africa is a paradise for bird enthusiasts, photographers and nature lovers, offering an extraordinary variety of habitats from tropical rainforests and wetlands to open savannahs and lakeshores.',
            'Uganda is particularly rewarding for birdwatching, with more than 1,000 recorded bird species, including the famous shoebill stork. At Eyre Gorilla Adventures Ltd, we organise birdwatching experiences for beginners, passionate birders and experienced bird photographers.',
        ],
        includesHeading: 'What your experience can include',
        includes: [
            'Guided birdwatching excursions.',
            'Shoebill tracking in Mabamba Swamp.',
            'Forest birding in Bwindi and Kibale.',
            'Wetland and waterbird exploration.',
            'Albertine Rift endemic bird experiences.',
            'Wildlife and bird photography excursions.',
            'Multi-destination birding itineraries.',
        ],
        placesHeading: 'Popular Birdwatching Destinations',
        places: [
            {
                name: 'Mabamba Swamp – Uganda',
                description:
                    'Famous for the remarkable shoebill stork. Explore the wetland by traditional motorised canoe with opportunities to encounter fascinating waterbirds.',
            },
            {
                name: 'Bwindi Impenetrable National Park',
                description:
                    'Discover rich forest birdlife, including rare species associated with the Albertine Rift.',
            },
            {
                name: 'Kibale Forest National Park',
                description:
                    'Combine tropical forest exploration with opportunities to discover a colourful variety of forest birds.',
            },
            {
                name: 'Queen Elizabeth National Park',
                description:
                    'Explore diverse habitats supporting savannah, woodland and wetland bird species.',
            },
            {
                name: 'Semuliki National Park',
                description:
                    'Experience unique bird habitats and opportunities to spot species associated with Central African forest ecosystems.',
            },
            {
                name: 'Lake Mburo National Park',
                description:
                    'Discover savannah and wetland birdlife in a peaceful, scenic natural setting.',
            },
        ],
        closing:
            'Whether your goal is to photograph the iconic shoebill or expand your birding list, we help you discover the remarkable diversity of East Africa’s birdlife.',
    },

    'chimpanzee-tracking': {
        number: '04',
        displayTitle: 'Chimpanzee Tracking',
        heroSubtitle: 'Meet Our Closest Relatives in the Wild',
        heroSummary:
            'Follow wild chimpanzees through East Africa’s lush tropical forests in Kibale, Kyambura Gorge, Budongo and Kalinzu — observing their intelligence, communication and family life.',
        introParagraphs: [
            'Deep within Africa’s tropical forests live chimpanzees, intelligent and fascinating primates that share many similarities with humans. Observing them in their natural environment offers a remarkable opportunity to understand their social behaviour, communication and family interactions.',
            'At Eyre Gorilla Adventures Ltd, we arrange chimpanzee tracking experiences in Uganda and other suitable destinations, helping visitors explore beautiful tropical forests while learning about primate conservation.',
        ],
        includesHeading: 'What your experience can include',
        includes: [
            'Guided chimpanzee tracking.',
            'Chimpanzee habituation experiences where available.',
            'Forest nature walks and activity planning.',
            'Chimpanzee tracking permit reservations.',
            'Professional guide arrangements.',
            'Accommodation and private safari transport.',
            'Combined gorilla and chimpanzee safari experiences.',
        ],
        placesHeading: 'Where to Track Chimpanzees in Uganda',
        places: [
            {
                name: 'Kibale Forest National Park',
                description:
                    'Often regarded as one of Africa’s best destinations for chimpanzee tracking, offering excellent opportunities to encounter wild chimpanzees.',
            },
            {
                name: 'Kyambura Gorge – Queen Elizabeth National Park',
                description:
                    'Explore the dramatic forested gorge within Queen Elizabeth National Park, where chimpanzees live in a unique landscape surrounded by savannah.',
            },
            {
                name: 'Budongo Forest – Murchison Falls Conservation Area',
                description:
                    'Discover the mahogany forest environment of Budongo, another important destination for chimpanzee encounters.',
            },
            {
                name: 'Kalinzu Forest Reserve',
                description:
                    'Enjoy guided forest walks and opportunities to encounter chimpanzees in their natural habitat.',
            },
        ],
        extraSections: [
            {
                heading: 'What to Expect',
                paragraphs: [
                    'Your experience begins with a briefing before entering the forest with experienced trackers and guides. The time spent searching for chimpanzees varies depending on their movements and location. Once located, visitors observe them according to applicable wildlife authority regulations.',
                ],
            },
        ],
        closing:
            'Experience the excitement of following wild chimpanzees through their natural forest environment — a wonderful addition to any gorilla trekking adventure.',
    },

    'cultural-tours': {
        number: '05',
        displayTitle: 'Cultural Tours & Community Experiences',
        heroSubtitle: 'Connect with Africa Beyond Wildlife',
        heroSummary:
            'Discover the people, traditions, music, local cuisine and stories behind East Africa’s destinations through respectful, community-based cultural encounters.',
        introParagraphs: [
            'Africa’s beauty extends far beyond its wildlife. Its people, traditions, history, music, food and cultural heritage make every journey more meaningful.',
            'At Eyre Gorilla Adventures Ltd, we believe travel should create opportunities to connect with local communities, understand different ways of life and appreciate the traditions that make each destination unique while encouraging responsible tourism and local participation.',
        ],
        includesHeading: 'What your experience can include',
        includes: [
            'Traditional cultural performances, music and dance.',
            'Community visits and guided village walks.',
            'Batwa cultural experiences around Bwindi.',
            'Traditional food and local cuisine experiences.',
            'Visits to local craft and heritage centres.',
            'Interactions with community members to learn local traditions and lifestyles.',
            'Community-based tourism activities across Uganda, Rwanda and Tanzania.',
        ],
        placesHeading: 'Explore East Africa’s Cultural Heritage',
        places: [
            {
                name: 'Batwa Cultural Experiences – Bwindi',
                description:
                    'Learn about the traditional forest heritage of the Batwa people through guided cultural experiences and community interactions in southwestern Uganda.',
            },
            {
                name: 'Local Community Visits & Lake Bunyonyi',
                description:
                    'Experience everyday life in rural communities, learn local traditions and discover how people live alongside surrounding lakes and forests.',
            },
            {
                name: 'Traditional Food & Local Cuisine',
                description:
                    'Discover Ugandan food, cooking traditions and the flavours that make the country’s cuisine special.',
            },
            {
                name: 'Cultural Experiences in Rwanda & Tanzania',
                description:
                    'We can also incorporate authentic cultural visits and heritage encounters into itineraries across Rwanda and Tanzania.',
            },
        ],
        closing:
            'Discover the people and traditions behind the destinations, and experience Africa through meaningful human connections.',
    },

    'adventure-activities': {
        number: '06',
        displayTitle: 'Adventure Activities & Hiking Safaris',
        heroSubtitle: 'Step Beyond the Ordinary',
        heroSummary:
            'From trekking the Rwenzori Mountains and Mount Elgon to white-water rafting on the Nile in Jinja and canoeing Lake Bunyonyi, experience the adventurous side of East Africa.',
        introParagraphs: [
            'For travellers who enjoy exploring, challenging themselves and experiencing nature from a different perspective, East Africa offers incredible opportunities for adventure.',
            'From mountain trails and volcanic landscapes to rivers, lakes and forest walks, Eyre Gorilla Adventures Ltd organises adventure experiences suited to different interests, abilities and travel preferences.',
        ],
        includesHeading: 'What your experience can include',
        includes: [
            'Mountain hiking and trekking.',
            'Nature walks and guided forest exploration.',
            'White-water rafting on the River Nile.',
            'Boat excursions, canoeing and kayaking.',
            'Golden monkey tracking.',
            'Scenic cycling experiences where available.',
            'Mountain and landscape photography adventures.',
        ],
        placesHeading: 'Hiking, Mountain & Water Adventure Destinations',
        places: [
            {
                name: 'Rwenzori Mountains National Park – Uganda',
                description:
                    'Explore the legendary Mountains of the Moon, known for their dramatic peaks, unique vegetation zones and challenging trekking routes.',
            },
            {
                name: 'Mount Elgon National Park – Uganda',
                description:
                    'Discover beautiful mountain landscapes, waterfalls, lush forests and scenic hiking trails.',
            },
            {
                name: 'Mgahinga Gorilla National Park – Uganda',
                description:
                    'Enjoy golden monkey tracking, guided nature walks and volcano hiking within the Virunga landscape.',
            },
            {
                name: 'Jinja & the Source of the Nile – Uganda',
                description:
                    'Discover thrilling adventure experiences around the River Nile, including white-water rafting, kayaking and sunset cruises.',
            },
            {
                name: 'Lake Bunyonyi – Uganda',
                description:
                    'Enjoy serene lake scenery, traditional canoeing, island visits and relaxing nature escapes.',
            },
            {
                name: 'Mount Kilimanjaro – Tanzania',
                description:
                    'For travellers seeking a major mountain challenge, we can help arrange climbing itineraries with suitable local operators.',
            },
        ],
        closing:
            'Whether you prefer a challenging mountain adventure or a relaxing nature walk, we help you discover the adventurous side of Africa.',
    },

    'private-tours': {
        number: '07',
        displayTitle: 'Private & Tailor-Made Safaris',
        heroSubtitle: 'Your Journey, Your Interests, Your Own Pace',
        heroSummary:
            'Bespoke private safaris across Uganda, Rwanda and Tanzania — designed around your travel style, preferred lodges, pace and budget with your own 4x4 vehicle and professional guide.',
        introParagraphs: [
            'No two travellers are exactly alike, and neither should their African safari be. Some dream of luxury lodges and private wildlife experiences, while others prefer comfortable mid-range journeys combining nature, culture and relaxation.',
            'At Eyre Gorilla Adventures Ltd, we design tailor-made journeys across Uganda, Rwanda and Tanzania, giving you complete flexibility to choose the destinations, activities, accommodation standards and pace that suit you.',
        ],
        includesHeading: 'What your experience can include',
        includes: [
            'Personalised safari itinerary planning.',
            'Private 4x4 safari transport and professional driver-guides.',
            'Carefully selected accommodation recommendations.',
            'Gorilla and chimpanzee trekking permit coordination.',
            'Wildlife safaris, birdwatching and cultural encounters.',
            'Airport transfers and inter-destination / domestic flight arrangements.',
            'Dedicated support throughout the planning process and on the ground.',
        ],
        placesHeading: 'Safari Experiences We Personalise',
        places: [
            {
                name: 'Luxury Safaris',
                description:
                    'Exceptional accommodation, personalised arrangements and memorable private experiences in beautiful destinations.',
            },
            {
                name: 'Mid-Range & Budget-Conscious Safaris',
                description:
                    'Comfortable lodges, quality guiding and meaningful wildlife experiences planned thoughtfully around your travel budget.',
            },
            {
                name: 'Honeymoon Safaris',
                description:
                    'Celebrate your journey together with romantic accommodation, scenic landscapes, private dining and special honeymoon touches.',
            },
            {
                name: 'Family & Private Group Safaris',
                description:
                    'Itineraries designed around family ages, group interests, comfort and flexible daily pacing.',
            },
            {
                name: 'Photography Safaris',
                description:
                    'Dedicated time in the field exploring wildlife, mountain gorillas, birdlife and dramatic landscapes.',
            },
            {
                name: 'Multi-Country East Africa Safaris',
                description:
                    'Combine Uganda, Rwanda and Tanzania in one seamless, unforgettable East African adventure.',
            },
        ],
        closing:
            'From a short wildlife escape to a multi-country East African adventure, we work with you to create a journey that reflects what you want to experience.',
    },
};
