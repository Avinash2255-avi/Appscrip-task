import Link from 'next/link';
import { useState } from 'react';

export default function Header({ onSearch, defaultQuery = '' }) {
  const [q, setQ] = useState(defaultQuery);

  function handleSubmit(e){
    e.preventDefault();
    onSearch?.(q.trim());
  }

  return (
    <header className="header">
      <div className="container headerInner">
        <Link href="/" className="brand" aria-label="Go to homepage">
          <span className="brandLogo">
            <img src="/favicon.svg" alt="Logo" width="28" height="28" />
          </span>
          <span className="brandText">ShopX</span>
        </Link>

        <form className="search" role="search" aria-label="Search products" onSubmit={handleSubmit}>
          <input
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
            value={q}
            onChange={e=>setQ(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <nav className="nav" aria-label="Primary">
          <Link href="#">Men</Link>
          <Link href="#">Women</Link>
          <Link href="#">Kids</Link>
        </nav>
      </div>
    </header>
  );
}
