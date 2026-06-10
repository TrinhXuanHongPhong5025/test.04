import React from 'react';

function Header({ currentPage, showPage }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); showPage('home'); }} aria-label="CROWN-CO Shop">
          <span className="logo" aria-hidden="true"></span>
          <h1 className="site-title">CROWN-CO </h1>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul>
            <li><a href="#home" onClick={(e) => { e.preventDefault(); showPage('home'); }} data-route="home" className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}>Trang Chủ</a></li>
            <li><a href="#products" onClick={(e) => { e.preventDefault(); showPage('products'); }} data-route="products" className={`nav-link ${currentPage === 'products' ? 'active' : ''}`}>Sản Phẩm</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); showPage('about'); }} data-route="about" className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}>Giới Thiệu</a></li>
          </ul>
        </nav>
        <div className="user-status" id="userStatus" aria-live="polite"></div>
      </div>
    </header>
  );
}

export default Header;
