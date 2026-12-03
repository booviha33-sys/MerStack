
import { useEffect, useState } from "react";
import { X, ImagePlus, Package } from "lucide-react";

function ProductForm({ selectedProduct, onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    availability: "Available",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    setFormData({
      name: selectedProduct?.name || "",
      price: selectedProduct?.price ?? "",
      stock: selectedProduct?.stock ?? "",
      availability: selectedProduct?.availability || "Available",
    });

    setImageFile(null);
  }, [selectedProduct]);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview(selectedProduct?.image || "");
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile, selectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      name: formData.name.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock),
      availability: formData.availability,
    };

    if (
      !data.name ||
      formData.price === "" ||
      formData.stock === "" ||
      data.price < 0 ||
      data.stock < 0
    ) {
      alert("Please enter valid product details.");
      return;
    }

    onSave(data, imageFile);
  };

  return (
    <div className="modal-overlay">
      <div className="product-modal">
        <div className="modal-header">
          <div>
            <h2>{selectedProduct ? "Edit Product" : "Add New Product"}</h2>
            <p>Enter the product information below.</p>
          </div>

          <button type="button" className="close-button" onClick={onClose}>
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Product Image</label>

          <div className="image-upload-section">
            <div className="image-preview">
              {imagePreview ? (
                <img src={imagePreview} alt="Product preview" />
              ) : (
                <Package size={38} />
              )}
            </div>

            <label className="image-upload-button">
              <ImagePlus size={18} />
              Choose Image

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>

            <small>PNG, JPG or WEBP (Maximum 5MB)</small>
          </div>

          <label>Product Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />

          <div className="form-row">
            <div>
              <label>Price (₹)</label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                required
              />
            </div>

            <div>
              <label>Stock Quantity</label>
              <input
                type="number"
                name="stock"
                min="0"
                step="1"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
                required
              />
            </div>
          </div>

          <label>Availability</label>
          <select
            name="availability"
            value={formData.availability}
            onChange={handleChange}
          >
            <option value="Available">Available</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              {selectedProduct ? "Update Product" : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;
