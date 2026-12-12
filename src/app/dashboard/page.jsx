import Link from "next/link";
import {
  FiPackage,
  FiShoppingCart,
  FiFileText,
  FiUsers,
  FiArrowUpRight,
  FiEye,
  FiClock,
} from "react-icons/fi";

const stats = [
  {
    title: "Total Products",
    value: "120",
    icon: FiPackage,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    link: "/dashboard/products",
  },
  {
    title: "Total Orders",
    value: "85",
    icon: FiShoppingCart,
    color: "text-green-500",
    bg: "bg-green-500/10",
    link: "/dashboard/orders",
  },
  {
    title: "Total Blogs",
    value: "24",
    icon: FiFileText,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    link: "/dashboard/blogs",
  },
  {
    title: "Total Users",
    value: "350",
    icon: FiUsers,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    link: "/dashboard/users",
  },
];

const recentOrders = [
  {
    id: "#HK-1001",
    customer: "Rahim Ahmed",
    product: "STEM Learning Kit",
    amount: "৳1,500",
    status: "Delivered",
  },
  {
    id: "#HK-1002",
    customer: "Karim Hasan",
    product: "Wooden Puzzle",
    amount: "৳850",
    status: "Pending",
  },
  {
    id: "#HK-1003",
    customer: "Nusrat Jahan",
    product: "Educational Blocks",
    amount: "৳1,200",
    status: "Processing",
  },
  {
    id: "#HK-1004",
    customer: "Sakib Hossain",
    product: "Montessori Toys",
    amount: "৳2,000",
    status: "Delivered",
  },
];

const latestProducts = [
  {
    name: "STEM Learning Kit",
    category: "Educational Toys",
    price: "৳1,500",
    stock: 25,
  },
  {
    name: "Wooden Puzzle",
    category: "Puzzle Toys",
    price: "৳850",
    stock: 12,
  },
  {
    name: "Montessori Toys",
    category: "Learning Toys",
    price: "৳2,000",
    stock: 8,
  },
];

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold text-base-content">
          Welcome to Hero Kidz!
        </h2>
        <p className="mt-1 text-sm text-base-content/60">
          Here is an overview of your store.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              key={stat.title}
              href={stat.link}
              className="group rounded-xl border border-base-300 bg-base-100 p-5 transition hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
                >
                  <Icon size={23} />
                </div>

                <FiArrowUpRight
                  size={20}
                  className="text-base-content/30 transition group-hover:text-primary"
                />
              </div>

              <div className="mt-4">
                <p className="text-sm text-base-content/60">{stat.title}</p>

                <h3 className="mt-1 text-2xl font-bold text-base-content">
                  {stat.value}
                </h3>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="rounded-xl border border-base-300 bg-base-100">
        <div className="flex items-center justify-between border-b border-base-300 p-5">
          <div>
            <h3 className="text-lg font-semibold">Recent Orders</h3>
            <p className="mt-1 text-xs text-base-content/50">
              Latest customer orders
            </p>
          </div>

          <Link
            href="/dashboard/orders"
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View All
            <FiArrowUpRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="text-base-content/50">
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="font-medium">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td className="font-medium">{order.amount}</td>
                  <td>
                    <span
                      className={`badge badge-sm ${
                        order.status === "Delivered"
                          ? "badge-success"
                          : order.status === "Pending"
                            ? "badge-warning"
                            : "badge-info"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Latest Products */}
      <div className="rounded-xl border border-base-300 bg-base-100">
        <div className="flex items-center justify-between border-b border-base-300 p-5">
          <div>
            <h3 className="text-lg font-semibold">Latest Products</h3>
            <p className="mt-1 text-xs text-base-content/50">
              Recently added products
            </p>
          </div>

          <Link
            href="/dashboard/products"
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View All
            <FiArrowUpRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="text-base-content/50">
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>

            <tbody>
              {latestProducts.map((product) => (
                <tr key={product.name}>
                  <td className="font-medium">{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.price}</td>
                  <td>{product.stock} pcs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
