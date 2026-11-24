import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { Calculator01Icon } from '@hugeicons/core-free-icons';

const EstimateCTA = () => {
    return (
        <section className="relative bg-[#0f0f0f] text-white py-12 md:py-16 px-6 md:px-12 lg:px-20 z-10">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
                <div className="flex-1">
                    <h2 className="text-2xl md:text-4xl font-bold leading-tight">
                        More than a safari. It&rsquo;s a connection.
                    </h2>
                    <p className="text-lg text-zinc-300 mt-4 leading-relaxed max-w-2xl">
                        Let us help you plan an authentic Uganda experience. From gorilla
                        trekking to cultural encounters, every journey with us is personal.
                    </p>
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
