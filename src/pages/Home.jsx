import Hero from '../sections/Hero'
import Marquee from '../sections/Marquee'
import About from '../sections/About'
import Product from '../sections/Product'
import Advertorial from '../sections/Advertorial'
import Differentiators from '../sections/Differentiators'
import MissionVision from '../sections/MissionVision'
import Values from '../sections/Values'
import Production from '../sections/Production'
import PlantShowcase from '../sections/PlantShowcase'
import Location from '../sections/Location'
import Sustainability from '../sections/Sustainability'
import { PackagingOne, PackagingTwo } from '../sections/Packaging'
import Gallery from '../sections/Gallery'
import Contact from '../sections/Contact'

export default function Home() {
  return (
    <main id="contenido">
      <Hero />
      <Marquee />
      <About />
      <Product />
      <Advertorial />
      <Differentiators />
      <MissionVision />
      <Values />
      <Production />
      <PlantShowcase />
      <Location />
      <Sustainability />
      <PackagingOne />
      <PackagingTwo />
      <Gallery />
      <Contact />
    </main>
  )
}
