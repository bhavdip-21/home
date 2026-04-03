import Footer from "./src/common/footer";
import Header from "./src/common/header";
import FandQ from "./src/components/fq";
import PricingHeader from "./src/components/pricingheader";
import Ready from "./src/components/ready";
import Subscription from "./src/components/subs";

export default function PricingPage() {
  return (
    <>
      <Header />
      <PricingHeader />
      <Subscription />
      <FandQ />
      <Ready />
      <Footer />
    </>
  );
}
