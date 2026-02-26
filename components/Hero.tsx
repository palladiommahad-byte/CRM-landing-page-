'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
  PenSquare,
  Settings,
  Calendar,
  MessageCircle,
  ArrowRight,
  Circle,
} from 'lucide-react';

export default function Hero() {
  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  };

  const features = [
    { icon: PenSquare, label: 'Create', color: 'bg-gray-100' },
    { icon: Settings, label: 'Manage', color: 'bg-orange-100' },
    { icon: Calendar, label: 'Schedule', color: 'bg-blue-100' },
    { icon: MessageCircle, label: 'Chat', color: 'bg-green-100' },
  ];

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-6 mb-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className={`${feature.color} p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow`}
                >
                  <feature.icon className="w-5 h-5 text-gray-700" />
                </div>
                <span className="text-xs text-gray-600 font-medium">
                  {feature.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <motion.div
              animate={floatingAnimation}
              className="absolute -left-20 top-0 bg-blue-100 rounded-xl p-3 shadow-lg hidden lg:block"
            >
              <Circle className="w-6 h-6 text-blue-600 fill-blue-600" />
            </motion.div>

            <motion.div
              animate={{
                y: [0, -15, 0],
                transition: {
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              className="absolute -right-16 top-10 bg-orange-100 rounded-full p-3 shadow-lg hidden lg:block"
            >
              <div className="w-6 h-6 text-orange-600 font-bold flex items-center justify-center text-xl">
                ✱
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight max-w-4xl">
              The Ultimate CRM for Your Business Growth
            </h1>

            <motion.div
              animate={{
                y: [0, 10, 0],
                transition: {
                  duration: 3.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              className="absolute -left-32 bottom-0 bg-yellow-100 rounded-lg p-3 shadow-lg hidden lg:block"
            >
              <Calendar className="w-6 h-6 text-yellow-600" />
            </motion.div>

            <motion.div
              animate={{
                y: [0, 12, 0],
                transition: {
                  duration: 3.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              className="absolute -right-24 -bottom-10 hidden lg:block"
            >
              <ArrowRight className="w-8 h-8 text-blue-600" strokeWidth={2.5} />
            </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl"
          >
            Save time, streamline operations, and deliver exceptional customer
            experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-10 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Start Free Trial
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-sm text-gray-400 mt-4"
          >
            No account required to get started
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 max-w-6xl mx-auto"
        >
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 bg-gray-50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-white px-4 py-1 rounded-md text-xs text-gray-500 border border-gray-200">
                  crm-app.com
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white p-1">
              <div className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200 relative group">
                <img
                  src="/images/Dahsboard.png"
                  alt="Dashboard Preview"
                  className="w-full h-auto"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.classList.add('fallback-active');
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 hidden group-[.fallback-active]:flex">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <Calendar className="w-10 h-10 text-blue-600" />
                  </div>
                  <p className="text-gray-400 text-sm font-medium">
                    Image not found: /images/Dahsboard.png
                  </p>
                  <p className="text-gray-300 text-xs mt-1">1200 x 800</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-20 text-center"
        >
          <p className="text-sm text-gray-400 mb-8 tracking-wide uppercase">
            Trusted by 1000&apos;s of Companies
          </p>

          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40 grayscale">
            <div className="text-2xl font-bold text-gray-600">Shopify</div>
            <div className="text-2xl font-bold text-gray-600">Dropbox</div>
            <div className="text-2xl font-bold text-gray-600">HubSpot</div>
            <div className="text-2xl font-bold text-gray-600">Slack</div>
            <div className="text-2xl font-bold text-gray-600">Notion</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
