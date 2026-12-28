import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/CartSlice.jsx';
import { plantsData, categories } from '../data/plants';

export default function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const visiblePlants =
    selectedCategory === 'All'
      ? plantsData
      : plantsData.filter((plant) => plant.category === selectedCategory);

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <section className="product-page">
      <header className="product-header">
        <h1>Our Houseplants</h1>
        <p>
          Hand-picked, greenhouse-grown plants ready for their new home. Choose a category or
          browse the full collection.
        </p>
      </header>

      <div className="category-tabs" role="tablist" aria-label="Plant categories">
        {['All', ...categories].map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {visiblePlants.map((plant) => (
          <article key={plant.id} className="product-card">
            <div className="product-image-wrap">
              <img
                src={plant.image}
                alt={plant.name}
                className="product-image"
                loading="lazy"
              />
              <span className="product-badge">{plant.category}</span>
            </div>
            <div className="product-body">
              <h2 className="product-name">{plant.name}</h2>
              <p className="product-description">{plant.description}</p>
              <div className="product-footer">
                <span className="product-price">${plant.price.toFixed(2)}</span>
                <button
                  type="button"
                  className={`btn btn-primary add-to-cart-button ${isInCart(plant.id) ? 'added' : ''}`}
                  disabled={isInCart(plant.id)}
                  onClick={() => dispatch(addToCart(plant))}
                >
                  {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
