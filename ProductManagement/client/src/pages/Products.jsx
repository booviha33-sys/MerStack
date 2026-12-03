import { Plus, Search } from "lucide-react";
import ProductTable from "../components/ProductTable";

function Products({ products, onAdd, onEdit, onDelete, search, setSearch }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-content">
      <div className="products-toolbar">
        <div className="products-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search by product name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="primary-button add-button" onClick={onAdd}>
          <Plus size={19} />
          Add Product
        </button>
      </div>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>All Products</h2>
            <p>{filteredProducts.length} products found</p>
          </div>
        </div>

        <ProductTable
          products={filteredProducts}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </section>
    </div>
  );
}

export default Products;