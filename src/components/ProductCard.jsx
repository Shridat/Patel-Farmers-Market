import productImage from "../assets/product-img.png";

const ProductCard = ({ title, description, position }) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Product Image */}
      <div className="overflow-hidden">

        <div
          role="img"
          aria-label={title}
          className="aspect-square bg-no-repeat transition-transform duration-500 group-hover:scale-105"
          style={{
            backgroundImage: `url(${productImage})`,
            backgroundSize: "200% 200%",
            backgroundPosition: position,
          }}
        />

      </div>

      {/* Product Information */}
      <div className="p-6">

        <h3 className="font-heading text-2xl font-bold text-forest">
          {title}
        </h3>

        <p className="mt-3 leading-relaxed text-ink/70">
          {description}
        </p>

      </div>

    </article>
  );
};

export default ProductCard;