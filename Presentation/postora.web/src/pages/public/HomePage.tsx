import HeroSection from '../../components/home/HeroSection'
import CategoriesSection from '../../components/home/CategoriesSection'
import FeaturedListingsSection from '../../components/home/FeaturedListingsSection'
import LatestListingsSection from '../../components/home/LatestListingsSection'
import SellCtaSection from '../../components/home/SellCtaSection'
import Reveal from '../../components/common/Reveal'
import RecentlyViewedSection from '../../components/home/RecentlyViewedSection'
import CitiesSection from '../../components/home/CitiesSection'

function HomePage() {
  return (
    <>
      <HeroSection />
      <Reveal>
        <CategoriesSection />
      </Reveal>
      <RecentlyViewedSection />
      <FeaturedListingsSection />
      <Reveal>
        <CitiesSection />
      </Reveal>
      <LatestListingsSection />
      <Reveal>
        <SellCtaSection />
      </Reveal>
    </>
  )
}

export default HomePage