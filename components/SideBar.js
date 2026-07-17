const SideBar = ({ filters, categories, onChange, onReset }) => (
  <aside className="filters" aria-label="Product filters">
    <div className="filter-heading">
      <h2>Filter & sort</h2>
      <button onClick={onReset}>Reset</button>
    </div>
    <label className="filter-label">
      Search products
      <input
        value={filters.query}
        onChange={(e) => onChange("query", e.target.value)}
        placeholder="Search the store"
      />
    </label>
    <label className="filter-label">
      Category
      <select
        value={filters.category}
        onChange={(e) => onChange("category", e.target.value)}
      >
        <option value="all">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
    <label className="filter-label">
      Maximum price <strong>${filters.maxPrice}</strong>
      <input
        type="range"
        min="1"
        max="2000"
        step="5"
        value={filters.maxPrice}
        onChange={(e) => onChange("maxPrice", e.target.value)}
      />
    </label>
    <label className="filter-label">
      Minimum rating
      <select
        value={filters.rating}
        onChange={(e) => onChange("rating", e.target.value)}
      >
        <option value="0">Any rating</option>
        <option value="4">4 stars & up</option>
        <option value="4.5">4.5 stars & up</option>
      </select>
    </label>
    <label className="filter-label">
      Sort by
      <select
        value={filters.sortBy}
        onChange={(e) => onChange("sortBy", e.target.value)}
      >
        <option value="featured">Featured</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating-desc">Rating: high to low</option>
      </select>
    </label>
  </aside>
);
export default SideBar;
