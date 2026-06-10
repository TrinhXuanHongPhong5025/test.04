import React, { useState, useEffect } from 'react';

function Products({ hidden }) {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch(err => console.error('Error fetching products:', err));
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredProducts(products);
    } else {
      fetch(`/api/products/search?q=${encodeURIComponent(searchQuery)}`)
        .then(res => res.json())
        .then(data => setFilteredProducts(data))
        .catch(err => console.error('Error searching products:', err));
    }
  }, [searchQuery, products]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <article id="products" className="section" data-page="products" tabIndex="-1" hidden={hidden}>
      <h2 className="section-title">Bộ Sưu Tập Sang Trọng</h2>

      <div className="searchbar">
        <input
          type="text"
          id="productSearch"
          placeholder="Tìm kiếm sản phẩm..."
          autoComplete="off"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="btn" id="productSearchBtn">Tìm</button>
        <div className="search-history" id="searchHistory" hidden></div>
      </div>
      <div className="tools-rail">
        <button className="tool-btn tool-cart" id="openCart" aria-label="Giỏ hàng">
          <span className="tool-icon">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.6 13.5a2 2 0 0 0 2 1.5h9.8a2 2 0 0 0 2-1.5l2-9.5H6"></path>
            </svg>
          </span>
          <span className="tool-badge" id="cartCount">0</span>
        </button>
        <button className="tool-btn" id="openTracking" aria-label="Theo dõi đơn">
          <span className="tool-icon">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="9" width="11" height="6" rx="1"></rect>
              <path d="M14 11h4l3 3v2h-7z"></path>
              <circle cx="7" cy="18" r="2"></circle>
              <circle cx="18" cy="18" r="2"></circle>
            </svg>
          </span>
        </button>
        <button className="tool-btn" id="openHistory" aria-label="Lịch sử mua hàng">
          <span className="tool-icon">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="M12 7v5l3 3"></path>
              <path d="M8 12a8 8 0 1 0 8-8"></path>
            </svg>
          </span>
        </button>
      </div>

      <div className="grid" role="list" aria-label="Sản phẩm">
        {filteredProducts.map(product => (
          <div key={product.id} className="product" role="listitem">
            <div className="imgwrap">
              <img src={product.image_url} alt={product.name} />
            </div>
            <div className="product-body">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="price">{formatPrice(product.price)}</div>
              <div className="actions">
                <a className="btn" href="#!" data-action="quickview">Xem</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default Products;
