import SectionHeading from "../components/SectionHeadings";
import ProductCard from "../components/ProductCard";
import { products } from "../data/product";

const Products = () => {
  return (
    <section id="products" className="bg-cream py-20 lg:py-24">

      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          subtitle="Explore Our Products"
          title="Freshness in Every Basket"
          description="Discover fresh ingredients for every meal and every kitchen."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Products;