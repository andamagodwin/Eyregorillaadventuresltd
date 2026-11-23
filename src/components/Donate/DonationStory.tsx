import type { ReactNode } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { FavouriteIcon, HandHeartIcon, WhatsappIcon } from '@hugeicons/core-free-icons';
import { foundationName } from '../../data/donations';

const initialFocus = [
    { label: 'School fees', text: 'Helping children from financially struggling families remain in school.' },
    { label: 'Scholastic materials', text: 'Supporting children with exercise books, pens, school bags, uniforms, and other essential learning materials.' },
    { label: 'Basic necessities', text: 'Helping meet essential needs that affect children’s well-being and ability to learn.' },
    { label: 'Encouragement and opportunity', text: 'Reminding children that their dreams matter and that their communities have not forgotten them.' },
    { label: 'Community support', text: 'As the initiative grows, extending assistance to vulnerable families and widows who need help with essential necessities.' },
];

const waysToHelp = [
    'Book a safari with Eyre and help us contribute through our planned booking-based commitment.',
    'Make a voluntary donation toward children’s education and essential needs.',
    'Sponsor a child’s school fees or scholastic materials, based on verified needs and costs.',
    'Partner with us as an individual, travel agent, company, or organization that believes in helping children access education.',
];

const photos = {
    communityChildren: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_1200/v1793470180/WhatsApp_Image_2026-10-31_at_21.04.21_o4ljpq.jpg',
    communityDance: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_1200/v1793470181/WhatsApp_Image_2026-10-29_at_20.08.20_5_ihtknv.jpg',
};

const StoryPhoto = ({ src, alt, className = '' }: { src: string; alt: string; className?: string }) => (
    <figure className="my-10 rounded-2xl overflow-hidden border border-[#e8e0d0] shadow-sm">
        <img src={src} alt={alt} loading="lazy" className={`w-full object-cover ${className}`} />
    </figure>
);

const H3 = ({ children }: { children: ReactNode }) => (
    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-16 leading-tight">{children}</h3>
);

const P = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
    <p className={`text-lg text-gray-700 mt-5 leading-relaxed ${className}`}>{children}</p>
);

const HeartList = ({ children }: { children: ReactNode }) => <ul className="mt-6 space-y-4">{children}</ul>;

const HeartItem = ({ children }: { children: ReactNode }) => (
    <li className="flex items-start gap-3 text-lg text-gray-700 leading-relaxed">
        <span className="mt-1.5 text-orange-500 shrink-0" aria-hidden="true">
            <HugeiconsIcon icon={FavouriteIcon} size={18} />
        </span>
        <span>{children}</span>
    </li>
);

type DonationStoryProps = {
    onDonate: () => void;
    whatsappLink: string;
};

const DonationStory = ({ onDonate, whatsappLink }: DonationStoryProps) => {
    return (
        <section id="donation-story" className="bg-[#f5f0e8] py-16 md:py-24 px-6 md:px-12 lg:px-20">
            <article className="max-w-3xl mx-auto">
                {/* Title */}
                <header className="text-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white border border-orange-100 px-4 py-1.5 text-sm font-semibold text-orange-600">
                        Helping Is Caring ❤️
                    </span>
                    <p className="text-orange-500 font-bold text-sm md:text-base uppercase mt-6 font-['Campuni']">
                        {foundationName}
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                        Every Journey Can Change a Child’s Future.
                    </h2>
                </header>

                {/* Our Story — Why We Started */}
                <H3>Our Story — Why We Started</H3>
                <P className="first-letter:float-left first-letter:text-6xl first-letter:font-bold first-letter:text-orange-500 first-letter:leading-[0.8] first-letter:mr-3 first-letter:mt-1">
                    Behind every beautiful destination, every mountain, every forest, and every wildlife adventure,
                    there are people whose stories deserve to be heard.
                </P>
                <P>
                    My name is Ahebwa Evans, the founder and Managing Director of Eyre Gorilla Adventures Ltd, a
                    Ugandan tour company built around sharing the beauty of Uganda and East Africa with travelers from
                    around the world.
                </P>
                <P>
                    I come from the Bwindi region, home to the mountain gorillas. Growing up connected to this part of
                    Uganda has helped me appreciate the beauty of nature, the importance of community, and the value of
                    the opportunities that can change a person’s life.
                </P>
                <P>
                    Through tourism, I want to do more than show people beautiful places. I want our work to create
                    opportunities and make a positive difference in the lives of people in the communities we visit.
                </P>
                <P className="font-semibold text-gray-900">That is why I want to establish {foundationName}.</P>
                <P>
                    The idea comes from a simple belief: every child deserves a chance to learn, grow, dream, and build
                    a better future, regardless of the circumstances in which they are born.
                </P>
                <P>
                    Unfortunately, some children face challenges that make their journey through school difficult. For
                    some families, paying school fees, buying books, finding school supplies, or providing basic
                    necessities can be a struggle. These difficulties can limit a child’s opportunities, even when that
                    child has the ability and determination to succeed.
                </P>
                <P>
                    Sometimes, a small act of kindness can make a big difference. Paying school fees can help a child
                    continue their education. Providing books and scholastic materials can help a child prepare for
                    class. Supporting a family with essential necessities can bring relief and give a child a better
                    chance to concentrate on learning.
                </P>
                <blockquote className="my-10 border-l-4 border-orange-500 pl-6">
                    <p className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug">
                        We may not be able to help every child at once, but we can begin with one child, one family, and
                        one act of kindness at a time.
                    </p>
                </blockquote>
                <P>
                    This is the spirit behind {foundationName}. We want to begin small, work with the resources
                    available to us, and grow together with people who believe that helping others is part of building
                    a better world.
                </P>
                <StoryPhoto
                    src={photos.communityChildren}
                    alt="Visitors meeting a group of children in a village community"
                    className="aspect-[3/2]"
                />

                {/* Why Children Need Our Support */}
                <H3>Why Children Need Our Support</H3>
                <P>
                    Education is more than going to school. It gives children knowledge, confidence, independence, and
                    the opportunity to make choices about their future.
                </P>
                <P>
                    When a child misses school because their family cannot afford the necessary fees or supplies, we
                    should not simply ask why the child is struggling. We should also ask ourselves what we can do to
                    help.
                </P>
                <P>
                    Children are the future of every community. Among them are tomorrow’s teachers, doctors,
                    architects, tour guides, conservationists, business owners, and community leaders.
                </P>
                <P className="font-semibold text-gray-900">
                    We believe that a child’s circumstances today should not determine the limits of their dreams
                    tomorrow.
                </P>
                <P>Through {foundationName}, our initial focus will be on:</P>
                <HeartList>
                    {initialFocus.map((item) => (
                        <HeartItem key={item.label}>
                            <strong className="text-gray-900">{item.label}:</strong> {item.text}
                        </HeartItem>
                    ))}
                </HeartList>
                <P>
                    We know that we cannot solve every challenge overnight. However, we believe that meaningful change
                    begins when people choose to care and take action.
                </P>

                {/* Travel With Us. Help Change a Life. */}
                <H3>Travel With Us. Help Change a Life.</H3>
                <P>
                    Imagine traveling to Uganda, experiencing the magic of mountain gorillas in Bwindi Impenetrable
                    National Park, watching elephants and lions in the savannah, enjoying the beauty of Uganda’s lakes,
                    or meeting the communities that make this country special.
                </P>
                <StoryPhoto
                    src={photos.communityDance}
                    alt="A visitor dancing with members of a local community during a cultural visit"
                    className="aspect-[4/3] object-[center_40%]"
                />
                <P className="font-semibold text-gray-900">
                    Now imagine that your journey also helps a child continue their education.
                </P>
                <P>At Eyre Gorilla Adventures, we want to connect meaningful travel with meaningful giving.</P>
                <P>
                    When you book a safari with us, you are not only choosing an opportunity to explore Uganda and East
                    Africa. You are also giving us an opportunity to contribute to a cause that matters.
                </P>
                <P>
                    Our proposed commitment is to set aside US$100 from each confirmed safari booking to support
                    children’s school fees and essential needs, subject to the resources available for each booking and
                    the programme’s ability to deliver that support responsibly.
                </P>
                <P>
                    As our company grows, we hope to support more children, welcome more contributors, and build lasting
                    relationships with schools, families, and community partners.
                </P>
                <P>
                    We also welcome travelers who would like to contribute separately to the initiative, whether or not
                    they are booking a safari with us.
                </P>
                <P>You can choose to:</P>
                <HeartList>
                    {waysToHelp.map((text) => (
                        <HeartItem key={text}>{text}</HeartItem>
                    ))}
                </HeartList>
                <P>
                    You do not have to be wealthy to make a difference. Every contribution matters when it reaches a
                    child who genuinely needs support.
                </P>
                <P className="font-semibold text-gray-900">
                    Come to Uganda for the adventure. Join us in making a difference that lasts beyond your journey.
                </P>

                {/* A Message to Our Future Donors and Partners */}
                <H3>A Message to Our Future Donors and Partners</H3>
                <P>
                    To every traveler, friend, well-wisher, and potential partner reading our story: we invite you to
                    become part of this journey.
                </P>
                <P>
                    You may be thousands of miles away from the child you help. You may never meet that child in
                    person. But your kindness could help provide school fees, books, a uniform, or another essential
                    item that makes it possible for them to continue learning.
                </P>
                <P>
                    We understand that trust matters when it comes to charitable giving. That is why we want this
                    initiative to grow with honesty, accountability, and care.
                </P>
                <P>
                    Our intention is to identify genuine needs, work with appropriate local contacts, keep records of
                    contributions and expenditure, and provide updates on the support delivered. Where appropriate and
                    with the necessary consent, we hope to share stories of progress while protecting children’s privacy
                    and dignity.
                </P>
                <P>
                    We do not promise to change every life at once. We promise to start with a genuine desire to help,
                    do what our resources allow, and work toward building something that can make a lasting difference.
                </P>
                <P>
                    If you believe that every child deserves an opportunity, we would be grateful to have you walk this
                    journey with us.
                </P>
                <P>
                    A donation is one way to help. Booking a safari is another. Sharing our mission with someone who may
                    be able to contribute is another.
                </P>
                <p className="text-2xl md:text-3xl font-bold text-orange-500 mt-10 leading-snug">
                    Together, we can turn compassion into action.
                </p>
            </article>

            {/* Vision, Mission, Motto */}
            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mt-16 md:mt-20">
                <div className="rounded-2xl bg-white border border-[#e8e0d0] p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 font-['Campuni']">Our Vision</p>
                    <p className="text-gray-700 mt-4 leading-relaxed">
                        A future where children from vulnerable families have better access to education, essential
                        necessities, and opportunities to pursue their dreams.
                    </p>
                </div>
                <div className="rounded-2xl bg-white border border-[#e8e0d0] p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 font-['Campuni']">Our Mission</p>
                    <p className="text-gray-700 mt-4 leading-relaxed">
                        To support children’s education and essential needs through responsible giving, meaningful
                        partnerships, and the opportunities created by tourism, while encouraging travelers and
                        well-wishers to contribute to positive change in local communities.
                    </p>
                </div>
                <div className="rounded-2xl bg-[#0f0f0f] text-white p-8 flex flex-col">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 font-['Campuni']">Our Motto</p>
                    <p className="text-2xl font-bold mt-4 leading-snug">
                        Helping Is Caring.
                        <span className="block text-orange-400">Every Child Deserves a Chance.</span>
                    </p>
                </div>
            </div>

            {/* Be Part of the Change */}
            <div className="max-w-5xl mx-auto mt-6 rounded-3xl bg-orange-500 text-white p-8 md:p-12 text-center">
                <h3 className="text-2xl md:text-4xl font-bold leading-tight">Be Part of the Change</h3>
                <p className="text-lg text-orange-50 mt-4 max-w-2xl mx-auto leading-relaxed">
                    Would you like to help a child, sponsor school materials, partner with us, or explore Uganda while
                    contributing to a meaningful cause?
                </p>
                <p className="text-lg font-semibold mt-3">We would love to hear from you.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                    <button
                        type="button"
                        onClick={onDonate}
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-white text-orange-600 hover:bg-orange-50 font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                    >
                        <HugeiconsIcon icon={HandHeartIcon} size={18} />
                        Donate Now
                    </button>
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-white/60 text-white hover:bg-white/10 font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                    >
                        <HugeiconsIcon icon={WhatsappIcon} size={18} />
                        WhatsApp Us
                    </a>
                </div>
                <p className="text-sm text-orange-100 mt-8">
                    {foundationName} — an initiative we are building through Eyre Gorilla Adventures Ltd.
                </p>
            </div>

            <div className="max-w-3xl mx-auto text-center mt-12">
                <p className="text-lg text-gray-700 leading-relaxed">
                    Your journey can become part of a child’s journey toward a brighter future.
                </p>
                <p className="text-xl font-bold text-gray-900 mt-2">
                    Together, let us make helping a child part of the adventure. ❤️
                </p>
            </div>
        </section>
    );
};

export default DonationStory;
