export interface GuideItem {
    title: string;
    description: string;
}

export interface GuideSubSection {
    heading: string;
    paragraphs?: string[];
    bullets?: {
        label?: string;
        items: string[];
    }[];
}

export interface GuideChapter {
    id: string;
    number: string;
    shortTitle: string;
    title: string;
    subtitle: string;
    image: string;
    imageCaption: string;
    intro: string[];
    itemsHeading?: string;
    items: GuideItem[];
    subSections?: GuideSubSection[];
    eyreTip: string[];
    closing: string;
}

export const gorillaGuideHeroImage =
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022159/eyre_gorilla/gorilla_guide/guide-04.jpg';

export const gorillaGuideChapters: GuideChapter[] = [
    {
        id: 'documents-permits',
        number: '01',
        shortTitle: 'Documents & Permits',
        title: 'Documents & Gorilla Permits',
        subtitle: 'Get Your Travel Requirements Ready',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022165/eyre_gorilla/gorilla_guide/guide-07.jpg',
        imageCaption: 'Park rangers and local guides ready at the trailhead before entering the forest.',
        intro: [
            'Before setting off for your gorilla trekking adventure, it is important to ensure that all your travel documents and permits are properly arranged. Having everything prepared in advance makes your journey smoother and allows you to focus on the experience ahead.',
        ],
        items: [
            {
                title: 'Valid Passport',
                description:
                    'Ensure your passport is valid for the required period for your destination. Check the entry requirements before travelling and keep a copy of your passport in a safe place.',
            },
            {
                title: 'Visa & Entry Requirements',
                description:
                    'Check whether you need a visa to enter Uganda or Rwanda, depending on your nationality and travel plans. Apply in advance where necessary and ensure you understand the applicable immigration requirements.',
            },
            {
                title: 'Gorilla Trekking Permit',
                description:
                    'A valid gorilla trekking permit is essential for anyone wishing to visit mountain gorillas in their natural habitat. Permits are limited and should be secured in advance, particularly during busy travel seasons. At Eyre Gorilla Adventures Ltd, we assist travellers with gorilla permit arrangements and help coordinate the necessary details for their trekking experience.',
            },
            {
                title: 'Travel Insurance',
                description:
                    'We recommend comprehensive travel insurance that covers medical emergencies, evacuation and relevant adventure activities. Always check that your policy specifically covers your planned trekking activities.',
            },
            {
                title: 'Booking Confirmations',
                description:
                    'Keep copies of your accommodation reservations, safari itinerary, transport arrangements and gorilla permit confirmation readily accessible throughout your journey.',
            },
            {
                title: 'Important Health Considerations',
                description:
                    'Gorilla trekking takes place in protected forest environments. Visitors who are unwell, particularly with contagious respiratory illnesses, should inform their tour operator and follow the instructions of park authorities. Protecting the gorillas’ health is everyone’s responsibility.',
            },
        ],
        eyreTip: [
            'Do not leave your gorilla permit arrangements until the last minute. Trekking permits are limited, and availability depends on the destination and preferred trekking date. Early planning gives you a better opportunity to secure your preferred travel arrangements.',
        ],
        closing:
            'Let Eyre Gorilla Adventures help you organise your gorilla trekking experience with confidence, from permit arrangements to the moment you enter the forest.',
    },
    {
        id: 'what-to-wear',
        number: '02',
        shortTitle: 'What to Wear',
        title: 'What to Wear for Gorilla Trekking',
        subtitle: 'Dress Comfortably, Trek Confidently',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022152/eyre_gorilla/gorilla_guide/guide-01.jpg',
        imageCaption: 'Long-sleeved shirts, hiking trousers, sturdy waterproof boots and walking sticks on the mountain trail.',
        intro: [
            'Choosing the right clothing can make a significant difference to your gorilla trekking experience. The forests of Uganda and Rwanda are often humid, with muddy trails, thick vegetation, uneven ground and unpredictable rainfall.',
            'We recommend wearing comfortable, practical clothing that protects you from scratches, insects and changing weather conditions while allowing you to move freely through the forest.',
        ],
        items: [
            {
                title: 'Long-Sleeved Shirts',
                description:
                    'Wear lightweight, breathable long-sleeved shirts to protect your arms from scratches, insects and vegetation along the forest trails. Neutral or earthy colours are practical choices.',
            },
            {
                title: 'Long Trousers',
                description:
                    'Comfortable, quick-drying hiking trousers are highly recommended. They protect your legs from thorny vegetation, insects and undergrowth. Avoid shorts when trekking through dense forest.',
            },
            {
                title: 'Waterproof Hiking Boots',
                description:
                    'A good pair of sturdy, waterproof hiking boots with strong grip is essential. Forest trails can become slippery and muddy, particularly after rainfall. Choose boots that are comfortable and well broken in before your trekking day.',
            },
            {
                title: 'Waterproof Jacket or Raincoat',
                description:
                    'Rain can occur at any time in tropical rainforests, even during traditionally drier months. Carry a lightweight waterproof jacket or raincoat to protect yourself from unexpected showers.',
            },
            {
                title: 'Gardening Gloves',
                description:
                    'A pair of lightweight gardening gloves can help protect your hands when holding vegetation or supporting yourself on steep sections of the trail. They are particularly useful in thick undergrowth.',
            },
            {
                title: 'Long Socks',
                description:
                    'Wear comfortable, long hiking socks. Some trekkers tuck their trouser bottoms into their socks to reduce the chance of insects or small creatures entering their clothing.',
            },
            {
                title: 'Comfortable Undergarments & Extra Clothing',
                description:
                    'Choose breathable clothing that keeps you comfortable throughout the trek. Packing an extra shirt and pair of socks for after the experience is also a good idea.',
            },
        ],
        eyreTip: [
            'Avoid wearing brand-new hiking boots on trekking day. Break them in beforehand to reduce the risk of blisters and discomfort. We also recommend dressing in layers so you can adjust to changing temperatures and activity levels.',
        ],
        closing:
            'Remember: Comfort and protection matter more than fashion in the forest. Dress appropriately, prepare for rain and enjoy every moment of your gorilla trekking adventure.',
    },
    {
        id: 'packing-list',
        number: '03',
        shortTitle: 'Packing List',
        title: 'Essential Packing List for Gorilla Trekking',
        subtitle: 'Pack Smart for Your Forest Adventure',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022156/eyre_gorilla/gorilla_guide/guide-03.jpg',
        imageCaption: 'Light daypacks, cameras without flash and respectful distance during a mountain gorilla encounter.',
        intro: [
            'Preparing the right essentials can make your gorilla trekking experience more comfortable and enjoyable. Trekking through the tropical rainforests of Uganda and Rwanda may involve several hours of walking through steep, muddy and densely vegetated terrain.',
            'We recommend carrying a few practical items to help you stay comfortable, hydrated and prepared throughout the adventure.',
        ],
        items: [
            {
                title: 'A Comfortable Daypack',
                description:
                    'Carry a small, lightweight and preferably waterproof backpack for your personal essentials. It should be comfortable to wear and leave your hands free while walking.',
            },
            {
                title: 'Drinking Water',
                description:
                    'Bring enough drinking water to stay hydrated throughout the trek. The amount you need will depend on the duration, weather and level of physical activity.',
            },
            {
                title: 'Energy Snacks',
                description:
                    'Pack light snacks such as energy bars, nuts or fruit to help maintain your energy during longer treks. Carry your rubbish back out of the forest.',
            },
            {
                title: 'Camera or Smartphone',
                description:
                    'Bring your camera or smartphone to capture the incredible landscapes and wildlife moments. Make sure your equipment is protected from rain and moisture. Remember that flash photography is not permitted when observing gorillas.',
            },
            {
                title: 'Insect Repellent',
                description:
                    'A suitable insect repellent can help protect you against mosquitoes and other biting insects. Apply it according to the product instructions.',
            },
            {
                title: 'Sunscreen & Personal Care Items',
                description:
                    'Although much of the trek takes place beneath forest cover, sunscreen, lip balm and personal hygiene essentials can still be useful before and after the trek.',
            },
            {
                title: 'Personal Medication & First Aid Essentials',
                description:
                    'Carry any prescribed medication you may need, together with small personal first-aid essentials such as blister plasters. Inform your guide of any important medical or mobility requirements before trekking.',
            },
            {
                title: 'Waterproof Bag or Dry Bag',
                description:
                    'Protect your phone, camera, travel documents and other sensitive belongings from rain and moisture by using waterproof pouches or dry bags.',
            },
            {
                title: 'Walking Stick',
                description:
                    'A walking stick can provide additional balance and support when navigating steep, uneven or slippery trails. It may be available through the park or your trekking arrangements.',
            },
        ],
        eyreTip: [
            'Avoid overpacking. A heavy backpack can make the trek more tiring, especially when navigating steep forest trails. Carry only what you genuinely need and consider hiring a local porter to assist with your backpack.',
        ],
        closing:
            'Come prepared, travel light and leave nothing behind except footprints and wonderful memories.',
    },
    {
        id: 'fitness-difficulty',
        number: '04',
        shortTitle: 'Fitness & Difficulty',
        title: 'Physical Fitness & Trekking Difficulty',
        subtitle: 'Prepare Your Body for the Adventure',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022154/eyre_gorilla/gorilla_guide/guide-02.jpg',
        imageCaption: 'The reward at the end of a rainforest hike: spending a quiet hour with wild mountain gorillas.',
        intro: [
            'Gorilla trekking is an exciting wildlife experience, but it can also be physically demanding. The journey takes place in mountainous rainforest environments, where trails may involve steep slopes, uneven ground, thick vegetation and muddy conditions.',
            'The duration and difficulty of each trek vary depending on the location of the gorilla family, their movements and the terrain. Some treks may take a few hours, while others can require a longer day of walking.',
            'You do not need to be a professional hiker or an experienced mountaineer to enjoy gorilla trekking. However, a reasonable level of fitness and some preparation can make the experience more comfortable.',
        ],
        itemsHeading: 'How to Prepare Before Your Trek',
        items: [
            {
                title: 'Build Your Walking Endurance',
                description:
                    'Start taking regular walks before your safari. Gradually increase your walking distance and include gentle uphill and downhill routes to help your body adjust to different terrain.',
            },
            {
                title: 'Practise Walking on Uneven Ground',
                description:
                    'Whenever possible, practise walking on natural trails, hills or uneven surfaces. This can help improve your balance, confidence and coordination.',
            },
            {
                title: 'Strengthen Your Legs',
                description:
                    'Simple exercises such as squats, step-ups and gentle stair climbing can help strengthen the muscles used during trekking.',
            },
            {
                title: 'Improve Your Stamina',
                description:
                    'Activities such as cycling, swimming and regular walking can help improve cardiovascular endurance. Start at a comfortable level and increase your activity gradually.',
            },
            {
                title: 'Get Enough Rest',
                description:
                    'Good sleep, proper hydration and balanced meals are important when preparing for physically demanding outdoor activities.',
            },
        ],
        subSections: [
            {
                heading: 'How Difficult Is Gorilla Trekking?',
                paragraphs: [
                    'There is no fixed difficulty level for every gorilla trek. Conditions vary depending on the forest, terrain, weather and location of the gorilla family.',
                    'Some visitors may encounter relatively accessible trails, while others may need to navigate steep slopes, dense vegetation and muddy sections.',
                    'The most important thing is to communicate your fitness level, expectations and any mobility concerns before your trekking day.',
                ],
            },
        ],
        eyreTip: [
            'If you have limited hiking experience, do not let that automatically discourage you from considering gorilla trekking. Let us know your concerns before booking so we can discuss suitable trekking arrangements and available assistance.',
            'If you have a medical condition or concerns about your ability to trek, seek appropriate medical advice before travelling.',
        ],
        closing:
            'The journey through the forest is part of the adventure. Prepare at your own pace, listen to your body and enjoy the extraordinary experience of meeting mountain gorillas in the wild.',
    },
    {
        id: 'porters-assistance',
        number: '05',
        shortTitle: 'Porters & Support',
        title: 'Porters & Personal Assistance',
        subtitle: 'Extra Support for a More Comfortable Trek',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022161/eyre_gorilla/gorilla_guide/guide-05.jpg',
        imageCaption: 'Experienced local porters providing dedicated trail and stretcher support in the forest.',
        intro: [
            'Gorilla trekking is an extraordinary experience, but navigating rainforest trails can sometimes be challenging. Whether you are carrying personal belongings, tackling steep slopes or simply looking for additional support, hiring a local porter can make your journey more comfortable.',
            'Porters are members of the surrounding communities who assist visitors during their trekking experience. Their knowledge of the forest environment and experience supporting trekkers make them valuable companions along the journey.',
        ],
        itemsHeading: 'How Can a Porter Help You?',
        items: [
            {
                title: 'Carrying Your Backpack',
                description:
                    'A porter can carry your daypack, water, snacks and other personal belongings, allowing you to walk more comfortably without carrying extra weight.',
            },
            {
                title: 'Assistance on Difficult Trails',
                description:
                    'With your permission, a porter can offer a helping hand when navigating steep, muddy or uneven sections of the forest.',
            },
            {
                title: 'Additional Comfort and Confidence',
                description:
                    'Having someone assist with your belongings and provide support along the trail can make the experience more manageable, particularly for visitors who are less experienced hikers.',
            },
            {
                title: 'Supporting Local Livelihoods',
                description:
                    'Hiring a porter directly contributes to employment opportunities and household incomes in communities surrounding gorilla trekking destinations. It is also a meaningful way to ensure that tourism benefits local people.',
            },
        ],
        subSections: [
            {
                heading: 'What About Older or Less-Mobile Travellers?',
                paragraphs: [
                    'Age alone does not determine whether someone can enjoy gorilla trekking. Physical ability, mobility, health and individual circumstances are more important considerations.',
                    'For visitors who may have difficulty walking through challenging forest terrain, specialised porter-assisted arrangements, including stretcher-style carrying services where available, may be an option.',
                    'These arrangements must be discussed and organised in advance, as availability, suitability and costs vary by destination.',
                ],
            },
        ],
        eyreTip: [
            'If you would appreciate additional assistance during your trek, let us know when planning your safari. We can help discuss available porter services and other suitable arrangements before your arrival.',
        ],
        closing:
            'Every step matters, and so do the people who help make the journey possible. By hiring a local porter, you not only make your trek more comfortable but also contribute to the communities that share their natural heritage with the world.',
    },
    {
        id: 'rules-etiquette',
        number: '06',
        shortTitle: 'Rules & Etiquette',
        title: 'Gorilla Trekking Rules & Etiquette',
        subtitle: 'Respect the Gorillas, Protect Their Home',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022159/eyre_gorilla/gorilla_guide/guide-04.jpg',
        imageCaption: 'Calm, respectful observation of a silverback mountain gorilla in its natural bamboo habitat.',
        intro: [
            'Meeting mountain gorillas in their natural habitat is a rare and unforgettable experience. However, these magnificent animals are also vulnerable, and responsible behaviour is essential to protecting their health, safety and natural environment.',
            'Before entering the forest, all visitors receive guidance from park rangers on the rules and procedures to follow during the trek and while observing the gorillas.',
            'At Eyre Gorilla Adventures Ltd, we encourage every traveller to respect wildlife, follow ranger instructions and appreciate these incredible animals without disturbing their natural behaviour.',
        ],
        itemsHeading: 'Essential Rules to Follow During Gorilla Trekking',
        items: [
            {
                title: 'Maintain the Required Distance',
                description:
                    'Visitors must maintain the minimum viewing distance set by the park authorities, currently 10 metres under Uganda’s updated guidance. Always follow your ranger’s instructions if additional distance is required.',
            },
            {
                title: 'Keep Your Voice Low',
                description:
                    'Speak quietly when approaching and observing the gorillas. Avoid shouting, sudden movements or unnecessary noise that could disturb them.',
            },
            {
                title: 'Do Not Touch the Gorillas',
                description:
                    'Never attempt to touch, feed or provoke a gorilla, even if one approaches you. Allow the animals to move freely and behave naturally.',
            },
            {
                title: 'Avoid Flash Photography',
                description:
                    'Flash photography is not permitted. Switch off your camera flash and take photographs quietly without disturbing the gorillas.',
            },
            {
                title: 'Do Not Trek When You Are Sick',
                description:
                    'Gorillas are highly susceptible to human respiratory infections. If you have a cold, flu or another contagious illness, inform your tour operator and park authorities. Do not enter the forest when you may pose a health risk to the gorillas.',
            },
            {
                title: 'Follow Your Ranger’s Instructions',
                description:
                    'Your park ranger is responsible for guiding the experience and ensuring visitor safety and gorilla protection. Follow all instructions throughout the trek and viewing period.',
            },
            {
                title: 'Observe the One-Hour Viewing Limit',
                description:
                    'Standard gorilla trekking visits allow approximately one hour with the gorilla family once it has been located. Use this special time responsibly and avoid behaviour that may interrupt the encounter.',
            },
            {
                title: 'Never Leave Rubbish in the Forest',
                description:
                    'Carry all wrappers, bottles and other waste back with you. Keeping the forest clean helps protect wildlife and their natural habitat.',
            },
            {
                title: 'Follow Instructions When Gorillas Approach',
                description:
                    'If a gorilla moves closer, remain calm, follow your ranger’s instructions and avoid sudden movements. Never attempt to run towards or away from the animals.',
            },
            {
                title: 'Respect the Forest and Other Visitors',
                description:
                    'Stay with your trekking group, follow designated guidance and avoid damaging vegetation. Give everyone an opportunity to enjoy the experience respectfully.',
            },
        ],
        eyreTip: [
            'The best gorilla encounters happen when visitors remain calm, patient and respectful. Remember that you are entering the gorillas’ natural home, not a wildlife enclosure. Their comfort and protection must always come first.',
        ],
        closing:
            'A memorable gorilla encounter is not just about getting close; it is about experiencing these magnificent animals responsibly and helping protect them for generations to come.',
    },
    {
        id: 'weather-best-time',
        number: '07',
        shortTitle: 'Weather & Best Time',
        title: 'Weather & Best Time for Gorilla Trekking',
        subtitle: 'Choose Your Season, Prepare for the Forest',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022168/eyre_gorilla/gorilla_guide/guide-08.jpg',
        imageCaption: 'Lush, moss-draped tropical rainforest canopy — beautiful in both dry and rainy seasons.',
        intro: [
            'Gorilla trekking is an incredible experience throughout the year in Uganda and Rwanda. However, weather conditions can influence trail conditions, visibility, accessibility and the overall trekking experience.',
            'Both countries have tropical rainforest environments, meaning rainfall can occur at any time of the year. Understanding the seasonal differences can help you choose a travel period that suits your preferences and expectations.',
        ],
        itemsHeading: 'Understanding the Seasons',
        items: [
            {
                title: 'June to August – A Popular Dry Season',
                description:
                    'These months are generally among the drier periods for gorilla trekking. Forest trails may be less muddy, making walking conditions more manageable in some areas. This is also a popular travel period, so arranging permits and accommodation early is advisable.',
            },
            {
                title: 'September to November – Short Rains and Changing Conditions',
                description:
                    'Rainfall generally increases during parts of this period, although conditions vary from year to year. The forest becomes lush and green, creating beautiful scenery. Visitors should be prepared for wet trails and occasional heavy showers.',
            },
            {
                title: 'December to February – Another Popular Dry Season',
                description:
                    'These months generally offer favourable trekking conditions, with comparatively lower rainfall in many areas. They are popular with international travellers seeking a rainforest adventure during the winter holiday season.',
            },
            {
                title: 'March to May – The Longer Rainy Season',
                description:
                    'This period generally experiences increased rainfall, and some forest trails can become particularly muddy and slippery. However, the rainforest is beautifully green, and gorilla trekking continues throughout the season. Travellers should prepare with suitable waterproof clothing and footwear.',
            },
        ],
        subSections: [
            {
                heading: 'Does Weather Affect Gorilla Sightings?',
                paragraphs: [
                    'Mountain gorillas live in their natural forest habitat throughout the year. Their movements depend on factors such as food availability, feeding patterns and other natural behaviours, rather than simply the weather.',
                    'Trekking duration and difficulty can vary regardless of the season. A dry month does not guarantee an easy trek, just as a rainy month does not mean a disappointing wildlife experience.',
                ],
            },
            {
                heading: 'What Should You Pack for Different Seasons?',
                bullets: [
                    {
                        label: 'During drier periods',
                        items: [
                            'Comfortable hiking boots with good grip.',
                            'Lightweight, breathable clothing.',
                            'Drinking water and sun protection.',
                            'A waterproof jacket for unexpected rain.',
                        ],
                    },
                    {
                        label: 'During wetter periods',
                        items: [
                            'Waterproof hiking boots.',
                            'A reliable rain jacket or poncho.',
                            'Waterproof backpack covers or dry bags.',
                            'Extra socks and a change of clothing.',
                            'Gardening gloves for additional protection.',
                        ],
                    },
                ],
            },
        ],
        eyreTip: [
            'There is no single perfect month for every traveller. The best time depends on your travel schedule, preferred weather conditions, accommodation availability and the kind of experience you are looking for.',
            'We recommend planning your gorilla trekking safari early, especially if you have specific travel dates or accommodation preferences. At Eyre Gorilla Adventures Ltd, we help travellers plan their journeys around seasonal conditions and individual travel expectations.',
        ],
        closing:
            'Whether you trek beneath clear skies or through a misty rainforest, every season offers a unique opportunity to experience the magic of mountain gorillas.',
    },
    {
        id: 'older-less-mobile',
        number: '08',
        shortTitle: 'Older & Less-Mobile',
        title: 'Gorilla Trekking for Older & Less-Mobile Travellers',
        subtitle: 'The Gorilla Experience Should Be Within Reach',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796022163/eyre_gorilla/gorilla_guide/guide-06.jpg',
        imageCaption: 'Sedan-chair assisted trekking allows older and less-mobile travellers to experience mountain gorillas comfortably.',
        intro: [
            'Experiencing mountain gorillas in their natural habitat is a dream for many travellers, regardless of age. However, we understand that navigating steep slopes, muddy trails and dense rainforest vegetation can present additional challenges for older visitors and those with limited mobility.',
            'The good news is that being an older traveller does not automatically mean you have to give up on your dream of gorilla trekking. With proper planning, suitable assistance and an understanding of your individual needs, there may be ways to make the experience more accessible.',
        ],
        itemsHeading: 'How Can We Make Your Trek More Comfortable?',
        items: [
            {
                title: 'Discuss Your Needs Before Booking',
                description:
                    'Every traveller has different abilities and expectations. Let us know about your mobility requirements, walking limitations and any concerns before confirming your safari. This allows us to discuss suitable arrangements in advance.',
            },
            {
                title: 'Consider Porter Assistance',
                description:
                    'Hiring a local porter can help reduce the physical burden of carrying personal belongings. Porters may also provide a helping hand on challenging sections of the trail, where appropriate.',
            },
            {
                title: 'Explore Stretcher-Assisted Trekking',
                description:
                    'For visitors who cannot comfortably walk through the forest, a specialised stretcher-style carrying service, sometimes called a sedan chair, may be available at certain trekking destinations. This arrangement involves trained local carriers transporting a visitor through the forest to the gorilla viewing area and back. Availability, costs, terrain suitability and advance arrangements must be confirmed with the relevant park authorities and service providers.',
            },
            {
                title: 'Discuss Trekking Allocation Options',
                description:
                    'Where possible, discuss your physical abilities and preferences with the park authorities before trekking. They may be able to consider suitable trekking arrangements, although a particular gorilla family or easy route cannot be guaranteed.',
            },
            {
                title: 'Allow Enough Time to Rest',
                description:
                    'Avoid rushing your journey. We recommend planning a comfortable safari schedule with suitable accommodation, sufficient rest and well-coordinated transport arrangements.',
            },
            {
                title: 'Consider Your Health and Comfort',
                description:
                    'If you have an existing medical concern or significant mobility limitation, seek medical advice before travelling. It is important to understand the physical demands of the trek and whether the available assistance is appropriate for you.',
            },
        ],
        subSections: [
            {
                heading: 'Is There an Age Limit for Gorilla Trekking?',
                paragraphs: [
                    'The minimum age for standard mountain gorilla trekking in Uganda and Rwanda is 15 years. There is no general upper age limit, but every visitor must be physically capable of participating safely, with any necessary assistance approved and arranged.',
                ],
            },
        ],
        eyreTip: [
            'Please do not hesitate to share your concerns with us. We believe every traveller deserves honest guidance and thoughtful planning. At Eyre Gorilla Adventures Ltd, we can help explore suitable accommodation, transport, porter services and available accessibility arrangements to make your gorilla trekking holiday as comfortable as possible.',
        ],
        closing:
            'Your age should not be the first thing that stops you from dreaming about Africa. Let’s explore the possibilities and plan an experience that respects your comfort, abilities and expectations.',
    },
];
