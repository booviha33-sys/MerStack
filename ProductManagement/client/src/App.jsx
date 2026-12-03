import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductForm";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";

import {
  getProducts,
  createProduct,
  updateProduct,
  removeProduct,
  uploadProductImage,
} from "./services/productApi";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const response = await getProducts();

      const data = response.data;
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error("Unable to load products. Check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSave = async (productData, imageFile) => {
  try {
    let response;
    let productId;

    if (selectedProduct) {
      response = await updateProduct(selectedProduct._id, productData);
      productId = selectedProduct._id;
    } else {
      response = await createProduct(productData);
      productId = response.data._id || response.data.data?._id;
    }

    if (imageFile) {
      if (!productId) {
        throw new Error("Product ID was not returned by the server.");
      }

      await uploadProductImage(productId, imageFile);
    }

    toast.success(
      selectedProduct
        ? "Product updated successfully!"
        : "Product added successfully!"
    );

    setShowForm(false);
    setSelectedProduct(null);
    await fetchProducts();

  } catch (error) {
    console.error("Save error:", error);
    toast.error(
      error.response?.data?.message ||
      error.message ||
      "Unable to save product."
    );
  }
};

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      await removeProduct(id);
      toast.success("Product deleted successfully!");
      await fetchProducts();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Unable to delete product.");
    }
  };

  const handleAdd = () => {
    setSelectedProduct(null);
    setShowForm(true);
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Navbar title={activePage} />

        {loading ? (
          <div className="loading-state">Loading products...</div>
        ) : activePage === "Dashboard" ? (
          <Dashboard
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ) : activePage === "Products" ? (
          <Products
            products={products}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
            search={search}
            setSearch={setSearch}
          />
        ) : (
          <div className="placeholder-page">
            <h2>{activePage}</h2>
            <p>This section will be available soon.</p>
          </div>
        )}
      </main>

      {showForm && (
        <ProductForm
          selectedProduct={selectedProduct}
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setSelectedProduct(null);
          }}
        />
      )}

      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  );
}

export default App;