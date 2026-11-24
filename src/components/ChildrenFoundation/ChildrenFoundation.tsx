import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { HandHeartIcon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { foundationName } from '../../data/donations';

const foundationImage =
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1793470180/WhatsApp_Image_2026-10-29_at_20.08.20_4_yl6kez.jpg';

const ChildrenFoundation = () => {
    return (
        <section id="foundation" className="relative bg-[#f5f0e8] py-20 md:py-24 px-6 md:px-12 lg:px-20 z-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto">
                    <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                        Beyond Adventure, A Heart for Humanity ❤️
                    </span>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
                        {foundationName}
                    </h2>

                    <p className="text-lg text-gray-600 mt-5 leading-relaxed">
                        You don&rsquo;t just travel with Eyre; you help make a difference along the way.
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-sm mt-12 md:mt-16 p-8 md:p-12 lg:p-14">
                    <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14 items-center">
                        <div className="rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-full md:min-h-[24rem]">
                            <img
                                src={foundationImage}
                                alt="Children holding the Uganda flag beside an Eyre Gorilla Adventures safari vehicle"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div>
                            <span className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                                <HugeiconsIcon icon={HandHeartIcon} size={24} />
                            </span>

                            <div className="mt-6 space-y-5 text-lg text-gray-600 leading-relaxed">
                                <p>
                                    At Eyre Gorilla Adventures, we believe that travel should be about more than
                                    exploring new destinations, discovering wildlife and creating unforgettable
                                    memories. It should also be about making a positive difference in the lives
                                    of others.
                                </p>

                                <p>
                                    Through <span className="font-semibold text-gray-900">{foundationName}</span>,
                                    we are committed to supporting vulnerable children by contributing towards
                                    their education, essential needs and a brighter future.
                                </p>

                                <p>
                                    Every safari booked with Eyre gives us another opportunity to extend a helping
                                    hand and put a smile on a child&rsquo;s face. By choosing to travel with us,
                                    you become part of this journey of kindness and hope.
                                </p>

                                <p className="italic text-gray-800">
                                    &ldquo;Because the greatest adventures are not only about the places we visit,
                                    but also the lives we touch.&rdquo;
                                </p>
                            </div>

                            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                                <Link
                                    to="/donate#donation-accounts"
                                    className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    Support the Foundation
                                    <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                                </Link>
                                <Link
                                    to="/donate"
                                    className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-900 underline decoration-orange-500 decoration-2 underline-offset-8 hover:text-orange-600 transition-colors duration-300"
                                >
                                    Read more
                                    <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ChildrenFoundation;
