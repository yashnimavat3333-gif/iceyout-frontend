import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-gray-50 to-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 tracking-tight mb-6">
            Premium Iced Jewelry
          </h1>
          
          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Discover exquisite craftsmanship and timeless elegance in every piece
          </p>
          
          {/* Shop Now Button */}
          <Link
            to="/shop"
            className="inline-block bg-gray-900 text-white px-8 py-4 text-sm font-medium tracking-wide uppercase hover:bg-gray-800 transition-colors duration-200"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
