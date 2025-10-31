export default function Product({ image, name, price, rating }) {
  return (
    <div className="group relative flex flex-col bg-white rounded-xl p-4 justify-between gap-3 shadow-md overflow-hidden cursor-pointer transform transition hover:-translate-y-1 hover:scale-[1.02] w-full sm:w-56 md:w-64">
      {/* Gradient overlay effect */}
      <div className="absolute top-0 left-0 w-full h-0 bg-gradient-to-b from-purple-400/30 to-blue-200/30 pointer-events-none transition-all duration-500 group-hover:h-full"></div>

      {/* Product image */}
      <img
        src={image}
        alt={name}
        className="w-full h-40 sm:h-44 object-contain rounded-md z-10"
      />

      {/* Product details */}
      <div className="flex flex-col items-center justify-between flex-grow w-full mt-2 z-10">
        <h3 className="text-gray-800 font-semibold text-base text-center">{name}</h3>
        <p className="text-gray-600 font-medium text-sm sm:text-base text-center mt-1">
          {price}
        </p>
        <p className="text-yellow-500 font-bold text-sm sm:text-base text-center mt-1">
          ⭐ {rating}
        </p>

        <button className="mt-3 w-40 sm:w-48 h-9 bg-gradient-to-r from-[#001F3F] to-[#003366] text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition">
          Add To Cart
        </button>
      </div>
    </div>
  );
}
