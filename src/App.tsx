import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Rooms from './components/Rooms'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Gallery />
        <Reviews />
        <BookingForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
