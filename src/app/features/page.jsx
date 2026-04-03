import Header from "./src/common/header";
import Footer from "./src/common/footer";
import Gemini from "./src/components/gemini";
import Aicon from "./src/components/ai";
import FandQ from "./src/components/fq";
import Ready from "./src/components/ready";
import Smart from "./src/components/smart";
export default function FeaturePage() {
  return (
    <>
      <Header />
      <Gemini />
      <Aicon />
      <Smart />
      <FandQ />
      <Ready />
      <Footer />
    </>
  );
}
