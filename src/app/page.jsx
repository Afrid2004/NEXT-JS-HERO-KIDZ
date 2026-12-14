import Banner from "@/components/Home/Banner";
import FeatureProducts from "@/components/Home/FeatureProducts";
import SpecialOffers from "@/components/Home/SpecialOffers";

export default async function Home() {
  return (
    <div className="container min-h-[calc(100vh-370px)]">
      <section>
        {/* home  */}
        <Banner></Banner>
      </section>
      <section>
        <FeatureProducts></FeatureProducts>
      </section>
      <section>
        <SpecialOffers></SpecialOffers>
      </section>
    </div>
  );
}
