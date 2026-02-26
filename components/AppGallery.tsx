'use client';

import { motion } from 'framer-motion';


const screenshots = [
    {
        src: '/images/Products.png',
        alt: 'Products Overview',
        caption: 'Comprehensive Products Management',
    },
    {
        src: '/images/Tax Report.png',
        alt: 'Tax Reporting',
        caption: 'Automated Tax Reporting',
    },
    {
        src: '/images/Treasury.png',
        alt: 'Treasury Management',
        caption: 'Real-time Treasury Tracking',
    },
];

export default function AppGallery() {
    return (
        <section id="how-it-works" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl font-bold text-gray-900 mb-4"
                    >
                        See Inside the Platform
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto"
                    >
                        Experience the intuitive interface designed to help your team work
                        smarter and faster.
                    </motion.p>
                </div>

                <div className="relative">
                    {/* Decorative background elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-full blur-3xl -z-10 opacity-60" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                        {screenshots.map((shot, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                className={`relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 ${index === 1 ? 'md:-mt-16 z-10' : ''
                                    }`}
                            >
                                <div className="relative bg-gray-100">
                                    <img
                                        src={shot.src}
                                        alt={shot.alt}
                                        className="w-full h-auto block"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                        <p className="text-white font-medium text-lg">
                                            {shot.caption}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
