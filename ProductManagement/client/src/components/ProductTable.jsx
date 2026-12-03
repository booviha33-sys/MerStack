
import { Edit2, Trash2, Package } from "lucide-react";

function ProductTable({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <Package size={42} />
        <h3>No products found</h3>
        <p>Add your first product to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>PRODUCT</th>
            <th>PRICE</th>
            <th>STOCK</th>
            <th>AVAILABILITY</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>
                <div className="product-name">
                  <div className="product-avatar">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                      />
                    ) : (
                      <Package size={19} />
                    )}
                  </div>
                  <strong>{product.name}</strong>
                </div>
              </td>

              <td>
                ₹{Number(product.price).toLocaleString("en-IN")}
              </td>

              <td>{product.stock}</td>

              <td>
                <span
                  className={`status ${
                    product.availability === "Available"
                      ? "available"
                      : "out-of-stock"
                  }`}
                >
                  {product.availability}
                </span>
              </td>

              <td>
                <div className="table-actions">
                  <button
                    className="edit-action"
                    onClick={() => onEdit(product)}
                    title="Edit product"
                  >
                    <Edit2 size={17} />
                  </button>

                  <button
                    className="delete-action"
                    onClick={() => onDelete(product._id)}
                    title="Delete product"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
