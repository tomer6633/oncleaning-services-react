import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-dark/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-oswald text-xl text-brand tracking-widest uppercase">ON Cleaning Services</Link>
        <a href="tel:+12265773686" className="bg-brand text-white font-oswald font-semibold px-4 py-2 text-sm tracking-wider hover:bg-brand-dark transition-colors">📞 Get a Quote</a>
      </div>
    </nav>
  )
}
