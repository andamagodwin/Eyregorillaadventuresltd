import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon } from '@hugeicons/core-free-icons';

const HowBookingWorksCTA = () => {
    return (
        <section className="relative bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20 z-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
                <div className="rounded-2xl bg-gray-900 text-white px-6 py-10 md:p-12 flex flex-col lg:flex-row lg:items-center gap-8">
                    <div className="flex-1">
                        <span className="text-orange-400 font-bold text-sm uppercase font-['Campuni']">How booking works</span>
                        <h2 className="text-2xl md:text-3xl font-bold mt-3 leading-tight">Six steps from first message to safari.</h2>
                        <p className="text-zinc-300 mt-3 leading-relaxed max-w-2xl">See how enquiries, permits, deposits and travel days fit together — before you send a message.</p>
                    </div>
                    <Link to="/how-booking-works" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors shrink-0">
                        How booking works
                        <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default HowBookingWorksCTA;
