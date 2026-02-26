'use client';

import { motion } from 'framer-motion';
import {
    Cloud,
    Cpu,
    LineChart,
    Users,
    Database,
    Smartphone,
    Server,
    HardDrive,
    Zap,
} from 'lucide-react';

const Card = ({
    children,
    className = '',
}: {
    children: React.ReactNode;
    className?: string;
}) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden ${className}`}
    >
        {children}
    </motion.div>
);

const AnimatedBeam = ({ delay = 0 }: { delay?: number }) => (
    <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
            scaleX: [0, 1, 0],
            opacity: [0, 1, 0],
            x: ['0%', '100%'],
        }}
        transition={{
            duration: 2,
            repeat: Infinity,
            delay: delay,
            ease: 'easeInOut',
        }}
        className="h-0.5 w-full bg-gradient-to-r from-transparent via-blue-400 to-transparent absolute top-1/2 left-0 -translate-y-1/2"
    />
);

export default function FeaturesGrid() {
    return (
        <section id="services" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl font-bold text-gray-900 mb-4"
                    >
                        Everything you need in one platform
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto"
                    >
                        Scalable, secure, and smart solutions tailored for your business growth.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[600px]">
                    {/* Cloud Infrastructure - Tall Card */}
                    <Card className="flex flex-col justify-between md:row-span-2">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                Cloud Infrastructure
                            </h3>
                            <p className="text-gray-600">
                                Scalable and secure cloud solutions tailored for your business
                                growth.
                            </p>
                        </div>
                        <div className="relative mt-8 flex-1 flex flex-col items-center justify-center gap-6 min-h-[300px]">
                            <div className="absolute inset-0 flex items-center justify-center opacity-10">
                                <div className="w-64 h-64 border border-blue-200 rounded-full animate-[spin_10s_linear_infinite]" />
                                <div className="w-48 h-48 border border-blue-300 rounded-full absolute animate-[spin_8s_linear_infinite_reverse]" />
                            </div>

                            <div className="relative z-10 w-full flex justify-between px-4">
                                <div className="flex flex-col gap-12">
                                    <div className="bg-blue-50 p-2 rounded-lg text-blue-600 text-xs font-medium flex items-center gap-1 shadow-sm">
                                        <Cloud className="w-3 h-3" /> Private
                                    </div>
                                    <div className="bg-green-50 p-2 rounded-lg text-green-600 text-xs font-medium flex items-center gap-1 shadow-sm">
                                        <Smartphone className="w-3 h-3" /> Mobile
                                    </div>
                                    <div className="bg-purple-50 p-2 rounded-lg text-purple-600 text-xs font-medium flex items-center gap-1 shadow-sm">
                                        <Database className="w-3 h-3" /> Storage
                                    </div>
                                </div>

                                <div className="flex flex-col justify-center items-center z-20">
                                    <motion.div
                                        animate={{ boxShadow: ["0 0 0px rgba(59, 130, 246, 0)", "0 0 20px rgba(59, 130, 246, 0.3)", "0 0 0px rgba(59, 130, 246, 0)"] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="bg-blue-600 p-4 rounded-xl shadow-xl text-white mb-4"
                                    >
                                        <Cloud className="w-8 h-8" />
                                    </motion.div>
                                    <div className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow border border-gray-100">
                                        Core Cloud
                                    </div>
                                </div>

                                <div className="flex flex-col gap-12">
                                    <div className="bg-orange-50 p-2 rounded-lg text-orange-600 text-xs font-medium flex items-center gap-1 shadow-sm">
                                        <Globe className="w-3 h-3" /> Public
                                    </div>
                                    <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600 text-xs font-medium flex items-center gap-1 shadow-sm">
                                        <Server className="w-3 h-3" /> Server
                                    </div>
                                    <div className="bg-pink-50 p-2 rounded-lg text-pink-600 text-xs font-medium flex items-center gap-1 shadow-sm">
                                        <Database className="w-3 h-3" /> DB
                                    </div>
                                </div>
                            </div>

                            {/* Connecting Lines (Simplified for CSS) */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-blue-200" style={{ strokeWidth: 1.5 }}>
                                <path d="M60,80 C100,80 100,150 150,150" fill="none" />
                                <path d="M60,150 C100,150 100,150 150,150" fill="none" />
                                <path d="M60,220 C100,220 100,150 150,150" fill="none" />

                                <path d="M300,80 C260,80 260,150 210,150" fill="none" />
                                <path d="M300,150 C260,150 260,150 210,150" fill="none" />
                                <path d="M300,220 C260,220 260,150 210,150" fill="none" />
                            </svg>

                        </div>
                    </Card>

                    {/* Smart Automation */}
                    <Card className="flex flex-col justify-between md:h-[288px]">
                        <div className="relative h-full flex flex-col">
                            <div className="absolute top-0 right-0 p-2 bg-blue-50 rounded-lg">
                                <Cpu className="w-5 h-5 text-blue-600" />
                            </div>
                            <div className="flex-1 flex items-center justify-center relative mb-4">
                                <div className="w-full h-1 bg-gray-100 rounded-full relative overflow-hidden">
                                    <motion.div
                                        animate={{ x: ["-100%", "100%"] }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                        className="w-1/3 h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                                    />
                                </div>
                                <div className="absolute bg-white p-2 rounded-lg border border-gray-200 shadow-sm z-10">
                                    <span className="text-xs font-bold text-gray-700">Processing...</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    Smart Automation
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Automate routine tasks to boost efficiency and reduce costs.
                                </p>
                            </div>
                        </div>
                    </Card>

                    {/* Team Collaboration - Tall Card */}
                    <Card className="flex flex-col justify-between md:row-span-2 md:col-start-3">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                Team Collaboration
                            </h3>
                            <p className="text-gray-600">
                                Enhance productivity with seamless communication across your entire organization.
                            </p>
                        </div>
                        <div className="relative mt-8 flex-1 flex flex-col items-center justify-center">
                            {/* Central Hub */}
                            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer z-20">
                                <Users className="w-8 h-8 text-white" />
                            </div>

                            {/* Orbiting Avatars */}
                            {[0, 1, 2, 3, 4].map((i) => (
                                <motion.div
                                    key={i}
                                    className="absolute"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
                                    style={{ width: '100%', height: '100%' }}
                                >
                                    <div
                                        className="absolute bg-white p-1 rounded-full shadow-md border border-gray-100"
                                        style={{
                                            top: '50%',
                                            left: '50%',
                                            transform: `rotate(${i * 72}deg) translate(${100 + (i % 2) * 20}px) rotate(-${i * 72}deg)`
                                        }}
                                    >
                                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${i === 0 ? 'from-blue-100 to-blue-200' :
                                            i === 1 ? 'from-purple-100 to-purple-200' :
                                                i === 2 ? 'from-green-100 to-green-200' :
                                                    i === 3 ? 'from-yellow-100 to-yellow-200' :
                                                        'from-pink-100 to-pink-200'
                                            }`} />
                                    </div>
                                </motion.div>
                            ))}

                            {/* Connecting Lines */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-gray-200 opacity-50">
                                <line x1="50%" y1="50%" x2="20%" y2="20%" />
                                <line x1="50%" y1="50%" x2="80%" y2="20%" />
                                <line x1="50%" y1="50%" x2="80%" y2="80%" />
                                <line x1="50%" y1="50%" x2="20%" y2="80%" />
                                <line x1="50%" y1="50%" x2="50%" y2="90%" />
                            </svg>
                        </div>
                    </Card>

                    {/* Advanced Analytics */}
                    <Card className="flex flex-col justify-between md:h-[288px] md:col-start-2 overflow-visible">
                        <div className="relative h-full flex flex-col justify-end">
                            <div className="absolute top-0 right-[-10px] md:right-[-20px] w-32 bg-white p-3 rounded-xl shadow-lg border border-gray-100 z-10 animate-bounce">
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    <span className="text-xs font-bold text-gray-700">+16% Growth</span>
                                </div>
                                <div className="h-1 bg-gray-100 rounded-full w-full overflow-hidden">
                                    <div className="h-full bg-green-500 w-[70%]" />
                                </div>
                            </div>

                            <div className="mb-4 flex-1 flex items-center justify-center">
                                <div className="w-full h-32 relative">
                                    <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none">
                                        <motion.path
                                            d="M0,50 L20,40 L40,45 L60,20 L80,25 L100,5"
                                            fill="none"
                                            stroke="#3B82F6"
                                            strokeWidth="2"
                                            initial={{ pathLength: 0 }}
                                            whileInView={{ pathLength: 1 }}
                                            transition={{ duration: 2, ease: "easeInOut" }}
                                        />
                                        <motion.path
                                            d="M0,50 L20,40 L40,45 L60,20 L80,25 L100,5 V50 H0 Z"
                                            fill="url(#gradient)"
                                            opacity="0.2"
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 0.2 }}
                                            transition={{ duration: 1, delay: 1 }}
                                        />
                                        <defs>
                                            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                                <stop offset="0%" stopColor="#3B82F6" />
                                                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    Advanced Analytics
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    Gain actionable insights with real-time data analysis.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}

function Globe(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <line x1="2" x2="22" y1="12" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    )
}
