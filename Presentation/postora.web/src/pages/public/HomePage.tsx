import HeroSection from '../../components/home/HeroSection'
import CategoriesSection from '../../components/home/CategoriesSection'
import FeaturedListingsSection from '../../components/home/FeaturedListingsSection'
import LatestListingsSection from '../../components/home/LatestListingsSection'
import SellCtaSection from '../../components/home/SellCtaSection'

function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedListingsSection />
      <LatestListingsSection />
      <SellCtaSection />
    </>
  )
}

export default HomePage