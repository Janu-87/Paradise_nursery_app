# Paradise Nursery

Paradise Nursery is an online plant shopping application built as a complete, single-page e-commerce experience. Customers can browse a curated catalogue of houseplants organised into categories, add plants to a global shopping cart, adjust quantities, remove items, and review a live order summary — all with smooth navigation and a modern, nature-inspired design.

## Features

- **Landing page** with a full-screen nursery background, welcome message, Get Started button, and an About Us section.
- **Plant catalogue** with 18 unique houseplants across three categories: Indoor Plants, Air Purifying Plants, and Succulents.
- **Category filtering** to browse All plants or a single category.
- **Product cards** with plant image, name, short description, price, and an Add to Cart button that disables and switches to "Added to Cart" once added (no duplicates).
- **Shopping cart** with quantity plus/minus controls, per-item delete, per-item totals, total item count, and total cart amount that update instantly.
- **Checkout** button showing a "Coming Soon" alert, plus Continue Shopping and Clear Cart actions.
- **Friendly empty-cart state** with a Continue Shopping button.
- **Persistent navigation bar** (Home, Plants, About Us, Cart) with a cart icon whose item count updates dynamically on every page.
- **About Us page** covering the company introduction, mission and vision, commitment to plants and nature, and reasons to choose Paradise Nursery.
- **Fully responsive layout** for desktop, tablet, and mobile.

## Technologies Used

- [React.js](https://react.dev) with [Vite](https://vitejs.dev)
- [Redux Toolkit](https://redux-toolkit.js.org) + [React Redux](https://react-redux.js.org) for global cart state
- [React Router DOM](https://reactrouter.com) for page navigation
- Plain CSS (custom properties, grid/flexbox, animations)
- [lucide-react](https://lucide.dev) icons and Pexels stock photography

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (version 14 or newer) and npm

### Install and run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the printed local URL (for example http://localhost:5173) in your browser. The app also runs on Replit — simply press Run after installing dependencies.

### Production build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── App.jsx                  # Root: routes, Redux provider, landing page
├── App.css                  # Application styles (landing, catalogue, cart, about)
├── main.jsx                 # Entry point with router
├── components/
│   ├── AboutUs.jsx          # About Us page
│   ├── CartItem.jsx         # Shopping cart page
│   ├── NavBar.jsx           # Navigation bar with live cart count
│   └── ProductList.jsx      # Plant catalogue with categories
├── data/
│   └── plants.js            # Plant catalogue data (18 plants, 3 categories)
└── redux/
    ├── CartSlice.jsx        # Redux Toolkit cart slice
    └── store.js             # Redux store configuration
```

## How the Cart Works

The cart lives in Redux state (`src/redux/CartSlice.jsx`). Each cart item stores the product `id`, `name`, `image`, `price`, and `quantity`. The slice exposes these actions:

- `addToCart` — adds a plant (only if it is not already in the cart)
- `removeFromCart` — removes a plant completely
- `increaseQuantity` / `decreaseQuantity` — adjust quantity (decrementing to zero removes the item)
- `clearCart` — empties the cart
