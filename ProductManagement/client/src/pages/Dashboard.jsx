import {
  Package,
  Boxes,
  CircleCheck,
  CircleAlert,
} from "lucide-react";

import StatsCard from "../components/StatsCard";
import ProductTable from "../components/ProductTable";

function Dashboard({ products, onEdit, onDelete }) {
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  const availableProducts = products.filter(
    (product) => product.availability === "Available"
  ).length;

  const outOfStock = products.filter(
    (product) => product.availability === "Out of Stock"
  ).length;

  return (
    <div className="dashboard-content">
      <div className="stats-grid">
        <StatsCard
          title="Total Products"
          value={totalProducts}
          description="Products in your inventory"
          icon={Package}
          color="purple"
        />

        <StatsCard
          title="Total Stock"
          value={totalStock}
          description="Total available units"
          icon={Boxes}
          color="blue"
        />

        <StatsCard
          title="Available"
          value={availableProducts}
          description="Products marked available"
          icon={CircleCheck}
          color="green"
        />

        <StatsCard
          title="Out of Stock"
          value={outOfStock}
          description="Products needing restock"
          icon={CircleAlert}
          color="orange"
        />
      </div>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Recent Products</h2>
            <p>Your inventory overview</p>
          </div>
        </div>

        <ProductTable
          products={products.slice(0, 5)}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </section>
    </div>
  );
}

export default Dashboard;