import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ProductList from './components/ProductList.jsx';
import CartPage from './components/CartPage.jsx';
import AboutUs from './components/AboutUs.jsx';

function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="app">
      {page !== 'home' && <Navbar setPage={setPage} />}

      {page === 'home' && (
        <main className="hero-page">
          <div className="hero-overlay">
            <section className="hero-content">
              <h1>Paradise Nursery</h1>
              <p>
                Bring nature into your home with beautiful indoor plants selected for every lifestyle.
              </p>
              <button onClick={() => setPage('products')}>Comenzar</button>
            </section>
            <AboutUs />
          </div>
        </main>
      )}

      {page === 'products' && <ProductList />}
      {page === 'cart' && <CartPage setPage={setPage} />}
    </div>
  );
}

export default App;
