import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  MapPin,
  Menu,
  PackageCheck,
  Search,
  ShoppingCart,
  Star,
  Truck,
  UserRound
} from "lucide-react";
import "./styles.css";

const categories = ["All", "Electronics", "Audio", "Home", "Fashion", "Kitchen", "Kids"];

function Header({ cartCount, query, setQuery }) {
  return (
    <header className="site-header">
      <div className="top-bar">
        <button className="icon-button menu-button" aria-label="Open menu">
          <Menu size={22} />
        </button>
        <a className="brand" href="/" aria-label="ShopSphere home">
          <span>shop</span>
          <strong>sphere</strong>
        </a>
        <button className="location">
          <MapPin size={18} />
          <span>
            Deliver to
            <strong>New Delhi 110001</strong>
          </span>
        </button>
        <label className="search-bar">
          <select aria-label="Search category">
            <option>All</option>
            <option>Electronics</option>
            <option>Home</option>
            <option>Fashion</option>
          </select>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search ShopSphere"
            type="search"
          />
          <button aria-label="Search">
            <Search size={22} />
          </button>
        </label>
        <button className="account-action">
          <UserRound size={20} />
          <span>
            Hello, sign in
            <strong>Account</strong>
          </span>
        </button>
        <button className="cart-button">
          <ShoppingCart size={25} />
          <span>{cartCount}</span>
          <strong>Cart</strong>
        </button>
      </div>
      <nav className="nav-strip" aria-label="Shop categories">
        <a href="#deals">Today's Deals</a>
        <a href="#products">Customer Favorites</a>
        <a href="#shipping">Free Shipping</a>
        <a href="#products">New Releases</a>
        <a href="#products">Gift Ideas</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p>Summer savings event</p>
        <h1>Shop deals across tech, home, style, and daily essentials.</h1>
        <a href="#products">Start shopping</a>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        <span>{product.tag}</span>
      </div>
      <div className="product-info">
        <p className="category">{product.category}</p>
        <h3>{product.title}</h3>
        <div className="rating" aria-label={`${product.rating} stars from ${product.reviews} reviews`}>
          <Star size={17} fill="currentColor" />
          <strong>{product.rating}</strong>
          <span>({product.reviews.toLocaleString()})</span>
        </div>
        <p className="price">
          <span>$</span>
          {product.price.toFixed(2)}
        </p>
        <button onClick={() => onAdd(product)}>Add to cart</button>
      </div>
    </article>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((response) => response.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery = product.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [products, query, selectedCategory]);

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Header cartCount={cart.length} query={query} setQuery={setQuery} />
      <main>
        <Hero />
        <section className="service-row" id="shipping" aria-label="Shopping benefits">
          <div>
            <Truck size={24} />
            <span>Fast delivery</span>
          </div>
          <div>
            <PackageCheck size={24} />
            <span>Easy returns</span>
          </div>
          <div>
            <Heart size={24} />
            <span>Wishlists</span>
          </div>
        </section>

        <section className="shopping-layout" id="products">
          <aside className="sidebar">
            <h2>Shop by category</h2>
            <div className="category-list" role="list">
              {categories.map((category) => (
                <button
                  className={selectedCategory === category ? "active" : ""}
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="checkout-summary">
              <p>Cart subtotal</p>
              <strong>${subtotal.toFixed(2)}</strong>
              <button disabled={!cart.length}>Proceed to checkout</button>
            </div>
          </aside>

          <section className="product-section" id="deals">
            <div className="section-heading">
              <div>
                <p>Recommended for you</p>
                <h2>Popular picks</h2>
              </div>
              <span>{filteredProducts.length} results</span>
            </div>
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={(item) => setCart((current) => [...current, item])} />
              ))}
            </div>
          </section>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
