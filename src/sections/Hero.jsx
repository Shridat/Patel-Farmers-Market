import { MapPin } from "lucide-react";
import heroImage from '../assets/hero-img.png'

const Hero = () => {
  return (
    <section id="home" className="bg-cream">

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">

        {/* Left Section */}
        <div>
          <div className="mb-6 flex items-center gap-2 text-leaf">
            <MapPin size={18} />

            <span className="text-sm font-semibold uppercase tracking-widest">
              Ontario, California
            </span>
          </div>

          <h1 className="font-heading text-5xl font-bold leading-tight text-forest lg:text-6xl">
            Your neighborhood market.

            <span className="mt-2 block italic text-leaf">
              Fresh every day.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">
            Discover fresh produce, authentic spices and
            everyday grocery essentials at Patel's
            Farmer Market.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#about"
              className="rounded-full bg-forest px-7 py-4 font-semibold text-white transition-colors hover:bg-leaf"
            >
              About Us
            </a>

            <a
              href="#contact"
              className="rounded-full border border-forest px-7 py-4 font-semibold text-forest transition-colors hover:bg-forest/10"
            >
              Visit Our Store
            </a>

          </div>
        </div>

        {/* Right Section */}
        <div>
          <img
            src={heroImage}
            alt="Fresh fruits and vegetables"
            className="aspect-[5/4] w-full rounded-3xl object-cover shadow-lg"
            fetchPriority="high"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;