import Banner from "@/components/Home/Banner";
import FeatureProducts from "@/components/Home/FeatureProducts";
import LatestBlog from "@/components/Home/LatestBlog";
import SpecialOffers from "@/components/Home/SpecialOffers";
import WhatMakesUsSpecial from "@/components/Home/WhatMakesUsSpecial";
import WhyChoose from "@/components/Home/WhyChoose";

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
      <section>
        <WhatMakesUsSpecial></WhatMakesUsSpecial>
      </section>
      <section>
        <LatestBlog></LatestBlog>
      </section>
      <section>
        <WhyChoose></WhyChoose>
      </section>
    </div>
  );
}
