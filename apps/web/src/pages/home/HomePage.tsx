import { FeaturedListings } from './FeaturedListings';
import { Hero } from './Hero';
import { HowItWorks } from './HowItWorks';
import { OwnerCallout } from './OwnerCallout';

export function HomePage() {
  return (
    <>
      <Hero />
      <div className="px-[22px] md:px-6 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <FeaturedListings />
          <HowItWorks />
          <OwnerCallout />
        </div>
      </div>
    </>
  );
}
