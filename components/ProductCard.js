export default function ProductCard({ product, onAddToCart }){
  const { id, title, image, price, rating } = product;
  const rate = rating?.rate ?? 0;
  const count = rating?.count ?? 0;

  return (
    <article className="card" aria-labelledby={`p-${id}-title`}>
      <div className="cardMedia">
        <img
          src={image}
          loading="lazy"
          alt={`Image of ${title}`}
          width="600"
          height="600"
        />
      </div>
      <div className="cardBody">
        <h3 id={`p-${id}-title`} className="title">{title}</h3>
        <div className="priceRow">
          <span className="price">${price.toFixed(2)}</span>
          <span className="rating" aria-label={`Rating ${rate} out of 5`}>★ {rate} ({count})</span>
        </div>
        <div className="cta">
          <button className="addBtn" onClick={()=>onAddToCart?.(product)} aria-label={`Add ${title} to cart`}>Add to Cart</button>
          <button className="wishBtn" aria-label="Add to wishlist">♡</button>
        </div>
      </div>
    </article>
  );
}
