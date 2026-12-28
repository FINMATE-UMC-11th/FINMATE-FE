import HomeBanner from "../components/home/HomeBanner";
import ServiceSection from "../components/home/ServiceSection";
import GuideSection from "../components/home/GuideSection";

export default function HomePage() {
  return (
    <div>
      <HomeBanner />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
        <ServiceSection />
        <GuideSection />
      </div>
    </div>
  );
}