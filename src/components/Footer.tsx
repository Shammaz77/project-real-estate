import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Linkedin, Twitter, Phone, Mail, MapPin, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-1">
              <span className="text-xl font-bold text-white">salaam</span>
              <span className="text-xl font-bold text-coral">.</span>
              <span className="text-xl font-bold text-white">dubai</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed font-light max-w-[260px]">
              Your trusted guide to the best businesses, services, and experiences across the UAE. Discover, connect, and grow.
            </p>
            <div>
              <p className="font-medium mb-3 text-sm">Follow Us On</p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-white/90 tracking-wide mb-4">Categories</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/listings/restaurants" className="text-sm text-white/50 hover:text-white transition-colors">
                  Restaurants & Cafes
                </Link>
              </li>
              <li>
                <Link to="/listings/healthcare" className="text-sm text-white/50 hover:text-white transition-colors">
                  Healthcare & Clinics
                </Link>
              </li>
              <li>
                <Link to="/listings/education" className="text-sm text-white/50 hover:text-white transition-colors">
                  Education & Schools
                </Link>
              </li>
              <li>
                <Link to="/listings/real-estate" className="text-sm text-white/50 hover:text-white transition-colors">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link to="/listings/beauty" className="text-sm text-white/50 hover:text-white transition-colors">
                  Beauty & Wellness
                </Link>
              </li>
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="text-sm font-semibold text-white/90 tracking-wide mb-4">
              Cities
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/city/dubai" className="text-sm text-white/50 hover:text-white transition-colors">
                  Dubai
                </Link>
              </li>
              <li>
                <Link to="/city/abu-dhabi" className="text-sm text-white/50 hover:text-white transition-colors">
                  Abu Dhabi
                </Link>
              </li>
              <li>
                <Link to="/city/sharjah" className="text-sm text-white/50 hover:text-white transition-colors">
                  Sharjah
                </Link>
              </li>
              <li>
                <Link to="/city/ajman" className="text-sm text-white/50 hover:text-white transition-colors">
                  Ajman
                </Link>
              </li>
              <li>
                <Link to="/city/ras-al-khaimah" className="text-sm text-white/50 hover:text-white transition-colors">
                  Ras Al Khaimah
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Company */}
          <div>
            <h4 className="text-sm font-semibold text-white/90 tracking-wide mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-white/50" />
                <span className="text-white/50 text-sm">+971 50 123 4567</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-white/50" />
                <span className="text-white/50 text-sm">hello@directory.ae</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-white/50" />
                <span className="text-white/50 text-sm">Dubai, UAE</span>
              </li>
            </ul>
            <div className="mt-6">
              <h5 className="text-sm font-semibold text-white/90 tracking-wide mb-3">Company</h5>
              <ul className="space-y-2">
                <li>
                  <Link to="/about" className="text-sm text-white/50 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-sm text-white/50 hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/advertise" className="text-sm text-white/50 hover:text-white transition-colors">
                    Advertise
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-white/40 text-sm">
              © 2026 Directory.ae. All rights reserved.
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm hover:bg-white/10 transition-colors">
            <Globe className="w-4 h-4" />
            English / عربي
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
