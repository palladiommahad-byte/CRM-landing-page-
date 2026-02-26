'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        name: 'Bsic Plan',
        title: '1.049 MAD',
        price: '',
        period: '/3M',
        description: 'ccess to essential features',
        features: [
            'Access to essential features',
            'Limited usage',
            'Community support',
            'Free updates',
        ],
        buttonText: 'Get Started',
    },
    {
        name: 'Pro Plan',
        title: '3.419 MAD',
        originalPrice: '3.799 MAD',
        discount: '-10%',
        price: '22 MAD',
        period: '/1Y',
        description: 'Increased usage limits',
        features: [
            'Increased usage limits',
            'Priority support',
            'Access to premium features',
            'Regular exclusive updates',
        ],
        buttonText: 'Get Started',
        popular: true,
    },
    {
        name: 'Premium Plan',
        title: '5.524 MAD',
        originalPrice: '6.499 MAD',
        discount: '-15%',
        price: '199 MAD',
        period: '/2Y',
        description: 'Unlimited usage',
        features: [
            'Unlimited usage',
            'Advanced premium features',
            'Exclusive perks and resources',
            'Early access to new updates',
        ],
        buttonText: 'Get Started',
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 relative overflow-hidden bg-gray-50 flex flex-col items-center justify-center min-h-[800px]">
            {/* Large Background Text */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0 w-full text-center">
                <h2 className="text-[10rem] md:text-[20rem] font-semibold text-blue-600 leading-none tracking-tighter">
                    Pricing
                </h2>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 w-full mt-24 md:mt-48">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group relative h-full"
                        >
                            {/* Card Container */}
                            <div className={`h-full flex flex-col p-8 rounded-[2.5rem] backdrop-blur-xl border shadow-sm hover:shadow-xl transition-all duration-300 relative ${plan.popular ? 'bg-white/80 border-orange-500/50 ring-4 ring-orange-500/10' : 'bg-white/60 border-white/50'}`}>
                                {plan.popular && (
                                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
                                        Most Popular
                                    </div>
                                )}
                                {/* Header */}
                                <div className="mb-8">
                                    <p className="text-sm font-medium text-gray-500 mb-2">
                                        {plan.name}
                                    </p>
                                    <div className="flex flex-col">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-5xl font-bold text-blue-600 tracking-tight">
                                                {plan.title}
                                            </span>
                                            {plan.period && (
                                                <span className="text-2xl text-gray-400 font-medium">{plan.period}</span>
                                            )}
                                        </div>
                                        {/* @ts-ignore */}
                                        {plan.originalPrice && (
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-gray-400 line-through text-lg">
                                                    {/* @ts-ignore */}
                                                    {plan.originalPrice}
                                                </span>
                                                {/* @ts-ignore */}
                                                {plan.discount && (
                                                    <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-sm font-bold">
                                                        {/* @ts-ignore */}
                                                        {plan.discount}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="w-full h-px bg-gray-200 mb-8" />

                                {/* Features */}
                                <ul className="space-y-5 mb-8 flex-1">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                                                <Check className="w-3 h-3" strokeWidth={3} />
                                            </div>
                                            <span className="text-gray-600 text-sm font-medium">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Button */}
                                <button className="w-full py-4 px-6 rounded-full border-2 border-gray-900 text-gray-900 font-bold text-sm uppercase tracking-wide hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-300">
                                    {plan.buttonText}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
