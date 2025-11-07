import React, { useState } from "react";
import "./App.css";

export default function App() {
 
  
  const getDisplayImage = (url) => {
    if (!url) return "";
    let id = null;
    const dMatch = url.match(/\/d\/([^\/]+)/);
    if (dMatch) {
      id = dMatch[1];
    } else {
      const idMatch = url.match(/[?&]id=([^&]+)/);
      if (idMatch) {
        id = idMatch[1];
      }
    }
    if (id) {
      return `https://drive.google.com/uc?id=${id}`;
    }
    return url;
  };

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      category: "Electronics",
      description: "High performance laptop with 16GB RAM and SSD.",
      specs: "Intel i7, 16GB RAM, 512GB SSD",
      rating: 4.5,
      price: 999,
      qty: 5,
      image:
        "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6477/6477889_sd.jpg",
    },
    {
      id: 2,
      name: "Headphones",
      category: "Accessories",
      description: "Noise-cancelling over-ear headphones.",
      specs: "Bluetooth 5.0, 20hr Battery",
      rating: 4.2,
      price: 199,
      qty: 3,
      image:
        "https://m.media-amazon.com/images/I/71AhWmqqQoL._AC_SL1500_.jpg",
    },
    {
      id: 3,
      name: "Mouse",
      category: "Accessories",
      description: "Wireless ergonomic mouse.",
      specs: "2.4GHz wireless, rechargeable",
      rating: 4.0,
      price: 49,
      qty: 10,
      image:
        "https://images-na.ssl-images-amazon.com/images/I/61QXVSF6bLL._AC_SL1500_.jpg",
    },
  ]);

  const [filter, setFilter] = useState("All");
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    description: "",
    specs: "",
    rating: "",
    price: "",
    qty: "",
    image: "",
  });
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts =
    filter === "All" ? products : products.filter((p) => p.category === filter);

  const handleAddProduct = (e) => {
    e.preventDefault();
    const { name, category, description, specs, rating, price, qty, image } =
      newProduct;

    if (
      !name ||
      !category ||
      !description ||
      !specs ||
      !rating ||
      !price ||
      !qty ||
      !image
    ) {
      alert("Please fill all fields before submitting!");
      return;
    }

    const id = products.length + 1;
    setProducts([
      ...products,
      {
        id,
        ...newProduct,
        price: parseFloat(price),
        qty: parseInt(qty),
        image: getDisplayImage(image),
      },
    ]);

    setNewProduct({
      name: "",
      category: "",
      description: "",
      specs: "",
      rating: "",
      price: "",
      qty: "",
      image: "",
    });
  };

  const updateQty = (id, change) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, qty: Math.max(0, p.qty + change) } : p
      )
    );
  };

  const total = products.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      {/* 🌐 Navbar */}
      <nav className="navbar">
        <h2>🛒 Product Manager</h2>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#add">Add Product</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* 🌟 Main App Container */}
      <div className="app-container">
        <h1 className="title">Product Management App</h1>

        {/* Filter */}
        <div className="filter-container">
          <label>Filter by Category: </label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option>All</option>
            <option>Electronics</option>
            <option>Accessories</option>
          </select>
        </div>

        {/* Product Table */}
        <table className="product-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price ($)</th>
              <th>Qty</th>
              <th>Subtotal ($)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.id} className={p.qty < 5 ? "low-stock" : ""}>
                <td>
                  <img
                    src={getDisplayImage(p.image)}
                    alt={p.name}
                    className="product-image"
                  />
                </td>
                <td>
                  <button
                    className="link-button"
                    onClick={() => setSelectedProduct(p)}
                  >
                    {p.name}
                  </button>
                </td>
                <td>{p.category}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(p.id, -1)}
                  >
                    -
                  </button>
                  <span className="qty-value">{p.qty}</span>
                  <button
                    className="qty-btn"
                    onClick={() => updateQty(p.id, +1)}
                  >
                    +
                  </button>
                </td>
                <td>${(p.price * p.qty).toFixed(2)}</td>
                <td>{p.qty < 5 && <b style={{ color: "red" }}>Low Stock!</b>}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="total"> Total Value: ${total.toFixed(2)}</h2>

        {/* Add Product Form */}
        <div className="form-section" id="add">
          <h2> Add New Product</h2>
          <form onSubmit={handleAddProduct} className="product-form">
            {[
              { name: "name", placeholder: "Product Name" },
              { name: "category", placeholder: "Category" },
              { name: "description", placeholder: "Description" },
              { name: "specs", placeholder: "Specifications" },
              { name: "rating", placeholder: "Rating" },
              { name: "price", placeholder: "Price", type: "number" },
              { name: "qty", placeholder: "Quantity", type: "number" },
              { name: "image", placeholder: "Image URL" },
            ].map((input) => (
              <div key={input.name}>
                <input
                  type={input.type || "text"}
                  placeholder={input.placeholder}
                  value={newProduct[input.name]}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      [input.name]: e.target.value,
                    })
                  }
                />
                {/* 🖼️ Live image preview */}
                {input.name === "image" &&
                  newProduct.image &&
                  getDisplayImage(newProduct.image) && (
                    <div className="preview-container">
                      <p>Preview:</p>
                      <img
                        src={getDisplayImage(newProduct.image)}
                        alt="Preview"
                        className="preview-img"
                      />
                    </div>
                  )}
              </div>
            ))}
            <button type="submit" className="add-btn">
              Add Product
            </button>
          </form>
        </div>
      </div>

      {/* Modal for Details */}
      {selectedProduct && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{selectedProduct.name}</h2>
            <img
              src={getDisplayImage(selectedProduct.image)}
              alt={selectedProduct.name}
              className="modal-img"
            />
            <p><b>Category:</b> {selectedProduct.category}</p>
            <p><b>Description:</b> {selectedProduct.description}</p>
            <p><b>Specifications:</b> {selectedProduct.specs}</p>
            <p><b>Rating:</b> ⭐ {selectedProduct.rating}</p>
            <p><b>Price:</b> ${selectedProduct.price}</p>
            <p><b>Quantity:</b> {selectedProduct.qty}</p>
            <button
              onClick={() => setSelectedProduct(null)}
              className="close-btn"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* 🌍 Footer */}
      <footer className="footer" id="about">
        <p>
          © 2025 Product Management App | Created by <b>Rey Alindogan</b>
        </p>
        <p>Computer Communication Development Institute - Sorsogon City</p>
      </footer>
    </div>
  );
}
