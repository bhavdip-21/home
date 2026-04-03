import LinkArrow from "./src/common/linkarrow";
export default function Gemini() {
  return (
    <section className="bg-bg">
      <div className="container-content px-4 flex flex-col md:flex-row gap-16 py-10 lg:py-20">
        <div className=" w-full md:w-80 lg:w-xl">
          <span className="badge">GEMINI 2.5 LITE INTEGRATION</span>
          <h1 className="font-black text-3xl lg:text-7xl mt-4 lg:mt-8">
            Build Smarter AI Chatbots for
            <span className="text-primary"> Your Website</span>
          </h1>
          <p className="text-para font-semibold mt-4 lg:mt-8 text-sm lg:text-xl">
            Empower your website with context-aware AI that understands your
            business. No coding required. Start building in minutes.
          </p>
          <LinkArrow name={"Get Started for Free"} />
        </div>
        <div className="flex-1 self-stretch  md:self-center">
          <img
            src="/feature.jpg"
            alt="feature image"
            className="rounded-3xl w-4/5 mx-auto shadow-xl md:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
