import './App.css'
import Nav from './components/Nav.jsx'
import Herosection from './components/Herosection.jsx'
import productsData from './products.js'
import Footer from './components/Footer.jsx'
import Products from './components/Products.jsx'

export default function App() {
  const cards = productsData.map((product) => {
    return (
      <Products
        key={product.id}
        image={product.image}
        name={product.name}
        price={(product.priceCents / 100).toFixed(2) + "$"}
        rating={product.rating.stars}
      />
    );
  });

  return (
    <>
      <Nav />
      <Herosection />
      <div className="flex flex-wrap justify-center gap-6 p-6 bg-gray-50 min-h-screen">
        {cards}
      </div>
      <Footer />
    </>
  );
}
