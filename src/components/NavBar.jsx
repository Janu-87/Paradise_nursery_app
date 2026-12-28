import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingBasket, Leaf } from 'lucide-react';

export default function NavBar() {
  const cartItems = useSelector((state) => state.cart.items);
  const [cartBump, setCartBump] = useState(false);
  const navigate = useNavigate();

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleCartClick = () => {
    setCartBump(true);
    setTimeout(() => setCartBump(false), 400);
    navigate('/cart');
  };

  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        <Leaf size={26} strokeWidth={2.2} />
        <span>Paradise Nursery</span>
      </Link>

      <nav className="navbar-links" aria-label="Main navigation">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Home
        </NavLink>
        <NavLink
          to="/plants"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Plants
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          About Us
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Cart
        </NavLink>
      </nav>

      <button
        type="button"
        className={`cart-button ${cartBump ? 'cart-bump' : ''}`}
        onClick={handleCartClick}
        aria-label={`Shopping cart, ${totalQuantity} items`}
      >
        <ShoppingBasket size={24} strokeWidth={2} />
        <span className="cart-count">{totalQuantity}</span>
      </button>
    </header>
  );
}
