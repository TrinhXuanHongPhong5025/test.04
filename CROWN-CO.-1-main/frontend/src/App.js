import React, { useState, useEffect } from 'react';
import './index.css';
import Header from './components/Header';
import Home from './components/Home';
import Products from './components/Products';
import About from './components/About';
import ChatWidget from './components/ChatWidget';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (['home', 'products', 'about'].includes(hash)) {
      setCurrentPage(hash);
    }
  }, []);

  const showPage = (pageId) => {
    setCurrentPage(pageId);
    window.history.replaceState(null, '', `#${pageId}`);
  };

  return (
    <div className="App">
      <Header currentPage={currentPage} showPage={showPage} />
      <main className="site-main">
        <div className="container">
          <Home hidden={currentPage !== 'home'} showPage={showPage} />
          <Products hidden={currentPage !== 'products'} />
          <About hidden={currentPage !== 'about'} />
        </div>
      </main>
      <ChatWidget />
    </div>
  );
}

export default App;
