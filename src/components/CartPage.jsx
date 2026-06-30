import { useSelector } from 'react-redux';
import CartItem from './CartItem.jsx';

function CartPage({ setPage }) {
  const cartItems = useSelector((state) => state.cart.items);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalPlants = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="cart-page">
      <h1>Carrito de Compras</h1>
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Tu carrito está vacío.</p>
          <button onClick={() => setPage('products')}>Continuar comprando</button>
        </div>
      ) : (
        <>
          <div className="cart-summary">
            <h2>Total de plantas: {totalPlants}</h2>
            <h2>Total del carrito: ${total.toFixed(2)}</h2>
          </div>
          <div className="cart-list">
            {cartItems.map((item) => <CartItem key={item.id} item={item} />)}
          </div>
          <div className="cart-actions">
            <button onClick={() => setPage('products')}>Continuar comprando</button>
            <button onClick={() => alert('Checkout próximamente')}>Pagar - Próximamente</button>
          </div>
        </>
      )}
    </main>
  );
}

export default CartPage;
