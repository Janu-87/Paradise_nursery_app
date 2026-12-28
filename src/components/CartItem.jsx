import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from '../redux/CartSlice.jsx';
import { Minus, Plus, Trash2, ShoppingBasket } from 'lucide-react';

export default function CartItem() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    window.alert('Coming Soon');
  };

  const handleContinueShopping = () => {
    navigate('/plants');
  };

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="cart-empty">
          <ShoppingBasket size={56} strokeWidth={1.5} />
          <h1>Your cart is empty</h1>
          <p>Looks like you haven&apos;t added any plants yet. Let&apos;s find your new green friend!</p>
          <button type="button" className="btn btn-primary btn-lg" onClick={handleContinueShopping}>
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <header className="cart-header">
        <h1>Shopping Cart</h1>
        <p>{totalItems} item{totalItems === 1 ? '' : 's'} in your cart</p>
      </header>

      <div className="cart-layout">
        <ul className="cart-list">
          {cartItems.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-info">
                <h2 className="cart-item-name">{item.name}</h2>
                <p className="cart-item-unit">Unit Price: ${item.price.toFixed(2)}</p>
                <div className="cart-item-quantity" aria-label="Quantity controls">
                  <button
                    type="button"
                    className="quantity-button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="quantity-button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => dispatch(increaseQuantity(item.id))}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div className="cart-item-right">
                <span className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</span>
                <button
                  type="button"
                  className="delete-button"
                  aria-label={`Remove ${item.name} from cart`}
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  <Trash2 size={18} />
                  <span>Delete</span>
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <ul className="cart-summary-items">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-summary-row">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="cart-summary-row cart-summary-total">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>
          <div className="cart-summary-row cart-summary-total">
            <span>Total Amount</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
          <div className="cart-summary-actions">
            <button type="button" className="btn btn-primary" onClick={handleCheckout}>
              Checkout
            </button>
            <button type="button" className="btn btn-outline" onClick={handleContinueShopping}>
              Continue Shopping
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
