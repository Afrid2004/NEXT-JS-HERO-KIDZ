import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiPackage,
  FiCalendar,
  FiRefreshCw,
  FiCreditCard,
  FiMapPin,
  FiUser,
  FiMail,
  FiPhone,
  FiTruck,
  FiClock,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

import { getSingleOrder } from "@/actions/server/Order";

const STATUS_STYLES = {
  pending: "badge-warning",
  processing: "badge-info",
  shipped: "badge-primary",
  delivered: "badge-success",
  cancelled: "badge-error",
};

const STATUS_ICONS = {
  pending: FiClock,
  processing: FiRefreshCw,
  shipped: FiTruck,
  delivered: FiCheckCircle,
  cancelled: FiXCircle,
};

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleTimeString("en-BD", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const formatPrice = (price) => {
  return `৳${(Number(price) || 0).toLocaleString("en-BD")}`;
};

const OrderDetailsPage = async ({ params }) => {
  const { id } = await params;

  const order = await getSingleOrder(id);

  if (!order) {
    notFound();
  }

  const items = order.items || [];

  const totalItems = items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0,
  );

  const currentStatus = order.status || "pending";
  const StatusIcon = STATUS_ICONS[currentStatus] || FiPackage;

  return (
    <div className="container py-8 md:py-12 font-['Anek_Bangla']">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-base-content/50 mb-2">
            <FiPackage size={16} />
            <span>My Orders</span>
            <span>/</span>
            <span className="text-primary">Order Details</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-secondary">
            Order Details
          </h1>

          <p className="text-sm text-base-content/60 mt-2">
            Tracking ID:{" "}
            <span className="font-semibold text-primary">
              {order.trackingId || "N/A"}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`badge badge-lg gap-2 capitalize py-4 ${
              STATUS_STYLES[currentStatus] || "badge-outline"
            }`}
          >
            <StatusIcon size={15} />
            {currentStatus}
          </span>

          <span className="badge badge-outline badge-lg uppercase py-4">
            {order.paymentMethod || "N/A"}
          </span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Left Side */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ordered Products */}
          <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 md:px-7 py-5 border-b border-base-300">
              <div>
                <h2 className="text-xl font-bold text-secondary">
                  Ordered Products
                </h2>

                <p className="text-sm text-base-content/50 mt-1">
                  {items.length} different products · {totalItems} total items
                </p>
              </div>

              <FiPackage size={23} className="text-primary" />
            </div>

            <div className="divide-y divide-base-300">
              {items.map((item, index) => {
                const productId = item.productId?.toString();
                const quantity = Number(item.quantity) || 0;
                const price = Number(item.price) || 0;

                return (
                  <div
                    key={productId || index}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 md:p-6"
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-base-200 border border-base-300 shrink-0 flex items-center justify-center">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title || "Product"}
                          width={120}
                          unoptimized
                          height={120}
                          className="object-contain w-full h-full p-2"
                        />
                      ) : (
                        <FiPackage size={30} className="text-base-content/30" />
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      {productId ? (
                        <Link href={`/products/${productId}`}>
                          <h3 className="font-bold text-lg text-secondary hover:text-primary transition line-clamp-2">
                            {item.title || "Product"}
                          </h3>
                        </Link>
                      ) : (
                        <h3 className="font-bold text-lg text-secondary">
                          {item.title || "Product"}
                        </h3>
                      )}

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-sm text-base-content/60">
                        <span>Quantity: {quantity}</span>

                        <span>Unit Price: {formatPrice(price)}</span>
                      </div>
                    </div>

                    {/* Product Total */}
                    <div className="sm:text-right sm:min-w-[130px] border-t sm:border-0 border-base-300 pt-3 sm:pt-0">
                      <p className="text-xs text-base-content/50 mb-1">
                        Subtotal
                      </p>

                      <p className="text-lg font-bold text-primary">
                        {formatPrice(price * quantity)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-base-100 border border-base-300 rounded-2xl p-5 md:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <FiMapPin size={20} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-secondary">
                  Shipping Address
                </h2>

                <p className="text-xs text-base-content/50 mt-1">
                  Delivery information
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-3">
                <FiUser className="text-base-content/40 mt-1 shrink-0" />

                <div>
                  <p className="text-xs text-base-content/50 mb-1">Full Name</p>

                  <p className="font-semibold">{order.username || "N/A"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiMail className="text-base-content/40 mt-1 shrink-0" />

                <div className="min-w-0">
                  <p className="text-xs text-base-content/50 mb-1">
                    Email Address
                  </p>

                  <p className="font-semibold break-all">
                    {order.email || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiPhone className="text-base-content/40 mt-1 shrink-0" />

                <div>
                  <p className="text-xs text-base-content/50 mb-1">
                    Phone Number
                  </p>

                  <p className="font-semibold">{order.phone || "N/A"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiMapPin className="text-base-content/40 mt-1 shrink-0" />

                <div>
                  <p className="text-xs text-base-content/50 mb-1">
                    City & Postal Code
                  </p>

                  <p className="font-semibold">
                    {[order.city, order.postal].filter(Boolean).join(", ") ||
                      "N/A"}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-2 flex items-start gap-3">
                <FiMapPin className="text-base-content/40 mt-1 shrink-0" />

                <div>
                  <p className="text-xs text-base-content/50 mb-1">
                    Full Address
                  </p>

                  <p className="font-semibold">
                    {[order.address, order.city, order.postal, order.country]
                      .filter(Boolean)
                      .join(", ") || "N/A"}
                  </p>
                </div>
              </div>

              {order.note && (
                <div className="sm:col-span-2 bg-base-200/60 rounded-xl p-4">
                  <p className="text-xs text-base-content/50 mb-1">
                    Order Note
                  </p>

                  <p className="text-sm">{order.note}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="space-y-6">
          {/* Order Information */}
          <div className="bg-base-100 border border-base-300 rounded-2xl p-5 md:p-6">
            <h2 className="text-xl font-bold text-secondary mb-5">
              Order Information
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FiPackage className="text-primary mt-1 shrink-0" />

                <div className="min-w-0">
                  <p className="text-xs text-base-content/50">Tracking ID</p>

                  <p className="font-semibold break-all">
                    {order.trackingId || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiCalendar className="text-primary mt-1 shrink-0" />

                <div>
                  <p className="text-xs text-base-content/50">Order Date</p>

                  <p className="font-semibold">{formatDate(order.createdAt)}</p>

                  <p className="text-xs text-base-content/50 mt-1">
                    {formatTime(order.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FiCreditCard className="text-primary mt-1 shrink-0" />

                <div>
                  <p className="text-xs text-base-content/50">Payment Method</p>

                  <p className="font-semibold uppercase">
                    {order.paymentMethod || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <StatusIcon className="text-primary mt-1 shrink-0" />

                <div>
                  <p className="text-xs text-base-content/50">Order Status</p>

                  <p className="font-semibold capitalize">{currentStatus}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-base-100 border border-base-300 rounded-2xl p-5 md:p-6">
            <h2 className="text-xl font-bold text-secondary mb-5">
              Order Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-base-content/60">Total Products</span>

                <span className="font-semibold">{items.length}</span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-base-content/60">Total Items</span>

                <span className="font-semibold">{totalItems}</span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-base-content/60">Shipping Charge</span>

                <span className="font-semibold text-success">Free</span>
              </div>

              <div className="border-t border-dashed border-base-300 pt-4">
                <div className="flex justify-between items-center gap-3">
                  <span className="font-bold text-secondary">Grand Total</span>

                  <span className="text-2xl font-extrabold text-primary whitespace-nowrap">
                    {formatPrice(order.totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Back to Orders */}
          <Link
            href="/orders"
            className="btn btn-outline btn-primary w-full rounded-xl"
          >
            <FiPackage size={17} />
            Back to My Orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
