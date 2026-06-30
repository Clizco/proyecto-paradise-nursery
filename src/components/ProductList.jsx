import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../features/cart/CartSlice.jsx';
import { plants } from '../data.js';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const categories = [...new Set(plants.map((plant) => plant.category))];

  const isAdded = (id) => cartItems.some((item) => item.id === id);

  return (
    <main className="products-page">
      <h1>Our Indoor Plants</h1>
      <p className="section-subtitle">Choose from our curated collection of indoor plants.</p>

      {categories.map((category) => (
        <section key={category} className="category-section">
          <h2>{category}</h2>
          <div className="plant-grid">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <article className="plant-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />
                  <div className="plant-info">
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <strong>${plant.price.toFixed(2)}</strong>
                    <button
                      disabled={isAdded(plant.id)}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {isAdded(plant.id) ? 'Agregado' : 'Agregar al Carrito'}
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}

export default ProductList;
