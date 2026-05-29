import AboutHeroPage from "../components/layout/About/abouthero";
import SuccessStory from "../components/layout/About/successstory";
import EstimateAndRewards from "../components/layout/Pricing/estimate";
import PricingHero from "../components/layout/Pricing/pricinghero";
import SpecialPackages from "../components/layout/Pricing/specialpackage";

export default function Page() {
  return (
    <div className="bg-white">
      <PricingHero />
      <SpecialPackages />
      <EstimateAndRewards />
    </div>
  );
}
