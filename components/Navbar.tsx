'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Database } from 'lucide-react';
import AuthModal from '@/components/AuthModal';

export default function Navbar() {
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
  const [authMode, setAuthMode] = React.useState<'signin' | 'signup'>('signin');

  const openAuthModal = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">CRM</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link
                href="#solutions"
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                Solutions
              </Link>
              <Link
                href="#services"
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                Services
              </Link>
              <Link
                href="#how-it-works"
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                How it works
              </Link>
              <Link
                href="#testimonials"
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                Testimonials
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                className="text-gray-700 hover:text-gray-900"
                onClick={() => openAuthModal('signin')}
              >
                Log In
              </Button>
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6"
                onClick={() => openAuthModal('signup')}
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultMode={authMode}
      />
    </>
  );
}
