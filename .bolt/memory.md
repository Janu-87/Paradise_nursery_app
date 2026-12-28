# Project memory

## Product intent & audience

- **Paradise Nursery** – online plant shopping app; a graded final course project evaluated against strict rubric criteria.
- Audience: course grader/instructor; app must satisfy a checklist of exact file names and features rather than real-world scale.
- Full e-commerce flow (browse → cart → checkout stub) with functional state management.

## Brand personality & voice

- Nature-inspired, premium but friendly plant-shop tone; marketing copy about plants, nature, and sustainability.

## Visual design & UX direction

- Green and white palette; clean, modern e-commerce look with polished buttons and hover effects.
- Full-screen greenhouse/nursery background photo on landing page; readable text overlaid.
- Sticky navbar on all pages: Home, Plants, About Us, cart icon with live item count.
- Plant cards: image, name, short description, price, Add to Cart (disables + "Added to Cart" after adding).
- Responsive desktop/mobile; category filter tabs on listing; friendly empty-cart state.

## Decisions, constraints & rationale

- Stack: Vite + React (JS/JSX), plain CSS, Redux Toolkit + React Redux, React Router DOM; must run in Replit.
- Seven files required with exact names: `README.md`, `src/components/AboutUs.jsx`, `src/App.css`, `src/App.jsx`, `src/redux/CartSlice.jsx`, `src/components/ProductList.jsx`, `src/components/CartItem.jsx` — never rename/omit; extra supporting files allowed.
- Cart slice reducers: addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart; items store id, name, image, price, quantity.
- Catalog: 18 unique plants, 6 each in Indoor Plants / Air Purifying Plants / Succulents.
- Duplicate prevention via disabled "Added to Cart" buttons in listing; real deletion via cart page delete button.
- Checkout shows "Coming Soon" alert; Continue Shopping navigates to listing; totals update immediately on quantity change/delete.
- Cart icon count synchronized across pages via Redux.
- Product images: real photo URLs (Pexels) or local assets.
- Routes: Home (landing with Get Started + About Us section), Plants (ProductList), Cart (CartItem), About Us page (AboutUs.jsx) — no dead links or non-functional buttons.
- Verification workflow: build passes, add/remove/quantity tests, totals and count checks, file existence check before completion.

## Open questions & assumptions

- GitHub upload done manually by user (not via assistant); README includes run instructions.
- Checkout intentionally stubbed as "Coming Soon" per assignment; no backend, auth, or payments.
- All functionality is client-side; cart state not persisted beyond session.