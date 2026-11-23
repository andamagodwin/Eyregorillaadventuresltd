import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const director = {
    name: 'Ahebwa Evans',
    title: 'Founder & Managing Director, Eyre Gorilla Adventures Ltd',
    photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787423074/WhatsApp_Image_2026-08-22_at_20.31.18_opox3y.jpg',
    whatsapp: 'https://wa.me/256750537127?text=Hello%20Evans%2C%20I%20would%20like%20to%20plan%20a%20safari.',
};

// Shown before the "Read full story" toggle.
const intro = [
    "My name is Ahebwa Evans, the founder and Managing Director of Eyre Gorilla Adventures Ltd, a Ugandan tour company built on my love for nature, wildlife, culture, and the beauty of my home country.",
    "My journey into tourism is deeply connected to my roots in the Bwindi region, home to the magnificent mountain gorillas and one of Uganda’s most remarkable natural treasures. Being from this part of Uganda inspired me to appreciate the importance of protecting wildlife, preserving our natural heritage, and sharing our beautiful landscapes and cultures with people from around the world.",
];

type StorySection = {
    heading?: string;
    paragraphs: string[];
    list?: { label: string; items: string[]; after: string[] };
};

const story: StorySection[] = [
    {
        paragraphs: [
            "For me, tourism is more than taking people from one destination to another. It is about creating meaningful experiences, telling the stories of our communities, supporting local livelihoods, and helping visitors understand why Uganda’s natural heritage is worth protecting.",
            "The inspiration to establish Eyre Gorilla Adventures Ltd came from a desire to turn my passion into something meaningful. I wanted to build a company that would allow me to share Uganda with international travellers while creating opportunities for local communities and promoting responsible tourism. Starting my own business was not simply about creating a source of income; it was about pursuing a vision I believed in and building something that could grow through dedication, hard work, and a genuine love for what I do.",
        ],
    },
    {
        heading: 'My Educational Background and Personal Skills',
        paragraphs: [
            "I believe that education, continuous learning, and practical experience are important foundations for building a successful business. My academic background reflects my interest in design, construction, hospitality, and tourism, all of which contribute to the way I approach my work and my long-term vision for Eyre Gorilla Adventures Ltd.",
        ],
        list: {
            label: 'My qualifications include:',
            items: [
                'Degree in Architecture',
                'Diploma in Construction, Landscape and Interior Design',
                'Diploma in Tour and Travel',
                'Certificate in Hotel Management',
            ],
            after: [
                "My background in architecture, construction, landscape, and interior design has strengthened my appreciation for how buildings, natural surroundings, and thoughtful design can work together. These skills also support my long-term dream of developing tourism facilities that blend harmoniously with Uganda’s landscapes while providing comfort and memorable experiences for visitors.",
                "My training in tour and travel has helped shape my understanding of itinerary planning, destination experiences, and the importance of organizing journeys that suit each traveller’s interests and budget. My hotel management studies have also contributed to my appreciation of hospitality, guest care, and the small details that make visitors feel welcome.",
                "Beyond my formal education, I value communication and cultural exchange. I also speak Spanish, which helps me connect with Spanish-speaking travellers and better understand their interests and expectations. I believe that language should never be a barrier to discovering Uganda. At Eyre Gorilla Adventures Ltd, we strive to make our guests feel comfortable, understood, and welcome, including by arranging Spanish-speaking guide support where needed.",
                "I continue to learn every day because I believe that building a successful tourism company requires more than qualifications. It requires patience, integrity, creativity, good communication, and a willingness to improve.",
            ],
        },
    },
    {
        heading: 'Building Eyre Gorilla Adventures Ltd',
        paragraphs: [
            "Building Eyre has been a journey of learning, determination, and continuous improvement. From planning itineraries and organizing transport to coordinating accommodation, arranging permits, and communicating directly with travellers, I take pride in being personally involved in making each journey special.",
            "I believe every guest deserves personal attention, honest communication, and an experience designed around their interests, expectations, and budget. Whether someone is looking for a budget-friendly adventure, a comfortable mid-range holiday, or a luxury safari, my goal is to help them discover the very best of Uganda and East Africa.",
            "Our experiences include mountain gorilla trekking in Bwindi, chimpanzee tracking, wildlife safaris, birdwatching, boat cruises, cultural encounters, hiking, airport transfers, and tailor-made adventures. Each journey is an opportunity to introduce visitors to the extraordinary wildlife, landscapes, traditions, and hospitality that make this region special.",
            "As the founder, I want Eyre Gorilla Adventures Ltd to grow through trust, professionalism, meaningful partnerships, and the experiences we create for our guests. I also want our growth to create opportunities for local guides, drivers, accommodation providers, artisans, and communities that contribute to Uganda’s tourism industry.",
        ],
    },
    {
        heading: 'Our Commitment to Children and Community Development',
        paragraphs: [
            "One of the most meaningful parts of my vision for Eyre Gorilla Adventures Ltd is ensuring that our success can make a positive difference in the lives of others. I believe that tourism should not only benefit travellers and businesses; it should also create opportunities for the communities that welcome visitors into their homes and share their heritage with the world.",
            "As part of this commitment, we are supporting children in our community by contributing towards their education. Our aim is to help with school fees and essential school necessities so that these children have a better opportunity to continue learning and work towards a brighter future.",
            "For every confirmed booking, we allocate $100 towards our children’s education support initiative. Through this commitment, our guests become part of something bigger than their safari. Their decision to travel with Eyre helps us contribute towards the education and well-being of children in our community.",
            "We believe that education can open doors, build confidence, and create opportunities for future generations. Even as a growing company, we want to start making a difference in practical ways, beginning with the needs that matter most to the children we support.",
            "Our vision does not end with education. As Eyre Gorilla Adventures Ltd grows, we hope to expand our community initiatives to include supporting widows and other vulnerable members of our community. We aspire to help provide essential food supplies and other necessities to those who need them, while developing initiatives that are sustainable and meaningful.",
            "These are ambitions we want to build step by step, with transparency, dedication, and the support of travellers and partners who share our belief that success means more when it benefits others.",
            "When you book a safari with Eyre Gorilla Adventures Ltd, you are not simply choosing a travel company. You are also helping us work towards a vision in which tourism contributes to conservation, supports local livelihoods, and creates opportunities for children and families.",
            "Travelling with us is about more than safari adventures. It is about sharing cultures, discovering hidden gems, supporting communities, and creating memories that last a lifetime.",
        ],
    },
    {
        heading: 'My Vision for the Future',
        paragraphs: [
            "My vision is to grow Eyre Gorilla Adventures Ltd into a trusted name in East African tourism, recognized for personalized service, responsible travel, authentic cultural experiences, and a genuine commitment to community development.",
            "I want every traveller who visits Uganda with us to leave with more than photographs. I want them to leave with a deeper appreciation of our wildlife, a connection to our people, an understanding of our cultures, and memories they will carry for the rest of their lives.",
            "My journey is still growing, and I understand that building a lasting company takes patience, integrity, and commitment. I am determined to continue developing Eyre step by step, strengthening partnerships, improving our services, and turning our vision into something that benefits both our guests and our community.",
            "For me, the true success of Eyre Gorilla Adventures Ltd will not be measured only by the number of safaris we organize, but also by the positive impact we create along the way.",
            "Welcome to Eyre Gorilla Adventures Ltd — where every journey has a story, every destination has a meaning, and every adventure brings you closer to the heart of Africa.",
        ],
    },
];

const paragraphClass = 'text-base md:text-lg text-gray-600 mt-5 leading-relaxed';

const ManagingDirector = () => {
    const [expanded, setExpanded] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    const toggleStory = () => {
        // When collapsing, bring the reader back to the top of the section instead of
        // leaving them further down the page where the story used to end.
        if (expanded) {
            sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setExpanded(!expanded);
    };

    return (
        <section
            ref={sectionRef}
            id="managing-director"
            className="relative bg-[#f5f0e8] py-12 md:py-16 px-6 md:px-12 lg:px-20 z-10 scroll-mt-32"
        >
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Portrait */}
                    <div className="relative max-w-md w-full mx-auto md:mx-0">
                        <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#e8e0d0] shadow-sm">
                            <img
                                src={director.photo}
                                alt={director.name}
                                className="w-full h-full object-cover object-center"
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Text */}
                    <div>
                        <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                            Meet Our Managing Director
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
                            {director.name}
                        </h2>

                        <p className="text-sm font-semibold text-gray-500 mt-3">
                            {director.title}
                        </p>

                        {intro.map((text, index) => (
                            <p key={index} className={paragraphClass}>
                                {text}
                            </p>
                        ))}

                        <button
                            type="button"
                            onClick={toggleStory}
                            aria-expanded={expanded}
                            aria-controls="director-story"
                            className="mt-6 text-sm font-semibold uppercase tracking-wider text-orange-500 hover:text-orange-600 transition-colors duration-300"
                        >
                            {expanded ? 'Hide full story' : 'Read Evans’s full story'}
                        </button>

                        <div className="flex flex-col sm:flex-row gap-4 mt-8">
                            <a
                                href={director.whatsapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                            >
                                Message Evans
                            </a>
                            <Link
                                to="/connect"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-white border border-gray-200 text-gray-900 font-semibold uppercase tracking-wider text-sm hover:border-orange-300 hover:text-orange-600 transition-colors duration-300"
                            >
                                Contact Card
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Full story: a single centred reading column below the portrait and intro */}
                <div
                    id="director-story"
                    className={expanded ? 'max-w-3xl mx-auto mt-12 md:mt-16 pt-2 border-t border-[#e8e0d0]' : 'hidden'}
                >
                    {story.map((section, sectionIndex) => (
                        <div key={sectionIndex}>
                            {section.heading && (
                                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-10 leading-tight">
                                    {section.heading}
                                </h3>
                            )}
                            {section.paragraphs.map((text, index) => (
                                <p key={index} className={paragraphClass}>
                                    {text}
                                </p>
                            ))}
                            {section.list && (
                                <>
                                    <p className={`${paragraphClass} font-semibold text-gray-900`}>
                                        {section.list.label}
                                    </p>
                                    <ul className="mt-3 space-y-2">
                                        {section.list.items.map((item, index) => (
                                            <li key={index} className="flex items-start gap-3 text-base md:text-lg text-gray-600">
                                                <span className="mt-2.5 w-2 h-2 rounded-full bg-orange-500 shrink-0" aria-hidden="true" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    {section.list.after.map((text, index) => (
                                        <p key={index} className={paragraphClass}>
                                            {text}
                                        </p>
                                    ))}
                                </>
                            )}
                        </div>
                    ))}

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-8">
                        <a
                            href={director.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                        >
                            Message Evans
                        </a>
                        <button
                            type="button"
                            onClick={toggleStory}
                            aria-expanded={expanded}
                            aria-controls="director-story"
                            className="text-sm font-semibold uppercase tracking-wider text-orange-500 hover:text-orange-600 transition-colors duration-300 sm:ml-4"
                        >
                            Show less
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ManagingDirector;
