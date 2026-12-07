import React from 'react';

export default function Navbar({
  search,
  setSearch,
  cartCount,
  onOpenCart,
  activeView,
  setActiveView
}) {
  return (
    <header className="navbar">
      <div className="logo" onClick={() => setActiveView('store')}>
        AutoParts<span>Hub</span>
      </div>
      {activeView === 'store' && (
        <input
          type="text"
          className="search-input"
          placeholder="Search brake pads, batteries, LED lights..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}
      <nav className="nav-links">
        <button
          className={`nav-btn ${activeView === 'store' ? 'active' : ''}`}
          onClick={() => setActiveView('store')}
        >
          Storefront
        </button>
        <button
          className={`nav-btn ${activeView === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveView('orders')}
        >
          My Orders
        </button>
        <button
          className={`nav-btn ${activeView === 'admin' ? 'active' : ''}`}
          onClick={() => setActiveView('admin')}
        >
          Admin Panel
        </button>
        <button className="cart-btn" onClick={onOpenCart}>
          Cart ({cartCount})
        </button>
      </nav>
    </header>
  );
}
