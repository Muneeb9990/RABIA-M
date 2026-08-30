import Hero from '../components/home/Hero.jsx'
import CategoryGrid from '../components/home/CategoryGrid.jsx'
import NewArrivalsSection from '../components/home/NewArrivalsSection.jsx'
import EditorialBanner from '../components/home/EditorialBanner.jsx'
import MostLoved from '../components/home/MostLoved.jsx'
import SaleBanner from '../components/home/SaleBanner.jsx'

export default function Home() {
  return (
    <div>
      <Hero />
      <CategoryGrid />
      <NewArrivalsSection />
      <EditorialBanner />
      <MostLoved />
      <SaleBanner />
    </div>
  )
}
