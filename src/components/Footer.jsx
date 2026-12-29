import { MapPin, Phone, Clock } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import Logo from "./Logo";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  //{ name: "Products", href: "#products" },
  //{ name: "Weekly Specials", href: "#specials" },
  { name: "Contact Us", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-6">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <Logo dark={true} />

            <p className="mt-6 max-w-sm leading-relaxed text-white/70">
              Your neighborhood destination for fresh
              fruits, vegetables, spices and everyday
              grocery essentials in Ontario, California.
            </p>
            <h3 className="mb-3 font-semibold text-white">
              Follow Us
            </h3>

            <a
              href="https://www.instagram.com/patelfarmersmarket/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:scale-110 hover:bg-harvest hover:text-forest"
            >
            <FaInstagram size={24} className="flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white transition-transform hover:scale-110"/>
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 transition-colors hover:text-harvest"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">
              Visit Our Store
            </h3>

            <ul className="space-y-5">

              <li className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="shrink-0 text-harvest"
                />

                <a
                  href="https://www.google.com/maps/search/?api=1&query=1701+S+Mountain+Ave+Ontario+CA+91762"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white"
                >
                  1701 S Mountain Ave,
                  <br />
                  Ontario, CA 91762
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone
                  size={20}
                  className="shrink-0 text-harvest"
                />

                <a
                  href="tel:+19094601616"
                  className="text-white/70 hover:text-white"
                >
                  (909) 460-1616
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Clock
                  size={20}
                  className="shrink-0 text-harvest"
                />

                <div className="text-white/70">
                  <p>Monday – Sunday</p>
                  <p>9:00 AM – 9:00 PM</p>
                </div>
              </li>

            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-white/20 pt-6 text-center text-sm text-white/60">
          &copy; {new Date().getFullYear()} Patel's Farmer Market.
          All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;