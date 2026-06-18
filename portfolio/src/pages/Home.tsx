import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Capabilities from '../sections/Capabilities'
import Showcase from '../sections/Showcase'
import BeyondCode from '../sections/BeyondCode'
import Motorsport from '../sections/Motorsport'
import Contact from '../sections/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Showcase />
        <BeyondCode />
        <Motorsport />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
