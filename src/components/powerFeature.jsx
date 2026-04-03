export default function PowerFeature() {
  return (
    <section className="bg-bg py-10 lg:py-20">
      <div className="container-content px-4">
        <h2 className=" text-2xl lg:text-5xl font-black">Powerful Features</h2>
        <p className="text-para mt-2 lg:mt-8  text-sm lg:text-xl w-full lg:w-2xl">
          Everything you need to manage your AI support agent efficiently and
          scale your customer success.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 lg:mt-16">
          <div className=" p-8 lg:p-12 rounded-xl lg:rounded-3xl bg-white">
            <div>
              <img src="/ai-power.svg" alt="ai power image" />
            </div>
            <h3 className="text-lg lg:text-2xl font-black mt-4 lg:mt-10">
              AI-powered responses
            </h3>
            <p className="text-xs lg:text-base text-para font-medium mt-5">
              Smart, context-aware replies based on your actual website content
              and knowledge base.
            </p>
          </div>
          <div className="p-8 lg:p-12 rounded-xl lg:rounded-3xl bg-white">
            <div>
              <img src="/custom.svg" alt="custom image" />
            </div>
            <h3 className="text-lg lg:text-2xl font-black mt-4 lg:mt-10">
              Custom branding
            </h3>
            <p className="text-xs lg:text-base text-para font-medium mt-5">
              Full control over colors, logos, and greeting messages to ensure a
              seamless experience.
            </p>
          </div>
          <div className=" p-8 lg:p-12 rounded-xl lg:rounded-3xl bg-white">
            <div>
              <img src="/advance.svg" alt="advance image" />
            </div>
            <h3 className="text-lg lg:text-2xl font-black mt-4 lg:mt-10">
              Advanced Analytics
            </h3>
            <p className="text-xs lg:text-base text-para font-medium mt-5">
              Track user queries, response accuracy, and satisfaction ratings in
              real-time.
            </p>
          </div>
          <div className=" p-8 lg:p-12 rounded-xl lg:rounded-3xl bg-white">
            <div>
              <img src="/24-support.svg" alt="24 by 7 support" />
            </div>
            <h3 className="text-lg lg:text-2xl font-black mt-4 lg:mt-10">
              24/7 Support
            </h3>
            <p className="text-xs lg:text-base text-para font-medium mt-5">
              Never miss a lead. Your AI agent works around the clock across all
              time zones.
            </p>
          </div>
          <div className=" p-8 lg:p-12 rounded-xl lg:rounded-3xl bg-white">
            <div>
              <img src="/credit.svg" alt="credit image" />
            </div>
            <h3 className="text-lg lg:text-2xl font-black mt-4 lg:mt-10">
              Credit Pricing
            </h3>
            <p className="text-xs lg:text-base text-para font-medium mt-5">
              Pay only for credits you use. No confusing tokens or monthly
              lock-ins. Start free and scale anytime.
            </p>
          </div>
          <div className=" p-8 lg:p-12 rounded-xl lg:rounded-3xl bg-white">
            <div>
              <img src="/secure.svg" alt="secure image" />
            </div>
            <h3 className="text-lg lg:text-2xl font-black mt-4 lg:mt-10">
              Secure Data
            </h3>
            <p className="text-xs lg:text-base text-para font-medium mt-5">
              Enterprise-grade security standards with encrypted storage for all
              your data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
