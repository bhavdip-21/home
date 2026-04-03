"use client";

import Header from "./src/common/header";
import Hero from "./src/components/hero";
import Work from "./src/components/work";
import PowerFeature from "./src/components/powerFeature";
import Client from "./src/components/client";
import FandQ from "./src/components/fq";
import Ready from "./src/components/ready";
import Footer from "./src/common/footer";
export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Work />
      <PowerFeature />
      <Client />
      <FandQ />
      <Ready />
      <Footer />
    </>
  );
}
