import ProductCard from './ProductCard';

export default function ProductGrid({ products, onAddToCart }){
  return (
    <section aria-label="Products grid" className="grid">
      {products.map(p => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </section>
  );
}
