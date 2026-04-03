import FandQ from "./src/components/fq";
import Header from "./src/common/header";
import Ready from "./src/components/ready";
import Footer from "./src/common/footer";
import IntHeader from "./src/components/intheader";
import BuildDev from "./src/components/bulid";
import Work from "./src/components/work";
export default function ItegrationPage() {
  return (
    <>
      <Header />
      <IntHeader />
      <BuildDev />
      <Work />
      <FandQ />
      <Ready />
      <Footer />
    </>
  );
}
