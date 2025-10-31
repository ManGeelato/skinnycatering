import { Facebook, Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">SkinnyChefs Catering</h3>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Delivering exceptional culinary experiences for your special events.
              Quality ingredients, creative presentation, and unforgettable flavors.
            </p>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xs sm:text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xs sm:text-sm">
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xs sm:text-sm">
                  Catering Services
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xs sm:text-sm">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Connect With Us</h3>
            <div className="space-y-3 mb-4">
              <a
                href="tel:+27123456789"
                className="flex items-center gap-2 text-gray-400 hover:text-red-600 transition-colors text-xs sm:text-sm"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                <span>+27 (0) 10 023 4680 / +27 (0) 63 066 8806</span>
              </a>
              <a
                href="mailto:theskinnychef01@gmail.com"
                className="flex items-center gap-2 text-gray-400 hover:text-red-600 transition-colors text-xs sm:text-sm"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                <span>theskinnychef01@gmail.com</span>
              </a>
            </div>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-400 hover:text-red-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-red-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-gray-400 text-xs sm:text-sm">
            © {new Date().getFullYear()} SkinnyChefs Catering. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
