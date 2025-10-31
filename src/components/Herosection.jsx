export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-[70vh] px-4 sm:px-8 lg:px-16 bg-gray-50">
      <div className="space-y-3 sm:space-y-4">
        <p className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#001F3F]">
          Shop With Confidence
        </p>
        <p className="text-base sm:text-lg text-gray-700">
          Discover the best deals
        </p>
        <p className="text-base sm:text-lg text-gray-700">
          on a wide range of products
        </p>

        <button className="mt-4 sm:mt-6 w-40 sm:w-48 h-10 sm:h-12 bg-gradient-to-r from-[#001F3F] to-[#003366] text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}
