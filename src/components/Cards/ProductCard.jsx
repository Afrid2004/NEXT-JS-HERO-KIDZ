import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import AddToCartBtn from "../Buttons/AddToCartBtn";

const ProductCard = ({ product }) => {
  const { title, image, price, discount, ratings, reviews } = product;

  const finalPrice = Math.round(price - (price * discount) / 100);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#62b716]/40 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-[#f8faf6] p-4 sm:p-5">
        <Image
          src={image}
          alt={title}
          unoptimized
          width={500}
          height={500}
          className="h-full rounded-xl w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-md bg-[#62b716] px-2.5 py-1 text-xs font-bold text-white">
            -{discount}% OFF
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* Product Title */}
        <Link href={`/products/${product._id}`}>
          <h3 className="line-clamp-2 min-h-[42px] text-sm font-semibold leading-5 text-secondary transition-colors group-hover:text-[#62b716] sm:text-base sm:leading-6">
            {title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <FaStar className="shrink-0 text-xs text-amber-400" />
          <span className="text-xs font-semibold text-secondary">
            {ratings || 0}
          </span>
          <span className="text-xs text-gray-400">
            ({reviews || 0} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-lg font-bold text-[#62b716] sm:text-xl">
            ৳{finalPrice}
          </span>

          {discount > 0 && (
            <span className="text-xs text-gray-400 line-through sm:text-sm">
              ৳{price}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto pt-4">
          <AddToCartBtn product={{ ...product, _id: product._id.toString() }} />

          <Link
            href={`/products/${product._id}`}
            className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-secondary transition-all duration-200 hover:border-[#62b716] hover:bg-[#f2f9ec] hover:text-[#62b716]"
          >
            View Details
            <FiArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
