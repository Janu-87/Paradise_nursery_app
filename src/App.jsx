import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import NavBar from './components/NavBar';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import './App.css';

export default function App() {
  return (
    <Provider store={store}>
      <div className="app-shell">
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/plants" element={<ProductList />} />
            <Route path="/cart" element={<CartItem />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Provider>
  );
}

function LandingPage() {
  const navigate = useNavigate();

  return (
    <section className="landing" aria-label="Welcome to Paradise Nursery">
      <div className="landing-content">
        <p className="landing-eyebrow">Welcome to Paradise Nursery</p>
        <h1 className="landing-title">
          Bring the <em>paradise</em> of nature into your home
        </h1>
        <p className="landing-text">
          We grow and hand-pick beautiful houseplants that purify your air, lift your mood, and
          turn any space into a peaceful green retreat. Over 40 varieties, delivered with care.
        </p>
        <div className="landing-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => document.getElementById('landing-about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            About Us
          </button>
          <button
            type="button"
            className="btn btn-outline btn-lg"
            onClick={() => navigate('/plants')}
          >
            Get Started
          </button>
        </div>
      </div>

      <section id="landing-about" className="landing-about">
        <div className="landing-about-inner">
          <h2>Rooted in a love for nature</h2>
          <p>
            Paradise Nursery is a family-run greenhouse with a simple belief: every home is happier
            with a plant in it. From our greenhouse to your living room, each plant is nurtured by
            hand, checked for health, and packed with care.
          </p>
          <p>
            We champion sustainable growing, honest guidance, and plants that thrive, not just
            survive. Your green paradise starts here.
          </p>
        </div>
      </section>
    </section>
  );
}
