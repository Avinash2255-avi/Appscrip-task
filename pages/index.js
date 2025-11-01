import Head from 'next/head';
import Header from '../components/Header';
import Filters from '../components/Filters';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';
import { useMemo, useState, useCallback } from 'react';

export default function Home({ products = [], categories = [], canonicalUrl }) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ categories: [], minPrice: 0, maxPrice: 999999, minRating: 0 });
  const [sort, setSort] = useState('relevance');
  const [page, setPage] = useState(1);
  const perPage = 12;

  const filtered = useMemo(()=>{
    const q = query.trim().toLowerCase();
    let out = products.filter(p => {
      const matchesQ = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      const inCat = !filters.categories.length || filters.categories.includes(p.category);
      const inPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice;
      const inRating = (p.rating?.rate ?? 0) >= (filters.minRating ?? 0);
      return matchesQ && inCat && inPrice && inRating;
    });

    switch (sort) {
      case 'price-asc': out.sort((a,b)=>a.price-b.price); break;
      case 'price-desc': out.sort((a,b)=>b.price-a.price); break;
      case 'rating-desc': out.sort((a,b)=>(b.rating?.rate ?? 0)-(a.rating?.rate ?? 0)); break;
      default:  break;
    }
    return out;
  }, [products, query, filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const paginated = useMemo(()=> filtered.slice((currentPage-1)*perPage, currentPage*perPage), [filtered, currentPage]);

  const onAddToCart = useCallback((product)=>{
    alert(`Added to cart: ${product.title}`);
  }, []);

  const itemListJsonLd = useMemo(()=>{
    const items = filtered.slice(0, Math.min(20, filtered.length)).map((p, i)=> ({
      "@type": "ListItem",
      "position": i+1,
      "url": `${canonicalUrl}#product-${p.id}`,
      "item": {
        "@type": "Product",
        "name": p.title,
        "image": [p.image],
        "description": p.description,
        "sku": `fakestore-${p.id}`,
        "category": p.category,
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": String(p.rating?.rate ?? 0),
          "reviewCount": String(p.rating?.count ?? 0)
        },
        "offers": {
          "@type": "Offer",
          "price": String(p.price),
          "priceCurrency": "USD",
          "availability": "http://schema.org/InStock"
        }
      }
    }));
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": items
    };
  }, [filtered, canonicalUrl]);

  return (
    <>
      <Head>
        <title>Product Listing Page • ShopX</title>
        <meta name="description" content="Browse our curated collection with filters, sort, and search. Built with Next.js SSR for Appscrip PLP task." />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Product Listing Page • ShopX" />
        <meta property="og:description" content="E‑commerce PLP with filters, sort, pagination, and SEO best practices." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={`${canonicalUrl}favicon.svg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      </Head>

      <Header onSearch={setQuery} defaultQuery={query} />
      <main className="container main">
        <Filters sourceProducts={products} categories={categories} onChange={setFilters} />
        <section>
          <header className="toolbar" aria-label="Results toolbar">
            <h1>Products</h1>
            <div className="count">{filtered.length} items</div>
            <label>
              <span className="visually-hidden">Sort products</span>
              <select className="sortSelect" value={sort} onChange={e=>{ setSort(e.target.value); setPage(1); }}>
                <option value="relevance">Sort: Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Rating: High to Low</option>
              </select>
            </label>
          </header>
          <ProductGrid products={paginated} onAddToCart={onAddToCart} />
          <nav className="pagination" aria-label="Pagination">
            {Array.from({ length: totalPages }).map((_, i)=>{
              const p = i+1;
              return (
                <button key={p} className="pageBtn" aria-current={p===currentPage?'page':undefined} onClick={()=>setPage(p)}>{p}</button>
              );
            })}
          </nav>
        </section>
      </main>
      <Footer />
    </>
  );
}

export async function getServerSideProps(context){
  const protocol = (context.req.headers['x-forwarded-proto'] || 'https');
  const host = context.req.headers.host || 'localhost:3000';
  const canonicalUrl = `${protocol}://${host}/`;

  try {
    const [productsRes, categoriesRes] = await Promise.all([
      fetch('https://fakestoreapi.com/products', { cache: 'no-store' }),
      fetch('https://fakestoreapi.com/products/categories', { cache: 'no-store' }),
    ]);
    let products = await productsRes.json();
    const categories = await categoriesRes.json();

    
    if(!Array.isArray(products)){
      products = [
        { id: 1, title:'Blue Shirt', price:29.99, description:'Comfortable cotton shirt', category:"men clothing", image:'/assets/blue-shirt.svg', rating:{rate:4.3, count:120} },
        { id: 2, title:'Running Shoes', price:79.00, description:'Lightweight trainers', category:'shoes', image:'/assets/running-shoes.svg', rating:{rate:4.7, count:220} },
        { id: 3, title:'Leather Bag', price:120.00, description:'Genuine leather handbag', category:"women clothing", image:'/assets/leather-bag.svg', rating:{rate:4.5, count:80} },
      ];
    }

    return { props: { products, categories, canonicalUrl } };
  } catch (e) {
    const products = [
      { id: 1, title:'Blue Shirt', price:29.99, description:'Comfortable cotton shirt', category:"men clothing", image:'/assets/blue-shirt.svg', rating:{rate:4.3, count:120} },
      { id: 2, title:'Running Shoes', price:79.00, description:'Lightweight trainers', category:'shoes', image:'/assets/running-shoes.svg', rating:{rate:4.7, count:220} },
      { id: 3, title:'Leather Bag', price:120.00, description:'Genuine leather handbag', category:"women clothing", image:'/assets/leather-bag.svg', rating:{rate:4.5, count:80} },
    ];
    const categories = Array.from(new Set(products.map(p=>p.category)));
    return { props: { products, categories, canonicalUrl } };
  }
}
