import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, WhatsappIcon } from '@hugeicons/core-free-icons';

const whatWeDoExperiences = [
    'Mountain gorilla trekking and habituation experiences.',
    'Chimpanzee tracking and forest adventures.',
    'Wildlife safaris and game drives.',
    'Birdwatching and nature experiences.',
    'Boat cruises and scenic excursions.',
    'Cultural encounters and community experiences.',
    'Hiking, adventure tours and private transfers.',
    'Carefully selected accommodation and personalised safari arrangements.',
];

const coreValues = [
    {
        number: '01',
        title: 'Passion for Discovery',
        description:
            'We are passionate about Africa’s wildlife, landscapes, cultures and people. This passion inspires us to create journeys that go beyond ordinary sightseeing.',
    },
    {
        number: '02',
        title: 'Professionalism',
        description:
            'We value good communication, careful planning, reliability and attention to detail. We strive to make every stage of the travel experience organised and professional.',
    },
    {
        number: '03',
        title: 'Personalised Experiences',
        description:
            'We recognise that every traveller is different. We listen to individual interests and preferences before developing experiences that reflect what each guest wants.',
    },
    {
        number: '04',
        title: 'Integrity and Trust',
        description:
            'We believe that honest communication and transparency are essential to building lasting relationships. We aim to provide clear information and realistic expectations throughout the planning process.',
    },
    {
        number: '05',
        title: 'Responsible Tourism',
        description:
            'We encourage respectful wildlife encounters, responsible travel practices and positive engagement with the communities and natural environments we visit.',
    },
    {
        number: '06',
        title: 'Continuous Growth',
        description:
            'We believe in learning, improving and building meaningful relationships within the tourism industry so that we can continue offering better travel experiences.',
    },
];

const whyEyrePoints = [
    {
        title: 'Personalised Safari Planning',
        description:
            'We do not believe in forcing every traveller into the same itinerary. We develop journeys around your interests, travel dates, preferred destinations, accommodation choices and budget.',
    },
    {
        title: 'Local Knowledge and Connections',
        description:
            'As a Ugandan company, we understand the destinations, landscapes and travel experiences that make this region special. We work with trusted local tourism professionals and service providers to help organise your journey.',
    },
    {
        title: 'Flexible Travel Experiences',
        description:
            'Whether you are looking for luxury, mid-range or budget-conscious travel, we help explore suitable options without losing sight of the experiences that matter most to you.',
    },
    {
        title: 'Professional Guiding Arrangements',
        description:
            'We work with professional guides licensed by the Uganda Tourism Board and trusted tourism partners to help provide knowledgeable guidance and support during your safari.',
    },
    {
        title: 'Attention to Detail',
        description:
            'From permit arrangements and accommodation to transport and activity planning, we pay attention to the details that help make a safari run smoothly.',
    },
    {
        title: 'A Personal Approach',
        description:
            'We value communication before, during and after the planning process. We want our guests to feel informed, comfortable and confident about their journey.',
    },
];

const destinationCountries = [
    {
        name: 'UGANDA – THE PEARL OF AFRICA',
        description:
            'Uganda offers an incredible variety of experiences, from mountain gorilla trekking and chimpanzee tracking to wildlife safaris, birdwatching, mountain adventures and cultural encounters.',
        places: [
            'Bwindi Impenetrable National Park',
            'Mgahinga Gorilla National Park',
            'Queen Elizabeth National Park',
            'Murchison Falls National Park',
            'Kibale Forest National Park',
            'Lake Mburo National Park',
            'Kidepo Valley National Park',
            'Ziwa Rhino Sanctuary',
            'Lake Bunyonyi',
            'Mabamba Swamp',
        ],
    },
    {
        name: 'RWANDA – THE LAND OF A THOUSAND HILLS',
        description:
            'Rwanda offers beautiful rolling landscapes, remarkable conservation experiences and rich cultural heritage.',
        places: [
            'Volcanoes National Park',
            'Akagera National Park',
            'Nyungwe National Park',
            'Lake Kivu',
            'Kigali and its cultural attractions',
        ],
    },
    {
        name: 'TANZANIA – THE LAND OF GREAT WILDERNESS',
        description:
            'Tanzania is renowned for its magnificent wildlife landscapes, iconic national parks and extraordinary natural scenery.',
        places: [
            'Serengeti National Park',
            'Ngorongoro Conservation Area',
            'Tarangire National Park',
            'Lake Manyara National Park',
            'Mount Kilimanjaro',
            'Zanzibar',
        ],
    },
];

const conservationPractices = [
    'Respect wildlife and maintain the required viewing distances.',
    'Follow instructions from park authorities and professional guides.',
    'Avoid littering and damaging natural habitats.',
    'Respect local cultures, traditions and community values.',
    'Support responsible local tourism services.',
    'Follow conservation guidelines during wildlife encounters.',
];

const commitments = [
    'Listening to your travel expectations.',
    'Providing clear and helpful travel information.',
    'Developing personalised safari itineraries.',
    'Helping coordinate reliable travel arrangements.',
    'Working with trusted tourism professionals.',
    'Encouraging responsible and respectful travel.',
    'Supporting you throughout the planning process.',
];

const AboutPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="bg-white min-h-screen">
            {/* 1. Dark Hero Header */}
            <section className="relative bg-[#0f0f0f] pt-32 lg:pt-40 pb-16 lg:pb-24 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        About Eyre Gorilla Adventures Ltd
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 leading-tight max-w-4xl">
                        Uncovering Hidden Gems
                    </h1>
                    <p className="text-lg md:text-2xl text-orange-300 font-medium mt-4">
                        Discover Africa. Experience Nature. Create Lasting Memories.
                    </p>
                    <p className="text-base md:text-lg text-zinc-300 mt-4 max-w-3xl leading-relaxed">
                        Based in Uganda, the Pearl of Africa, Eyre Gorilla Adventures Ltd is a licensed tour and travel company specialising in personalised safari experiences across Uganda, Rwanda and Tanzania.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-8">
                        <Link
                            to="/estimate"
                            className="px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                        >
                            Estimate Cost
                        </Link>
                        <Link
                            to="/#contact"
                            className="px-8 py-3.5 rounded-full border border-white/30 text-white font-semibold uppercase tracking-wider text-sm hover:bg-white/10 transition-colors"
                        >
                            Start an Enquiry
                        </Link>
                        <Link
                            to="/"
                            className="px-7 py-3.5 rounded-full border border-white/15 text-zinc-300 font-semibold uppercase tracking-wider text-sm hover:bg-white/10 transition-colors"
                        >
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. Intro & Photo Collage */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    <div className="lg:col-span-6 space-y-5 text-base md:text-lg text-gray-600 leading-relaxed">
                        <p>
                            At Eyre Gorilla Adventures Ltd, we believe that travelling is more than visiting new places. It is about discovering extraordinary landscapes, connecting with nature, experiencing different cultures and creating memories that remain with you long after your journey ends.
                        </p>
                        <p>
                            Based in Uganda, the Pearl of Africa, Eyre Gorilla Adventures Ltd is a licensed tour and travel company specialising in personalised safari experiences across Uganda, Rwanda and Tanzania.
                        </p>
                        <p>
                            From unforgettable mountain gorilla encounters in the forests of Bwindi to exciting wildlife safaris across the African savannah, we help travellers discover the natural beauty, wildlife and cultural richness of East Africa.
                        </p>
                        <p className="font-medium text-gray-800">
                            Our approach is simple: every traveller deserves a journey thoughtfully planned around their interests, expectations, comfort and budget.
                        </p>
                        <p>
                            Whether you are dreaming of a luxury safari, a romantic honeymoon, a family holiday, a photography expedition or an adventurous wildlife experience, we are here to help you discover Africa in a meaningful way.
                        </p>
                    </div>

                    {/* Photo Collage */}
                    <div className="lg:col-span-6 relative h-[480px] sm:h-[560px] lg:h-[620px] w-full">
                        <div className="absolute left-0 top-0 w-[58%] h-[75%] overflow-hidden rounded-3xl shadow-2xl">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293870/eyre_gorilla/images/culture.jpg"
                                alt="Ugandan Culture"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute right-0 top-0 w-[38%] h-[36%] overflow-hidden rounded-3xl shadow-xl">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293925/eyre_gorilla/images/image2.jpg"
                                alt="Wildlife"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute right-0 top-[40%] w-[38%] h-[32%] overflow-hidden rounded-3xl shadow-xl">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293844/eyre_gorilla/images/adventure.jpg"
                                alt="Adventure Safari"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute left-[5%] bottom-0 w-[42%] h-[30%] overflow-hidden rounded-3xl shadow-xl border-4 border-white">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293924/eyre_gorilla/images/image1.jpg"
                                alt="Chimpanzee"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute right-0 bottom-0 w-[55%] h-[26%] overflow-hidden rounded-3xl shadow-xl border-4 border-white">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293926/eyre_gorilla/images/image4.jpg"
                                alt="Safari Experience"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Who We Are & Our Story */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-zinc-50 border-y border-gray-100">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-10">
                    {/* Who We Are */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-8 md:p-10 space-y-4">
                        <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            Who We Are
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Personalised East African Safari Specialists
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Eyre Gorilla Adventures Ltd is a Ugandan tour and travel company built around a passion for tourism, wildlife conservation, cultural discovery and meaningful travel experiences.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            We specialise in organising personalised safaris for individuals, couples, families and groups seeking to explore East Africa. Our services bring together destination planning, accommodation arrangements, safari transportation, wildlife activities, professional guiding services and personalised travel support.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            We understand that every traveller has different expectations. Some seek luxury and exclusivity, others value comfort and flexibility, while some simply want an authentic adventure within their budget. That is why we take time to understand what each traveller wants before developing an itinerary.
                        </p>
                        <p className="text-gray-700 font-medium leading-relaxed">
                            We are proud to share the beauty of Uganda and East Africa with visitors from around the world, helping them experience destinations beyond the ordinary.
                        </p>
                    </div>

                    {/* Our Story */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-8 md:p-10 space-y-4">
                        <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            Our Story
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                            A Passion That Became a Purpose
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Eyre Gorilla Adventures Ltd was founded in March 2026 by Ahebwa Evans, with a vision of building a tourism company that shares the extraordinary natural and cultural experiences of Uganda and East Africa with the world.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            The idea was born from a passion for tourism, nature, wildlife and the opportunity to showcase the beauty of Uganda to international travellers. What began as an entrepreneurial step following university has grown into a commitment to developing a professional safari company with a clear identity, purpose and long-term vision.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Coming from a country blessed with remarkable wildlife, beautiful landscapes, diverse cultures and some of the world&rsquo;s most extraordinary natural attractions, we believe there is so much more to discover beyond the familiar destinations &mdash; from the ancient rainforests of Bwindi to the open savannahs of Queen Elizabeth National Park and the shores of Lake Victoria.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Eyre was established with the belief that a safari should be personal, memorable and carefully organised. Today, we continue building the company through professional service, trusted tourism partnerships, local knowledge and a commitment to giving every traveller a meaningful experience.
                        </p>
                        <p className="text-gray-700 font-medium leading-relaxed">
                            Our journey is still growing, but our ambition remains clear: to become a trusted name in African travel while contributing positively to the destinations and communities that make our experiences possible.
                        </p>
                    </div>
                </div>

                {/* Mission & Vision */}
                <div className="max-w-7xl mx-auto mt-8 grid md:grid-cols-2 gap-8">
                    <div className="rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-10 space-y-3">
                        <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            Our Mission
                        </span>
                        <p className="text-lg md:text-xl text-zinc-100 leading-relaxed">
                            To create memorable and personalised African travel experiences by connecting travellers with the natural beauty, wildlife, cultures and communities of East Africa through professional service, responsible tourism and carefully organised journeys.
                        </p>
                    </div>
                    <div className="rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-10 space-y-3">
                        <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            Our Vision
                        </span>
                        <p className="text-lg md:text-xl text-zinc-100 leading-relaxed">
                            To become a recognised and trusted African safari company, known internationally for exceptional travel experiences, responsible tourism practices, meaningful partnerships and a genuine passion for showcasing the beauty of East Africa.
                        </p>
                    </div>
                </div>
            </section>

            {/* 4. Our Core Values */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Our Core Values
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            What Guides Every Journey
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-3 leading-relaxed">
                            The way we work is guided by values that shape our relationships with travellers, partners, local communities and the natural environment.
                        </p>
                    </div>

                    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {coreValues.map((val) => (
                            <div
                                key={val.number}
                                className="rounded-3xl bg-zinc-50 border border-gray-200/80 p-7 space-y-3"
                            >
                                <span className="inline-flex items-center justify-center rounded-full bg-orange-500/10 text-orange-600 font-bold text-xs px-3 py-1">
                                    {val.number}
                                </span>
                                <h3 className="text-xl font-bold text-gray-900">{val.title}</h3>
                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                    {val.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Why Travel With Eyre? */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#f8f5f0] border-y border-[#ece5d8]">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl">
                        <span className="text-orange-600 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Why Travel With Eyre?
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            More Than a Tour. A Journey Carefully Planned Around You.
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-3 leading-relaxed">
                            Choosing the right safari company can make a significant difference to your travel experience. At Eyre Gorilla Adventures Ltd, we focus on understanding what matters to you and bringing the important details of your journey together.
                        </p>
                    </div>

                    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyEyrePoints.map((point) => (
                            <div
                                key={point.title}
                                className="rounded-3xl bg-white border border-[#eae2d4] p-7 space-y-2.5"
                            >
                                <h3 className="text-lg font-bold text-gray-900">{point.title}</h3>
                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                    {point.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Our Destinations & What We Do (kept as requested) */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-16">
                    {/* Our Destinations */}
                    <div>
                        <div className="text-center max-w-3xl mx-auto">
                            <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                                Our Destinations
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                                Three Countries. Countless Experiences.
                            </h2>
                            <p className="text-base md:text-lg text-gray-600 mt-3 leading-relaxed">
                                East Africa is home to some of the continent&rsquo;s most remarkable wildlife destinations, landscapes and cultural experiences. Through our safari arrangements, travellers can explore three extraordinary countries.
                            </p>
                        </div>

                        <div className="mt-10 grid lg:grid-cols-3 gap-6">
                            {destinationCountries.map((country) => (
                                <div
                                    key={country.name}
                                    className="rounded-3xl bg-zinc-50 border border-gray-200 p-7 space-y-4 flex flex-col"
                                >
                                    <h3 className="text-lg font-bold text-gray-900">{country.name}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {country.description}
                                    </p>
                                    <ul className="space-y-2 text-sm text-gray-700 pt-1">
                                        {country.places.map((place) => (
                                            <li key={place} className="flex items-start gap-2.5">
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                                                <span>{place}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <p className="mt-6 text-center text-gray-600">
                            Whether you choose one country or combine several destinations, we help coordinate an itinerary that brings your travel interests together.
                        </p>
                    </div>

                    {/* What We Do — Preserved exactly as requested */}
                    <div className="bg-zinc-50 rounded-3xl p-8 md:p-10 border border-gray-200 space-y-4">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">What We Do</h2>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            We specialise in tailor-made safari and travel experiences across Uganda, Rwanda and Tanzania.
                        </p>
                        <p className="text-base md:text-lg font-medium text-gray-800">
                            Our experiences include:
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-3 text-base text-gray-600">
                            {whatWeDoExperiences.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                                    <span className="leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed pt-1">
                            Whether you are planning a private luxury safari, a comfortable mid-range holiday or a journey designed around a particular interest, we work to create an experience that reflects your expectations, travel style and budget.
                        </p>
                    </div>
                </div>
            </section>

            {/* 7. Our Team and Partners + The Founder */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-zinc-50 border-y border-gray-100">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-10">
                    <div className="rounded-3xl bg-white border border-gray-200 p-8 md:p-10 space-y-4">
                        <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            Our Team and Partners
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                            People Behind the Experiences
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            A memorable safari depends on the people who plan, organise and bring each experience to life.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            At Eyre Gorilla Adventures Ltd, we value the contribution of professional guides, local tourism partners, accommodation providers, transport providers and other service professionals who help make our journeys possible.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            We work with trusted service providers and tourism professionals who understand the destinations and experiences we organise. Our approach is built around collaboration, local knowledge, communication and a shared commitment to providing travellers with memorable experiences.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-white border border-gray-200 p-8 md:p-10 space-y-4">
                        <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            The Founder
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Ahebwa Evans
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Eyre Gorilla Adventures Ltd was founded by Ahebwa Evans, whose interests in tourism, architecture, nature and cultural discovery helped inspire the establishment of the company.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            With a background in tour and travel, hotel management, construction and design, and architecture, he brings together an interest in travel experiences, planning and the built and natural environments.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            His vision is to develop Eyre into a trusted African travel brand that showcases the beauty of East Africa while creating opportunities for meaningful connections between travellers, nature and local communities.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            As the company grows, the focus remains on building a professional team and strong partnerships that support the long-term vision of Eyre Gorilla Adventures Ltd.
                        </p>
                    </div>
                </div>
            </section>

            {/* 8. Responsible Tourism, Eyre Children Foundation & Our Commitment */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto space-y-10">
                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Responsible Tourism and Conservation */}
                        <div className="rounded-3xl bg-zinc-50 border border-gray-200 p-8 md:p-10 space-y-4">
                            <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                Responsible Tourism &amp; Conservation
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                                Protecting the Places That Make Our Journeys Possible
                            </h2>
                            <p className="text-gray-600 leading-relaxed">
                                The natural beauty of East Africa is one of its greatest treasures. Its forests, wildlife, lakes, mountains and diverse ecosystems deserve care and protection. We promote responsible travel practices by encouraging our guests to:
                            </p>
                            <ul className="space-y-2.5 text-sm md:text-base text-gray-700">
                                {conservationPractices.map((item) => (
                                    <li key={item} className="flex items-start gap-2.5">
                                        <HugeiconsIcon
                                            icon={CheckmarkCircle02Icon}
                                            size={18}
                                            className="text-orange-500 shrink-0 mt-0.5"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm md:text-base text-gray-600 leading-relaxed pt-1">
                                We recognise that conservation is a shared responsibility involving tourism professionals, wildlife authorities, communities and visitors.
                            </p>
                        </div>

                        {/* Eyre Children Foundation */}
                        <div className="rounded-3xl bg-orange-50 border border-orange-100 p-8 md:p-10 flex flex-col justify-between space-y-5">
                            <div className="space-y-4">
                                <span className="text-orange-600 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                    Eyre Children Foundation
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                                    Beyond Adventure, A Heart for Humanity
                                </h2>
                                <p className="text-gray-700 leading-relaxed">
                                    At Eyre Gorilla Adventures Ltd, we believe that the impact of travel can extend beyond the destinations we visit. Our vision includes supporting meaningful initiatives that create opportunities for vulnerable children and contribute positively to local communities.
                                </p>
                                <p className="text-gray-700 leading-relaxed">
                                    Through the Eyre Children Foundation, we aspire to support children&rsquo;s education, essential needs and opportunities for a brighter future. We believe that every child deserves the opportunity to learn, grow and pursue their dreams, regardless of their circumstances.
                                </p>
                                <p className="text-gray-700 leading-relaxed">
                                    The foundation reflects an important part of the values behind Eyre: that success should not only be measured by the journeys we organise, but also by the positive difference we hope to make in people&rsquo;s lives.
                                </p>
                                <p className="font-bold text-gray-900">
                                    Beyond Adventure, A Heart for Humanity.
                                </p>
                            </div>
                            <div>
                                <Link
                                    to="/donate"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors"
                                >
                                    Support Eyre Children Foundation
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Our Commitment to You */}
                    <div className="rounded-3xl bg-zinc-50 border border-gray-200 p-8 md:p-10">
                        <div className="grid lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-5 space-y-3">
                                <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                    Our Commitment to You
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                                    A Well-Planned Journey You Can Trust
                                </h2>
                                <p className="text-gray-600 leading-relaxed">
                                    When you choose Eyre Gorilla Adventures Ltd, you are choosing a company that values your travel interests, your time and the importance of a well-planned journey. We understand that travelling to Africa may be a once-in-a-lifetime dream for many people, and we want to help make that dream rewarding and memorable.
                                </p>
                            </div>
                            <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-3 text-sm md:text-base text-gray-700">
                                {commitments.map((item) => (
                                    <li key={item} className="flex items-start gap-2.5">
                                        <HugeiconsIcon
                                            icon={CheckmarkCircle02Icon}
                                            size={18}
                                            className="text-orange-500 shrink-0 mt-0.5"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. Closing CTA Banner */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#0f0f0f] text-white">
                <div className="max-w-4xl mx-auto text-center space-y-5">
                    <span className="text-orange-400 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        Let&rsquo;s Discover Africa Together
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                        Your African Adventure Starts Here
                    </h2>
                    <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                        Whether you are dreaming of encountering mountain gorillas in the rainforest, watching elephants cross the savannah, photographing rare birds or discovering the cultures of East Africa, we would love to help you plan your journey.
                    </p>
                    <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                        Tell us about your travel interests, preferred dates and the experiences you would like to enjoy. Together, we can create an itinerary that reflects your expectations and makes the most of your time in Africa.
                    </p>
                    <div className="pt-2">
                        <p className="text-xl font-bold text-white">Eyre Gorilla Adventures Ltd</p>
                        <p className="text-sm font-semibold uppercase tracking-wider text-orange-400 mt-1">
                            Uncovering Hidden Gems
                        </p>
                    </div>
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            to="/#contact"
                            className="px-9 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                        >
                            Let&rsquo;s Start Your Journey Together
                        </Link>
                        <a
                            href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20plan%20an%20East%20African%20safari."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                        >
                            <HugeiconsIcon icon={WhatsappIcon} size={18} />
                            WhatsApp Us
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AboutPage;
