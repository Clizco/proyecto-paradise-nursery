import { useDispatch } from 'react-redux';
import { decreaseQuantity, increaseQuantity, removeItem } from '../features/cart/CartSlice.jsx';

function CartItem({ item }) {
  const dispatch = useDispatch();
  const subtotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-details">
        <h3>{item.name}</h3>
        <p>Precio unitario: ${item.price.toFixed(2)}</p>
        <p>Total de esta planta: ${subtotal.toFixed(2)}</p>
        <div className="quantity-controls">
          <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
        </div>
      </div>
      <button className="remove-btn" onClick={() => dispatch(removeItem(item.id))}>
        Eliminar
      </button>
    </div>
  );
}

export default CartItem;
