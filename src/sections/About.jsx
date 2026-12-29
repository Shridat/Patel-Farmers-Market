import {
  Sprout,
  ShoppingBasket,
  HeartHandshake
} from "lucide-react";

import SectionHeading from "../components/SectionHeadings";

const features = [
  {
    icon: Sprout,
    title: "Fresh Produce",
    description:
      "Discover fresh fruits and vegetables for your everyday meals.",
  },
  {
    icon: ShoppingBasket,
    title: "Wide Variety",
    description:
      "Explore spices, grains and grocery essentials for different cuisines.",
  },
  {
    icon: HeartHandshake,
    title: "Local Community",
    description:
      "A neighborhood market serving families in Ontario, California.",
  },
];

const About = () => {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">

      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          subtitle="About Us"
          title="Rooted in Freshness. Connected to Community."
          description="Patel's Farmer Market brings together fresh produce, authentic ingredients and everyday grocery essentials for families in Ontario."
        />

        {/* Feature Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-forest/10 bg-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-leaf/10">

                  <Icon
                    size={28}
                    className="text-leaf"
                  />

                </div>

                <h3 className="font-heading text-2xl font-bold text-forest">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-relaxed text-ink/70">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default About;