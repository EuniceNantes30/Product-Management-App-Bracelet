import React, { useState, useMemo } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
} from "react-router-dom";

const defaultProducts = [
  {
    id: "b1",
    name: "Zirconia Studded Wraparound Bracelet",
    category: "Rose Gold",
    image:
      "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/26252276/2023/12/5/a7a6d161-2cfd-4a1d-a1da-20bf102707421701782687453DesignsYouWomenRoseGoldBrassCubicZirconiaHandcraftedRoseGold1.jpg",
    price: 4500,
    quantity: 5,
    rating: 4.9,
    description: "Rose gold toned wraparound bracelet.",
    specs: "8k Rose Gold · Adjustable · Lightweight",
  },
  {
    id: "b2",
    name: "Charriol Gold Bangle",
    category: "Gold",
    image:
      "https://cdn-images.farfetch-contents.com/18/75/07/29/18750729_44052578_600.jpg",
    price: 6200,
    quantity: 4,
    rating: 4.8,
    description: "Sleek 18k gold bangle with Celtic cable bangle.",
    specs: "18k Gold · Solid Build · Polished",
  },
  {
    id: "b3",
    name: "Celeste Gold Charm Bracelet",
    category: "Gold",
    image:
      "https://shopultimategifts.com/cdn/shop/products/Celeste_Delicate_Charm_Bracelet_Overhead_530x@2x.webp?v=1675267669",
    price: 5200,
    quantity: 6,
    rating: 4.7,
    description: "Stylish charm bracelet with mini pendants for elegance.",
    specs: "18k Gold · Adjustable · Charm Design",
  },
  {
    id: "b4",
    name: "Luna Gold Link Bracelet",
    category: "Gold",
    image:
      "https://cdn.oakandluna.com/digital-asset/products/the-showstopper-link-bracelet-gold-plated-1.jpg",
    price: 4800,
    quantity: 3,
    rating: 4.6,
    description: "Classic linked bracelet with a modern clasp finish.",
    specs: "18k Gold · Link Chain · Clasp Lock",
  },
  {
    id: "b5",
    name: "Bracelet Ancient Silver Men",
    category: "Silver",
    image: "https://m.media-amazon.com/images/I/61EVAuvRA5L._AC_SY575_.jpg",
    price: 3100,
    quantity: 8,
    rating: 4.8,
    description: "Curb Chain Chain Bracelet for Men Ancient Silver.",
    specs: "925 Silver · Adjustable · Hypoallergenic",
  },
  {
    id: "b6",
    name: "Opal Silver Link Bracelet",
    category: "Silver",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe5mnt3ZTLZX0nnOVOY44wqiJwh0_vf6l1Iw&s",
    price: 3400,
    quantity: 7,
    rating: 4.7,
    description: "Intricate silver links with subtle gemstone detailing.",
    specs: "925 Silver · Gemstone Accent · Adjustable",
  },
  {
    id: "b7",
    name: "Ethereal Silver Bead Bracelet",
    category: "Silver",
    image:
      "https://i.pinimg.com/736x/ba/59/72/ba597255851537290b9222d51c4a9e52.jpg",
    price: 2950,
    quantity: 5,
    rating: 4.6,
    description: "Minimalist silver bead bracelet for an elegant touch.",
    specs: "925 Silver · Bead Design · Lightweight",
  },
  {
    id: "b8",
    name: "Byzantine Chain Bracelet with S-Hook Clasp in ",
    category: "Silver",
    image:
      "https://www.tilojewelry.com/cdn/shop/products/49909-jewelry-etsy-collection-1.jpg?v=1616609200&width=1024",
    price: 3600,
    quantity: 6,
    rating: 4.8,
    description: "Rhodium plated for tarnish guard and beautiful shine.",
    specs: "925 Silver · Curb Chain · Polished",
  },
  {
    id: "b9",
    name: "Rose Gold Infinity Bracelet",
    category: "Rose Gold",
    image:
      "https://cdn.eternz.com/thumbnails/products/Rachiva84lot0926-2_609e2699_thumbnail_1024.jpg",
    price: 5400,
    quantity: 4,
    rating: 4.9,
    description:
      "Elegant rose gold infinity bracelet symbolizing love and connection.",
    specs: "18k Rose Gold · Adjustable · Symbol Design",
  },
];

export default function ProductManagementApp() {
  const [products, setProducts] = useState(defaultProducts);
  const [filterCategory, setFilterCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, [products]);

  const addProduct = (product) => setProducts((prev) => [product, ...prev]);

  const updateQuantity = (id, delta) =>
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p
      )
    );

  const computeSubtotal = (p) => Number((p.price * p.quantity).toFixed(2));

  const overallTotal = useMemo(
    () =>
      products.reduce((sum, p) => sum + p.price * p.quantity, 0).toFixed(2),
    [products]
  );

  const filtered = products.filter((p) =>
    filterCategory === "All" ? true : p.category === filterCategory
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const updateCartQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartTotal = cart
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <Router>
      <div className="app-container">
        <header>
          <Link to="/" className="logo">
            <h1>Nie's Luxe Bracelet</h1>
          </Link>
          <nav>
            <Link to="/">Bracelet</Link>
            <Link to="/add">Add New</Link>
            <Link to="/cart"> Cart ({cart.length})</Link>
            <span>Total: ₱{overallTotal}</span>
          </nav>
        </header>

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <HomeView
                  products={filtered}
                  categories={categories}
                  filterCategory={filterCategory}
                  setFilterCategory={setFilterCategory}
                  updateQuantity={updateQuantity}
                  computeSubtotal={computeSubtotal}
                  overallTotal={overallTotal}
                  addToCart={addToCart}
                  cart={cart}
                />
              }
            />
            <Route
              path="/product/:id"
              element={
                <ProductDetailView
                  products={products}
                  updateQuantity={updateQuantity}
                  addToCart={addToCart}
                  cart={cart}
                />
              }
            />
            <Route path="/add" element={<AddProductView onAdd={addProduct} />} />
            <Route
              path="/cart"
              element={
                <CartView
                  cart={cart}
                  updateCartQuantity={updateCartQuantity}
                  cartTotal={cartTotal}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function HomeView({
  products,
  categories,
  filterCategory,
  setFilterCategory,
  updateQuantity,
  computeSubtotal,
  overallTotal,
  addToCart,
  cart,
}) {
  return (
    <div>
      <div className="collection-header">
        <h2>Our Collection</h2>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            p={p}
            onUpdateQty={updateQuantity}
            computeSubtotal={computeSubtotal}
            addToCart={addToCart}
            isInCart={cart.some((item) => item.id === p.id)}
          />
        ))}
      </div>

      <div className="total-value">Total Value: ₱{overallTotal}</div>
    </div>
  );
}

function ProductCard({ p, onUpdateQty, computeSubtotal, addToCart, isInCart }) {
  const isLowStock = p.quantity < 5;

  return (
    <div className="product-card">
      {isLowStock && <div className="low-stock">Low Stock</div>}
      <img src={p.image} alt={p.name} />
      <h3>{p.name}</h3>
      <p>{p.category}</p>
      <p>
        ₱{p.price} × {p.quantity} = <b>₱{computeSubtotal(p)}</b>
      </p>

      <div className="qty-buttons">
        <button onClick={() => onUpdateQty(p.id, -1)} disabled={p.quantity <= 0}>
          -
        </button>
        <button onClick={() => onUpdateQty(p.id, 1)}>+</button>
      </div>

      <Link to={`/product/${p.id}`} className="details-btn">
        View Details
      </Link>

      {!isInCart ? (
        <button className="add-cart-btn" onClick={() => addToCart(p)}>
          Add to Cart
        </button>
      ) : (
        <p className="added-to-cart">Added to Cart ✓</p>
      )}
    </div>
  );
}

function ProductDetailView({ products, updateQuantity, addToCart, cart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = products.find((x) => x.id === id);
  const isInCart = cart.some((item) => item.id === p?.id);

  if (!p)
    return (
      <div className="product-detail" style={{ textAlign: "center" }}>
        <p>Product not found.</p>
        <button onClick={() => navigate(-1)} className="back-link">
          Back
        </button>
      </div>
    );

  return (
    <div className="product-detail">
      <img src={p.image} alt={p.name} />
      <h2>{p.name}</h2>
      <p>{p.category}</p>
      <p style={{ fontWeight: "bold" }}>₱{p.price}</p>
      <p>{p.description}</p>
      <p className="specs">{p.specs}</p>

      <div className="qty-buttons" style={{ marginBottom: "10px" }}>
        <button onClick={() => updateQuantity(p.id, -1)} disabled={p.quantity <= 0}>
          -
        </button>
        <span>{p.quantity}</span>
        <button onClick={() => updateQuantity(p.id, 1)}>+</button>
      </div>

      {!isInCart ? (
        <button className="add-cart-btn" onClick={() => addToCart(p)}>
          Add to Cart
        </button>
      ) : (
        <p className="added-to-cart">Added to Cart ✓</p>
      )}

      <p className="specs">
        <b>Subtotal:</b> ₱{(p.price * p.quantity).toFixed(2)}
      </p>
      <button onClick={() => navigate(-1)} className="back-link">
        Back to Collection
      </button>
    </div>
  );
}

function AddProductView({ onAdd }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    Name: "",
    Category: "",
    Image: "",
    Price: "",
    Quantity: "",
    Rating: "",
    Description: "",
    Specs: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    for (const key in form)
      if (!form[key]) return setError(`${key} is required`);
    onAdd({
      ...form,
      id: `b_${Date.now()}`,
      price: +form.price,
      quantity: +form.quantity,
    });
    navigate("/");
  };

  return (
    <div className="add-form">
      <h2>Add New Bracelet</h2>
      <form onSubmit={handleSubmit}>
        {[
          "Name",
          "Category",
          "Image",
          "Price",
          "Quantity",
          "Rating",
          "Description",
          "Specs",
        ].map((key) => (
          <div key={key}>
            <label>{key}</label>
            <input
              name={key}
              value={form[key]}
              onChange={handleChange}
              placeholder={`Enter ${key}`}
            />
          </div>
        ))}
        {error && <p className="error-text">{error}</p>}
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button type="submit" className="btn-primary">
            Add
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function CartView({ cart, updateCartQuantity, cartTotal }) {
  const navigate = useNavigate();

  if (cart.length === 0)
    return (
      <div className="product-detail" style={{ textAlign: "center" }}>
        <p>Your cart is empty.</p>
        <button onClick={() => navigate("/")} className="back-link">
          Back to Collection
        </button>
      </div>
    );

  return (
    <div className="product-detail">
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            borderBottom: "1px solid #a7c7e7",
            padding: "10px 0",
            marginBottom: "10px",
          }}
        >
          <h3>{item.name}</h3>
          <p>₱{item.price}</p>
          <div className="qty-buttons" style={{ marginBottom: "5px" }}>
            <button onClick={() => updateCartQuantity(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateCartQuantity(item.id, 1)}>+</button>
          </div>
          <p>Subtotal: ₱{(item.price * item.quantity).toFixed(2)}</p>
        </div>
      ))}
      <h3>Total: ₱{cartTotal}</h3>
      <button onClick={() => navigate("/")} className="back-link">
        Continue Shopping
      </button>
    </div>
  );
}
