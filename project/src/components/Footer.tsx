import React from 'react';
import { Facebook, Instagram, Music } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-800 mt-16 sm:mt-20 lg:mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Address */}
          <div className="text-center">
            <h3 className="text-lg font-light text-[#bc9c22] mb-3 font-aprila">Adres</h3>
            <p className="text-sm text-gray-300 leading-relaxed font-breul">
              Boterbrug 13<br />
              2611 CJ Delft<br />
              Nederland
            </p>
          </div>

          {/* Phone */}
          <div className="text-center">
            <h3 className="text-lg font-light text-[#bc9c22] mb-3 font-aprila">Telefoon</h3>
            <p className="text-sm text-gray-300 leading-relaxed font-breul">
              <a href="tel:0158870079" className="hover:text-[#bc9c22] transition-colors">
                015 887 0079
              </a>
            </p>
          </div>

          {/* Email */}
          <div className="text-center">
            <h3 className="text-lg font-light text-[#bc9c22] mb-3 font-aprila">Email</h3>
            <p className="text-sm text-gray-300 leading-relaxed font-breul">
              <a href="mailto:Brasserie.Berns@gmail.com" className="hover:text-[#bc9c22] transition-colors break-all">
                Brasserie.Berns@gmail.com
              </a>
            </p>
          </div>

          {/* Opening Hours */}
          <div className="text-center">
            <h3 className="text-lg font-light text-[#bc9c22] mb-3 font-aprila">Openingstijden</h3>
            <p className="text-sm text-gray-300 leading-relaxed font-breul">
              Do - Zo: vanaf 11:00 uur geopend<br />
              Ma - Wo gesloten
            </p>
          </div>

          {/* Social Media */}
          <div className="text-center">
            <h3 className="text-lg font-light text-[#bc9c22] mb-3 font-aprila">Volg ons</h3>
            <div className="flex justify-center space-x-4">
              <a 
                href="https://www.facebook.com/share/16tAUA7Lff/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#bc9c22] transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://www.instagram.com/brasserie.berns?igsh=MTdvZjBnaWl4M3QxNA==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#bc9c22] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.tiktok.com/@berns.brasserie?_t=ZG-8ysDtLINl9l&_r=1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#bc9c22] transition-colors"
              >
                <Music size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-800 mb-6"></div>

        {/* Powered by Nomis Marketing */}
        <div className="text-center">
          <p className="text-xs text-gray-500 font-breul">
            Powered by{' '}
            <a 
              href="https://nomismarketing.nl/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#bc9c22] hover:text-white transition-colors underline"
            >
              Nomis Marketing
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;