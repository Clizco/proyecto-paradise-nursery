import { ShoppingCart, Leaf } from 'lucide-react';
import { useSelector } from 'react-redux';

function Navbar({ setPage }) {
  const totalItems = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav className="navbar">
      <button className="brand" onClick={() => setPage('home')}>
        <Leaf size={28} /> Paradise Nursery
      </button>
      <div className="nav-links">
        <button onClick={() => setPage('home')}>Inicio</button>
        <button onClick={() => setPage('products')}>Plantas</button>
        <button className="cart-link" onClick={() => setPage('cart')}>
          <ShoppingCart />
          <span>Carrito</span>
          <span className="cart-count">{totalItems}</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
