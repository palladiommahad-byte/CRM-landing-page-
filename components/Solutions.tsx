'use client';

import { motion } from 'framer-motion';
import {
    BarChart3,
    Users,
    MessageSquare,
    Shield,
    Zap,
    Globe,
} from 'lucide-react';

const solutions = [
    {
        icon: BarChart3,
        title: 'Advanced Analytics',
        description:
            'Gain deep insights into your business performance with real-time data and customizable reports.',
        gradient: 'from-blue-500 to-cyan-400',
        shadowColor: 'shadow-blue-500/50',
    },
    {
        icon: Users,
        title: 'Contact Management',
        description:
            'Keep all your customer data organized in one place for easy access and better relationship management.',
        gradient: 'from-indigo-500 to-blue-500',
        shadowColor: 'shadow-indigo-500/50',
    },
    {
        icon: MessageSquare,
        title: 'Unified Communication',
        description:
            'Connect with customers across multiple channels including email, chat, and social media from a single inbox.',
        gradient: 'from-purple-500 to-pink-500',
        shadowColor: 'shadow-purple-500/50',
    },
    {
        icon: Shield,
        title: 'Enterprise Security',
        description:
            'Bank-grade security protocols to ensure your data is always protected and compliant with regulations.',
        gradient: 'from-green-500 to-emerald-400',
        shadowColor: 'shadow-green-500/50',
    },
    {
        icon: Zap,
        title: 'Workflow Automation',
        description:
            'Automate repetitive tasks to save time and reduce errors, allowing your team to focus on what matters.',
        gradient: 'from-orange-500 to-yellow-400',
        shadowColor: 'shadow-orange-500/50',
    },
    {
        icon: Globe,
        title: 'Global Accessibility',
        description:
            'Access your CRM from anywhere in the world, on any device, with our cloud-based infrastructure.',
        gradient: 'from-rose-500 to-pink-500',
        shadowColor: 'shadow-rose-500/50',
    },
];

export default function Solutions() {
    return (
        <section id="solutions" className="relative py-20 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl font-bold text-gray-900 mb-4"
                    >
                        Powerful Solutions for Your Business
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto"
                    >
                        Everything you need to manage your customer relationships and grow your
                        business in one powerful platform.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {solutions.map((solution, index) => (
                        <motion.div
                            key={solution.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group relative bg-white/70 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20"
                        >
                            {/* Subtle gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="relative z-10">
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:${solution.shadowColor} group-hover:shadow-xl transition-all duration-300`}
                                >
                                    <solution.icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                                </motion.div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {solution.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
