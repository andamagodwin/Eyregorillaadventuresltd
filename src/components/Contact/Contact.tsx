import { useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        travelers: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            // EmailJS credentials from environment variables
            const result = await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    phone: formData.phone,
                    tour_interest: formData.subject,
                    travelers: formData.travelers,
                    message: formData.message,
                    to_email: 'info@eyregorillaadventuresltd.com',
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
            );

            void result;
            setSubmitStatus('success');

            // Reset form
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                travelers: '',
                message: ''
            });

            // Clear success message after 5 seconds
            setTimeout(() => {
                setSubmitStatus('idle');
            }, 5000);
        } catch (error) {
            void error;
            setSubmitStatus('error');

            // Clear error message after 5 seconds
            setTimeout(() => {
                setSubmitStatus('idle');
            }, 5000);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="relative bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20 z-10">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-orange-500 font-bold text-sm md:text-base uppercase mb-4 inline-block font-['Campuni']">
                        Get In Touch
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
                        Contact Us
                    </h2>
                    <div className="mt-6 max-w-3xl mx-auto space-y-4 text-lg text-gray-600 leading-relaxed">
                        <p className="font-semibold text-gray-900">
                            Every great adventure begins with a conversation.
                        </p>
                        <p>
                            Whether you're dreaming of meeting mountain gorillas in Bwindi,
                            exploring Uganda's national parks, discovering local cultures or
                            planning a tailor-made safari across East Africa, we're here to help.
                        </p>
                        <p>
                            At Eyre Gorilla Adventures, we take time to understand your interests,
                            answer your questions and create an experience that matches your expectations.
                        </p>
                        <p>
                            Get in touch with our team today. We'd love to hear from you and help
                            turn your travel dreams into unforgettable memories.
                        </p>
                        <p className="font-semibold text-gray-900">
                            Your adventure starts with a simple conversation.
                        </p>
                    </div>
                    <div className="mt-7">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors duration-300"
                        >
                            Read More &mdash; Booking Process &amp; FAQs
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Information */}
                    <div className="lg:col-span-1 space-y-8">
                        <div>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-4">Contact Details</h3>
                            <div className="space-y-4 selectable">
                                <div>
                                    <p className="text-sm text-black">Tel: +256 770 615 882</p>
                                    <p className="text-sm text-black">WhatsApp: +256 750 537 127</p>
                                    <a
                                        href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20plan%20a%20safari."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white text-sm font-semibold transition-colors duration-300"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12.031 0C5.385 0 0 5.383 0 12.029c0 2.124.551 4.198 1.597 6.014l-1.685 6.16 6.302-1.654a11.967 11.967 0 005.817 1.503c6.645 0 12.033-5.383 12.033-12.029C24.064 5.383 18.675 0 12.031 0zm0 21.821c-1.801 0-3.565-.484-5.1-1.395l-.365-.216-3.793.996 1.014-3.698-.238-.378A9.773 9.773 0 012.24 12.029c0-5.4 4.394-9.794 9.791-9.794 5.401 0 9.795 4.394 9.795 9.794 0 5.4-4.394 9.792-9.795 9.792zm4.84-6.621c-.266-.134-1.572-.777-1.815-.866-.244-.09-.42-.134-.598.134-.176.267-.687.865-.842 1.042-.155.178-.311.2-.577.067a7.24 7.24 0 01-2.126-1.309 8.01 8.01 0 01-1.474-1.834c-.156-.267-.017-.412.115-.545.118-.119.266-.312.399-.467.133-.156.177-.267.266-.445.088-.178.044-.334-.022-.467-.067-.134-.598-1.444-.82-1.978-.216-.523-.435-.452-.598-.461-.155-.008-.332-.01-.51-.01-.177 0-.465.067-.709.333-.244.267-.932.912-.932 2.224 0 1.313.954 2.58 1.087 2.758.133.178 1.88 2.872 4.553 4.026.637.275 1.133.439 1.52.562.639.204 1.22.175 1.678.106.516-.078 1.572-.642 1.794-1.263.221-.621.221-1.155.155-1.263-.066-.108-.243-.175-.509-.308z" />
                                        </svg>
                                        Chat on WhatsApp
                                    </a>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Email</p>
                                    <a href="mailto:info@eyregorillaadventuresltd.com" className="text-gray-900 hover:text-orange-600 transition-colors break-all">
                                        info@eyregorillaadventuresltd.com
                                    </a>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Location</p>
                                    <p className="text-gray-900">P.O BOX 203725</p>
                                    <p className="text-gray-900">Kampala GPO, Uganda</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-4">Follow Us</h3>
                            <div className="flex gap-3">
                                <a href="https://www.facebook.com/share/1FK9hLGhQV/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 hover:bg-gray-900 rounded flex items-center justify-center transition-colors group">
                                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </a>
                                <a href="https://www.instagram.com/eyre_gorilla_adventures_ltd" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 hover:bg-gray-900 rounded flex items-center justify-center transition-colors group">
                                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Visual Enhancement */}
                        <div className="pt-2 grid grid-cols-2 gap-4">
                            <div className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                <img
                                    src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293954/eyre_gorilla/images/tour-car-5.jpg"
                                    alt="Safari tour vehicle in Uganda"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-32 md:h-40 object-cover hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                <img
                                    src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293953/eyre_gorilla/images/tour-car-4.jpg"
                                    alt="Safari 4x4 vehicle ready for game drive"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-32 md:h-40 object-cover hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="col-span-2 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                <img
                                    src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293956/eyre_gorilla/images/tour-car.jpg"
                                    alt="Professional safari vehicle fleet"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-40 md:h-48 object-cover object-center hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Name */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Phone */}
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                    />
                                </div>

                                {/* Subject */}
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                                        Tour Interest
                                    </label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                    >
                                        <option value="">Select a tour</option>
                                        <option value="gorilla-trekking">Gorilla Trekking</option>
                                        <option value="wildlife-safari">Wildlife Safari</option>
                                        <option value="bird-watching">Bird Watching</option>
                                        <option value="custom-tour">Custom Tour</option>
                                        <option value="general-inquiry">General Inquiry</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Number of Travellers */}
                                <div>
                                    <label htmlFor="travelers" className="block text-sm font-medium text-gray-700 mb-2">
                                        Number of Travellers
                                    </label>
                                    <input
                                        type="number"
                                        id="travelers"
                                        name="travelers"
                                        value={formData.travelers}
                                        onChange={handleChange}
                                        min={1}
                                        placeholder="e.g. 2"
                                        className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                    />
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`px-8 py-3 bg-orange-500 text-white font-medium rounded transition-colors ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-orange-600'
                                        }`}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>

                                {/* Success Message */}
                                {submitStatus === 'success' && (
                                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded text-green-800 text-sm">
                                        Thank you for your message! We'll get back to you soon.
                                    </div>
                                )}

                                {/* Error Message */}
                                {submitStatus === 'error' && (
                                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded text-red-800 text-sm">
                                        Sorry, something went wrong. Please try again or contact us directly at info@eyregorillaadventuresltd.com
                                    </div>
                                )}
                            </div>
                        </form>
                        <p className="mt-6 text-sm text-gray-500">
                            New here?{' '}
                            <Link to="/how-booking-works" className="font-semibold text-orange-600 hover:text-orange-700 underline underline-offset-2">
                                See how booking works
                            </Link>{' '}
                            before you send your enquiry.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
