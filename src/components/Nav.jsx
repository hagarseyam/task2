export default function Nav() {
  return (
    <>
      <nav
        id="navbar"
        className="bg-white shadow-md fixed top-0 left-0 w-full z-50"
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
          
          <h1 className="font-bold text-[#001F3F] text-xl sm:text-2xl">
            Allora
          </h1>

         
          <div className="w-full sm:w-auto">
            <form className="flex items-center border border-gray-300 rounded-md px-2 py-1 w-full sm:w-64">
              <input
                type="text"
                placeholder="Search"
                className="outline-none text-sm px-1 flex-1"
              />
              <img
                className="w-4 ml-2"
                src="/images/62700089-c586-4675-b066-267b576f00f6.jpeg"
                alt="search icon"
              />
            </form>
          </div>

         
          <div className="flex items-center gap-4 text-sm sm:text-base">
            <a href="cart.html" className="text-gray-700 hover:text-[#001F3F]">
              Cart: <span>0</span>
            </a>
            <a href="order.html" className="text-[#001F3F] hover:underline">
              Returns & Orders
            </a>
          </div>
        </div>
      </nav>

      
      <div className="mt-40 sm:mt-28">
        <div className="w-full text-white text-center py-3 bg-[#001F3F]">
          <b>Welcome to our website</b>
        </div>
      </div>
    </>
  );
}
