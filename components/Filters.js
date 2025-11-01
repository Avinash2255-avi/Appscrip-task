import { useEffect, useMemo, useState } from 'react';

export default function Filters({ sourceProducts = [], categories = [], onChange }){
  const prices = useMemo(()=> sourceProducts.map(p=>p.price), [sourceProducts]);
  const minPrice = prices.length ? Math.floor(Math.min(...prices)) : 0;
  const maxPrice = prices.length ? Math.ceil(Math.max(...prices)) : 1000;

  const [selectedCats, setSelectedCats] = useState(new Set());
  const [min, setMin] = useState(minPrice);
  const [max, setMax] = useState(maxPrice);
  const [rating, setRating] = useState(0);

  useEffect(()=>{
    onChange?.({
      categories: Array.from(selectedCats),
      minPrice: min,
      maxPrice: max,
      minRating: rating,
    });
  }, [selectedCats, min, max, rating, onChange]);

  useEffect(()=>{
    setMin(minPrice);
    setMax(maxPrice);
  }, [minPrice, maxPrice]);

  function toggleCat(cat){
    setSelectedCats(prev => {
      const next = new Set(prev);
      if(next.has(cat)) next.delete(cat); else next.add(cat);
      return next;
    });
  }

  function reset(){
    setSelectedCats(new Set());
    setMin(minPrice); setMax(maxPrice);
    setRating(0);
  }

  return (
    <aside className="sidebar" aria-label="Filters">
      <div className="filterGroup">
        <div className="filterHeading"><h2>Filters</h2></div>
        <button type="button" className="resetBtn" onClick={reset}>Reset all</button>
      </div>

      <div className="filterGroup">
        <div className="filterHeading">Categories</div>
        <div className="checks">
          {categories.map(cat => (
            <label key={cat}>
              <input
                type="checkbox"
                onChange={()=>toggleCat(cat)}
                checked={selectedCats.has(cat)}
              />{' '}
              <span className="badge">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filterGroup">
        <div className="filterHeading">Price</div>
        <div className="rangeRow" aria-label="Price range">
          <input type="number" value={min} min={minPrice} max={max} onChange={e=>setMin(Number(e.target.value)||0)} aria-label="Minimum price" />
          <input type="range" value={min} min={minPrice} max={maxPrice} onChange={e=>setMin(Number(e.target.value))} aria-label="Minimum price slider" />
        </div>
        <div className="rangeRow">
          <input type="number" value={max} min={min} max={maxPrice} onChange={e=>setMax(Number(e.target.value)||0)} aria-label="Maximum price" />
          <input type="range" value={max} min={minPrice} max={maxPrice} onChange={e=>setMax(Number(e.target.value))} aria-label="Maximum price slider" />
        </div>
      </div>

      <div className="filterGroup">
        <div className="filterHeading">Minimum rating</div>
        <div className="checks">
          {[0,1,2,3,4].map(r => (
            <label key={r}>
              <input type="radio" name="minRating" checked={r===rating} onChange={()=>setRating(r)} />
              <span className="badge">{r}★ & up</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
