const teamMembers = [
    {
        initials: 'AE',
        name: 'Ahebwa Evans',
        role: 'Managing Director',
        bio: "Leads Eyre Gorilla Adventures, setting the standard for every trip and making sure each safari is planned and delivered with care.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787423074/WhatsApp_Image_2026-08-22_at_20.31.18_opox3y.jpg',
    },
    {
        initials: 'NT',
        name: 'Namanya Travis',
        role: 'Lawyer',
        bio: "Oversees contracts, licensing and legal compliance, keeping every booking and partnership on solid ground.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787577883/WhatsApp_Image_2026-08-24_at_16.24.01_thiubw.jpg',
    },
    {
        initials: 'MB',
        name: 'Matej Benko',
        role: 'Photographer',
        bio: "Captures the wildlife, landscapes and moments that make each safari special, from gorilla encounters to golden-hour game drives.",
        handle: 'eye_angle_lens',
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787578097/WhatsApp_Image_2026-08-24_at_16.25.31_p2hydo.jpg',
    },
    {
        initials: 'LB',
        name: 'Liam Botha',
        role: 'Wildlife Photographer',
        bio: "Photographs Africa's wildlife in its natural setting, capturing the animals and landscapes you will meet on safari.",
        handle: 'liambotha_wildlife',
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,c_thumb,g_face,w_300,h_300,z_0.6/v1793562327/WhatsApp_Image_2026-10-29_at_20.04.44_1_baxc8p.jpg',
    },
    {
        initials: 'BD',
        name: 'Betty Davis',
        role: 'Operations',
        bio: "Coordinates vehicles, guides and lodge bookings behind the scenes so each day of your itinerary runs on time.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787578690/WhatsApp_Image_2026-08-24_at_16.36.37_xrxhvm.jpg',
    },
    {
        initials: 'OE',
        name: 'Owomuhangi Elina',
        role: 'Guest Relations',
        bio: "Your first point of contact, answering questions and helping you shape a safari that fits your interests and budget.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787581334/WhatsApp_Image_2026-08-24_at_17.19.34_x8cfsc.jpg',
    },
    {
        initials: 'AD',
        name: 'Abeho Danis',
        role: 'Guest Relations',
        bio: "Stays in touch before, during and after your trip, making sure every request and detail is taken care of.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787578602/WhatsApp_Image_2026-08-24_at_16.35.49_rzeqtp.jpg',
    },
    {
        initials: 'NS',
        name: 'Nayebare Stacie',
        role: 'Company Doctor',
        bio: "Looks after the health and wellbeing of our guests and team, and gives medical advice to help you stay healthy before and during your safari.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787579448/WhatsApp_Image_2026-08-24_at_16.40.27_w3by1h.jpg',
    },
    {
        initials: 'AA',
        name: 'Alfred Abasa',
        role: 'Driver-Guide',
        bio: "Drives you safely across Uganda's parks while sharing knowledge of the wildlife, landscapes and local culture.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787578312/WhatsApp_Image_2026-08-24_at_16.31.27_vmheci.jpg',
    },
    {
        initials: 'NO',
        name: 'Nasasira Orick',
        role: 'Driver-Guide',
        bio: "Pairs careful driving with a sharp eye for game, helping you spot animals and get the most from every game drive.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787580482/WhatsApp_Image_2026-08-24_at_17.05.37_2_wcbpvz.jpg',
    },
    {
        initials: 'NJ',
        name: 'Ngabirano Jasper',
        role: 'Driver-Guide',
        bio: "Handles the long journeys between parks and doubles as your guide, explaining what you see at every stop.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787581129/WhatsApp_Image_2026-08-24_at_17.07.30_qdke7f.jpg',
    },
    {
        initials: 'HA',
        name: 'Habasa Anthony',
        role: 'Driver',
        bio: "Gets you to every destination and airport transfer safely and comfortably, with a well-kept vehicle ready each morning.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787581952/WhatsApp_Image_2026-08-24_at_17.31.23_ipfyti.jpg',
    },
    {
        initials: 'AK',
        name: 'Akankwasa Kevin',
        role: 'Field Guide',
        bio: "Accompanies you on walks, treks and activities in the parks, explaining the wildlife, plants and habitats you encounter.",
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1787580146/WhatsApp_Image_2026-08-24_at_17.01.38_zu7kwv.jpg',
    },
    {
        initials: 'AP',
        name: 'Agaba Paul',
        role: 'Safari Guide',
        bio: "Guides you through Uganda's parks and forests, pointing out wildlife and sharing the stories behind each place you visit.",
        handle: 'paul_theguide',
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,c_thumb,g_face,w_300,h_300,z_0.6/v1793562326/WhatsApp_Image_2026-10-29_at_20.05.10_lp1zer.jpg',
    },
    {
        initials: 'MI',
        name: 'Muhumuza Innocent',
        role: 'Local Tour Guide',
        bio: "A local tour guide who shares his knowledge of the area's birds, wildlife and culture with every guest.",
        handle: 'mabambatrips',
        photo: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795464703/WhatsApp_Image_2026-11-23_at_21.16.28_kijafq.jpg',
    },
];

const Team = () => {
    return (
        <section id="team" className="relative bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20 z-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                        Meet The Team
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
                        The People Behind Your Safari
                    </h2>
                    <div className="mt-6 max-w-3xl mx-auto space-y-4 text-lg text-gray-600 leading-relaxed">
                        <p className="font-semibold text-gray-900">
                            Behind every memorable journey is a passionate team committed to making it special.
                        </p>
                        <p>
                            At Eyre Gorilla Adventures, our team brings together local knowledge,
                            experience, dedication and a shared love for wildlife, nature and cultural discovery.
                        </p>
                        <p>
                            From planning your safari to guiding you through Africa's incredible destinations,
                            every member plays an important role in creating smooth, personal and unforgettable experiences.
                        </p>
                        <p>
                            We are more than a team; we are the people who turn your travel dreams into lasting memories.
                        </p>
                        <p className="font-bold text-gray-900 uppercase tracking-wide font-['Campuni']">
                            One Team. One Passion. Countless Adventures.
                        </p>
                    </div>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="border border-black rounded-2xl p-6 text-center">
                            {member.photo ? (
                                <img
                                    src={member.photo}
                                    alt={member.name}
                                    loading="lazy"
                                    className="w-20 h-20 rounded-full object-cover mx-auto"
                                />
                            ) : (
                                <div className="w-20 h-20 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xl font-bold mx-auto font-['Campuni']">
                                    {member.initials}
                                </div>
                            )}
                            <h3 className="text-base font-bold text-gray-900 mt-4 font-['Campuni']">
                                {member.name}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                {member.role}
                            </p>
                            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                                {member.bio}
                            </p>
                            {member.handle && (
                                <a
                                    href={`https://www.instagram.com/${member.handle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block text-sm font-semibold text-orange-500 hover:text-orange-600 mt-3"
                                >
                                    @{member.handle}
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
