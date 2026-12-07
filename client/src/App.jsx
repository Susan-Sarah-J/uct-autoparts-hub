import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';

export default function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('autoparts_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState('');
  const [make, setMake] = useState('all');
  const [category, setCategory] = useState('all');
  const [activeView, setActiveView] = useState('store');
  const [showCart, setShowCart] = useState(false);

  // Checkout form state
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');

  // Admin form state
  const [newTitle, setNewTitle] = useState('');
  const [newMake, setNewMake] = useState('Toyota');
  const [newCategory, setNewCategory] = useState('Brakes');
  const [newPrice, setNewPrice] = useState('');
  const [newSpecs, setNewSpecs] = useState('');

  useEffect(() => {
    localStorage.setItem('autoparts_cart', JSON.stringify(cart));
  }, [cart]);

  const fetchProducts = async () => {
    const params = new URLSearchParams({ search, make, category });
    const res = await fetch(`/api/products?${params.toString()}`);
    const data = await res.json();
    setProducts(data);
  };

  const fetchOrders = async () => {
    const res = await fetch('/api/orders');
    const data = await res.json();
    setOrders(data);
  };

  useEffect(() => {
    fetchProducts();
  }, [search, make, category]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price), 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName,
        customerEmail,
        shippingAddress,
        items: cart.map(c => ({ title: c.title, price: c.price })),
        totalAmount: cartTotal
      })
    });

    if (res.ok) {
      const created = await res.json();
      alert(`Demo Checkout Confirmed!\nOrder ID: ${created.orderId}\nTracking: ${created.trackingNumber}`);
      setCart([]);
      setCustomerName('');
      setCustomerEmail('');
      setShippingAddress('');
      setShowCart(false);
      fetchOrders();
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle,
        make: newMake,
        category: newCategory,
        price: Number(newPrice),
        specs: newSpecs
      })
    });

    if (res.ok) {
      alert('New automotive part added to catalog!');
      setNewTitle('');
      setNewPrice('');
      setNewSpecs('');
      fetchProducts();
    }
  };

  return (
    <div>
      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cart.length}
        onOpenCart={() => setShowCart(true)}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {activeView === 'store' && (
        <>
          <section className="hero">
            <h1>Find Exact-Fit Automotive Parts</h1>
            <p>Browse OEM & aftermarket parts by vehicle make or category.</p>
            <div className="filter-bar">
              <select value={make} onChange={(e) => setMake(e.target.value)}>
                <option value="all">All Makes</option>
                <option value="Toyota">Toyota</option>
                <option value="Honda">Honda</option>
                <option value="Ford">Ford</option>
              </select>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">All Categories</option>
                <option value="Brakes">Brake Pads & Rotors</option>
                <option value="Batteries">Batteries</option>
                <option value="Lighting">Lights & Electronics</option>
                <option value="Engine">Engine Parts</option>
              </select>
              <button onClick={() => { setSearch(''); setMake('all'); setCategory('all'); }}>
                Reset
              </button>
            </div>
          </section>

          <main className="container">
            <h2>Featured Parts & Accessories ({products.length})</h2>
            <div className="product-grid">
              {products.map((p) => (
                <div className="card" key={p._id}>
                  <div>
                    <span className="badge">{p.make} • {p.category}</span>
                    <h3>{p.title}</h3>
                    <p className="specs">{p.specs}</p>
                    <p className="rating">{p.rating}</p>
                  </div>
                  <div>
                    <p className="price">${Number(p.price).toFixed(2)}</p>
                    <button className="btn-primary" onClick={() => addToCart(p)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </>
      )}

      {activeView === 'orders' && (
        <main className="container">
          <h2>Order History & Shipment Tracking</h2>
          {orders.length === 0 ? (
            <p style={{ marginTop: '15px' }}>No orders placed yet. Add parts to your cart and complete a demo checkout!</p>
          ) : (
            orders.map((o) => (
              <div className="card" key={o.orderId} style={{ marginTop: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <strong>{o.orderId}</strong> — {o.customerName} ({o.customerEmail})
                    <p className="specs">Tracking: {o.trackingNumber} | Address: {o.shippingAddress}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong>${Number(o.totalAmount).toFixed(2)}</strong>
                    <p className="badge">{o.status}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </main>
      )}

      {activeView === 'admin' && (
        <main className="container">
          <h2>Admin Inventory & Sales Dashboard</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Catalog Parts</h3>
              <p>{products.length}</p>
            </div>
            <div className="stat-card">
              <h3>Orders Processed</h3>
              <p>{orders.length}</p>
            </div>
            <div className="stat-card">
              <h3>Total Revenue</h3>
              <p>${orders.reduce((s, o) => s + Number(o.totalAmount), 0).toFixed(2)}</p>
            </div>
          </div>

          <h3>Add New Automotive Part</h3>
          <form className="form-group card" style={{ marginTop: '15px' }} onSubmit={handleAddProduct}>
            <input
              type="text"
              placeholder="Part Name (e.g., Ceramic Brake Pads)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />
            <select value={newMake} onChange={(e) => setNewMake(e.target.value)}>
              <option value="Toyota">Toyota</option>
              <option value="Honda">Honda</option>
              <option value="Ford">Ford</option>
            </select>
            <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
              <option value="Brakes">Brakes</option>
              <option value="Batteries">Batteries</option>
              <option value="Lighting">Lighting</option>
              <option value="Engine">Engine</option>
            </select>
            <input
              type="number"
              step="0.01"
              placeholder="Price ($)"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Specifications (e.g., OEM #BP-104, 2-Yr Warranty)"
              value={newSpecs}
              onChange={(e) => setNewSpecs(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">Add Part to Store</button>
          </form>
        </main>
      )}

      {showCart && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <button className="close-btn" onClick={() => setShowCart(false)}>&times;</button>
            <h2>Your Shopping Cart</h2>
            {cart.length === 0 ? (
              <p style={{ margin: '15px 0' }}>Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item, idx) => (
                  <div className="cart-row" key={idx}>
                    <span>{item.title}</span>
                    <span>
                      ${Number(item.price).toFixed(2)}{' '}
                      <button onClick={() => removeFromCart(idx)}>✕</button>
                    </span>
                  </div>
                ))}
                <h3 style={{ margin: '15px 0' }}>Total: ${cartTotal.toFixed(2)}</h3>

                <form className="form-group" onSubmit={handleCheckout}>
                  <h4>Demo Checkout (No Real Payment)</h4>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Shipping Address"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn-primary">Complete Demo Order</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <footer>
        <p>&copy; 2026 AutoParts Hub — MERN Stack Project for UCT Internship</p>
      </footer>
    </div>
  );
}
