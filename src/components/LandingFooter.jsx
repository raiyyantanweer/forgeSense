import React from 'react';
import { 
  ShieldCheck, 
  FileCheck2, 
  MapPin, 
  Mail, 
  Phone, 
  ExternalLink,
  Building2
} from 'lucide-react';
import forgesenseLogo from '../assets/forgesense-logo.png';

export default function LandingFooter({ onLaunchApp, onOpenAuth }) {
  return (
    <footer className="bg-navy-950 text-white border-t border-navy-800 text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Grid: 5 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-navy-800">
          
          {/* Col 1: Brand & Indian Heavy Industry Mission (2 cols on large) */}
          <div className="lg:col-span-2 space-y-4">
            <img 
              src={forgesenseLogo} 
              alt="ForgeSense - Automated LCA & Environmental Compliance" 
              className="h-8 w-auto mb-4 object-contain" 
            />
            
            <p className="text-xs text-navy-400 leading-relaxed max-w-sm">
              The deterministic Life Cycle Assessment (LCA) and environmental compliance engine designed specifically for the Indian metallurgy, mining, and steel manufacturing sectors. Ensuring SEBI BRSR Core compliance and shielding export margins against EU CBAM border tariffs.
            </p>

            <div className="pt-2 space-y-1.5 text-xs text-navy-400">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Bandra-Kurla Complex (BKC), Mumbai • New Delhi • Jamshedpur</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>compliance@forgesense.in</span>
              </div>
            </div>
          </div>

          {/* Col 2: Solutions & Metallurgy Routes */}
          <div className="space-y-3 text-xs">
            <span className="font-bold text-white uppercase tracking-wider block">
              Solutions & Routes
            </span>
            <ul className="space-y-2 text-navy-400">
              <li>
                <a href="#solutions" className="hover:text-emerald-400 transition">
                  Indian BF-BOF Modeling
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-emerald-400 transition">
                  Sponge Iron (DRI) + EAF Scrap
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-emerald-400 transition">
                  Agro-Biocarbon Reductant
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-emerald-400 transition">
                  100% Slag Valorization (GGBS)
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-emerald-400 transition">
                  Green Hydrogen DRI (2070)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Compliance & Standards */}
          <div className="space-y-3 text-xs">
            <span className="font-bold text-white uppercase tracking-wider block">
              Compliance & Audit
            </span>
            <ul className="space-y-2 text-navy-400">
              <li>
                <a href="#compliance" className="hover:text-emerald-400 transition">
                  SEBI BRSR Core (Principle 6)
                </a>
              </li>
              <li>
                <a href="#cbam-shield" className="hover:text-emerald-400 transition">
                  EU CBAM Export Shield
                </a>
              </li>
              <li>
                <a href="#standards" className="hover:text-emerald-400 transition">
                  CEA India Grid Factors v19
                </a>
              </li>
              <li>
                <a href="#standards" className="hover:text-emerald-400 transition">
                  Ministry of Steel Green Mission
                </a>
              </li>
              <li>
                <a href="#standards" className="hover:text-emerald-400 transition">
                  ISO 14040/14044 Deterministic
                </a>
              </li>
              <li>
                <a href="#standards" className="hover:text-emerald-400 transition">
                  Type III EPD Declarations
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Platform Access & Security */}
          <div className="space-y-3 text-xs">
            <span className="font-bold text-white uppercase tracking-wider block">
              Enterprise Access
            </span>
            <ul className="space-y-2 text-navy-400">
              <li>
                <button 
                  onClick={() => onOpenAuth ? onOpenAuth('signin') : onLaunchApp()}
                  className="hover:text-emerald-400 transition"
                >
                  Sign In to Workspace
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenAuth ? onOpenAuth('signup') : onLaunchApp()}
                  className="hover:text-emerald-400 transition"
                >
                  Request Enterprise License
                </button>
              </li>
              <li>
                <span className="text-navy-500">100% Air-Gapped / On-Premise Available</span>
              </li>
              <li>
                <span className="text-navy-500">SHA-256 Audit Immutability</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-navy-500 gap-4">
          <p>
            © {new Date().getFullYear()} ForgeSense Technologies Private Limited. All rights reserved. Made for Indian Heavy Industry.
          </p>

          <div className="flex items-center space-x-6 text-navy-400">
            <span className="text-emerald-400 font-semibold">Zero Black-Box AI Guarantee</span>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security Assurance</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
