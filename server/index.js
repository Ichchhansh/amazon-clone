import express from "express";

const app = express();
const port = process.env.PORT || 5174;

const products = [
  {
    id: 1,
    title: "Echo-style Smart Speaker",
    price: 49.99,
    rating: 4.6,
    reviews: 12840,
    category: "Electronics",
    tag: "Deal",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "Wireless Noise Canceling Headphones",
    price: 89.99,
    rating: 4.8,
    reviews: 9211,
    category: "Audio",
    tag: "Best seller",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "Everyday Cotton Essentials Set",
    price: 24.5,
    rating: 4.4,
    reviews: 3410,
    category: "Fashion",
    tag: "Fresh",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    title: "Compact Espresso Machine",
    price: 139.0,
    rating: 4.7,
    reviews: 5278,
    category: "Home",
    tag: "Limited",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    title: "4K Streaming Media Stick",
    price: 34.99,
    rating: 4.5,
    reviews: 15893,
    category: "TV",
    tag: "Deal",
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    title: "Ergonomic Office Chair",
    price: 179.99,
    rating: 4.3,
    reviews: 2189,
    category: "Furniture",
    tag: "Prime",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 7,
    title: "Stainless Steel Cookware Kit",
    price: 74.25,
    rating: 4.6,
    reviews: 4572,
    category: "Kitchen",
    tag: "Prime",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 8,
    title: "Kids Learning Tablet",
    price: 64.99,
    rating: 4.2,
    reviews: 6890,
    category: "Kids",
    tag: "New",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80"
  }
];

app.use(express.json());

app.get("/api/products", (_req, res) => {
  res.json(products);
});

app.get("/api/deals", (_req, res) => {
  res.json(products.filter((product) => ["Deal", "Limited", "Best seller"].includes(product.tag)));
});

app.listen(port, "127.0.0.1", () => {
  console.log(`API server running on http://127.0.0.1:${port}`);
});
