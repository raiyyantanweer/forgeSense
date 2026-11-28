import React, { useState } from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Factory, 
  FileCheck2, 
  Database,
  Menu,
  X,
  Lock,
  UserCheck
} from 'lucide-react';
import forgesenseLogo from '../assets/forgesense-logo.png';

export default function LandingNavbar({ onOpenAuth, onLaunchApp, onScrollToCalculator }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy-900 border-b border-navy-800 text-white shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center cursor-pointer shrink-0" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img 
              src={forgesenseLogo} 
              alt="ForgeSense - Automated LCA & Environmental Compliance" 
              className="h-10 w-auto object-contain cursor-pointer transition-opacity hover:opacity-90" 
            />
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-xs font-semibold text-navy-200">
            <a href="#solutions" className="hover:text-emerald-400 transition">
              Solutions (BF-BOF & DRI)
            </a>

            <a href="#compliance" className="hover:text-emerald-400 transition">
              SEBI BRSR & Net-Zero 2070
            </a>

            <a href="#cbam-shield" className="hover:text-emerald-400 transition">
              EU CBAM Export Shield
            </a>

            <button 
              onClick={onScrollToCalculator}
              className="hover:text-emerald-400 transition flex items-center space-x-1"
            >
              <span>Carbon & Tariff Calculator</span>
            </button>

            <a href="#standards" className="hover:text-emerald-400 transition">
              Standards & CEA Database
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center space-x-4">
            <button
              onClick={() => onOpenAuth('signin')}
              className="text-xs font-bold text-navy-200 hover:text-white px-3 py-2 transition"
            >
              Sign In
            </button>

            <button
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-cta hover:bg-emerald-600 text-white shadow-card active:scale-95 transition"
            >
              <span>Sign Up / Request Access</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile hamburger */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => onOpenAuth('signin')}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-cta text-white"
            >
              Sign In
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-navy-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-navy-950 border-b border-navy-800 px-6 py-5 space-y-4 text-sm">
          <a href="#solutions" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold text-navy-100">
            Solutions (BF-BOF & DRI)
          </a>
          <a href="#compliance" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold text-navy-100">
            SEBI BRSR & Net-Zero 2070
          </a>
          <a href="#cbam-shield" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold text-navy-100">
            EU CBAM Export Shield
          </a>
          <a href="#standards" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-semibold text-navy-100">
            Standards & Certifications
          </a>
          <div className="pt-3 border-t border-navy-800 flex flex-col space-y-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('signin'); }}
              className="w-full py-2.5 bg-navy-800 text-white font-bold rounded-xl text-center text-xs"
            >
              Sign In
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('signup'); }}
              className="w-full py-3 bg-emerald-cta text-white font-bold rounded-xl text-center text-xs shadow-xs"
            >
              Sign Up / Request Access
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
