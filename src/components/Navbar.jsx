import { useState } from "react";
import { Menu, X, MapPin } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
    {name: "Home", href: "#home"},
    {name: "About Us", href: "#about"},
    {name: "Products", href: "#products" },
    {name: "Weekly Specials", href: "#specials" },
]

const Navbar = ()=>{
    const [isOpen, setIsOpen] = useState(false);
     return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur-md">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Logo/>
        
        {/* Desktop navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-leaf"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#visit"
          className="hidden items-center gap-2 rounded-full bg-forest px-6 py-3 font-medium text-white transition-colors hover:bg-leaf lg:flex"
        >
          <MapPin size={18} />
          Visit Us
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="p-2 text-forest lg:hidden"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Mobile navigation */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-forest/10 bg-cream px-6 pb-6 lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-4 py-3 font-medium hover:bg-forest/5"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#visit"
            onClick={() => setIsOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 font-medium text-white"
          >
            <MapPin size={18} />
            Visit Us
          </a>
        </div>
      )}

    </header>
  );
};
export default Navbar;