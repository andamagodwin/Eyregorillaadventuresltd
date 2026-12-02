import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { Calculator01Icon } from '@hugeicons/core-free-icons';

const EstimateCTA = () => {
    return (
        <section className="relative bg-[#0f0f0f] text-white py-12 md:py-16 px-6 md:px-12 lg:px-20 z-10">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
                <div className="flex-1">
                    <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                        Plan Your African Safari with Confidence
                    </h2>
                    <div className="mt-4 space-y-3 text-base md:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                        <p>
                            Every great adventure begins with a plan. At Eyre Gorilla Adventures Ltd, we make it easier to explore Africa by helping you understand the cost of your dream safari.
                        </p>
                        <p>
                            From the breathtaking gorilla forests of Uganda and Rwanda to the magnificent wildlife landscapes of Tanzania, we bring you closer to unforgettable African experiences.
                        </p>
                        <p>
                            Whether you&rsquo;re interested in gorilla trekking, wildlife safaris, chimpanzee tracking, cultural encounters, scenic adventures or exploring multiple destinations, use our safari price estimator to explore your travel options and get an idea of your expected costs.
                        </p>
                        <p className="font-semibold text-orange-300">
                            Your journey, your interests, your budget &mdash; thoughtfully planned around you.
                        </p>
                        <p>
                            Start estimating your safari cost today. Our team will be happy to help you turn your travel plans into an unforgettable experience.
                        </p>
                    </div>
                </div>
                <div className="shrink-0">
                    <Link
                        to="/estimate"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                    >
                        <HugeiconsIcon icon={Calculator01Icon} size={18} />
                        Estimate Your Safari Cost
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default EstimateCTA;
