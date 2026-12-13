import { Suspense } from "react";
import { getAllProducts } from "@/actions/server/Product";
import ProductsManager from "./ProductsManager";

const ProductsTable = async () => {
  const products = await getAllProducts();

  return <ProductsManager initialProducts={products} />;
};

const ProductsLoading = () => {
  return (
    <div className="bg-base-100 border border-base-300 rounded-xl overflow-hidden animate-pulse">
      <div className="p-5 border-b border-base-300">
        <div className="h-5 w-40 bg-base-300 rounded" />
      </div>

      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="flex items-center gap-5 p-5 border-b border-base-300"
        >
          <div className="w-12 h-12 rounded-lg bg-base-300" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-48 bg-base-300 rounded" />
            <div className="h-3 w-32 bg-base-300 rounded" />
          </div>
          <div className="h-8 w-24 bg-base-300 rounded" />
        </div>
      ))}
    </div>
  );
};

const ProductsPage = () => {
  return (
    <div className="space-y-6">
      <Suspense fallback={<ProductsLoading />}>
        <ProductsTable />
      </Suspense>
    </div>
  );
};

export default ProductsPage;
