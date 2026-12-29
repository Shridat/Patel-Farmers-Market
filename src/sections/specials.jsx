import { CalendarDays, Phone } from "lucide-react";
import SectionHeading from "../components/SectionHeadings";

import fruits from "../assets/seasonal-fruits.png";
import produce from "../assets/fresh-produce.png";
import pantry from "../assets/pantry-essentials.png";

const specials = [
  {
    id: 1,
    name: "Seasonal Fruits",
    description: "Discover delicious seasonal fruits and everyday favorites.",
    image: fruits,
  },
  {
    id: 2,
    name: "Fresh Produce",
    description: "Explore fresh vegetables and ingredients for your daily meals.",
    image: produce,
  },
  {
    id: 3,
    name: "Pantry Essentials",
    description: "Stock your kitchen with rice, lentils, grains and spices.",
    image: pantry,
  },
];

const Specials = () => {
  return (
    <section id="specials" className="bg-forest py-20 lg:py-24">

      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <SectionHeading
          subtitle="Weekly Specials"
          title="Fresh Finds. Great Value."
          description="Explore seasonal favorites and discover our latest in-store offers."
          dark={true}
        />

        {/* Specials Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {specials.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              {/* Product Image */}
              <div className="relative overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

              </div>

              {/* Product Information */}
              <div className="p-6">

                <h3 className="font-heading text-2xl font-bold text-forest">
                  {item.name}
                </h3>

                <p className="mt-3 leading-relaxed text-ink/70">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-forest/10 pt-4 text-leaf">

                  <CalendarDays size={18} />

                  <span className="text-sm font-medium">
                    Ask about current offers
                  </span>

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">

          <p className="mb-5 text-white/75">
            Contact our store to learn about this week's latest offers.
          </p>

          <a
            href="tel:+19094601616"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-harvest px-8 py-4 font-semibold text-ink transition-all duration-300 hover:scale-105 hover:bg-yellow-400"
          >
            <Phone size={20} />
            Discover This Week's Offers
          </a>

        </div>

      </div>

    </section>
  );
};

export default Specials;