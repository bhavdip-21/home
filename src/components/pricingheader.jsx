export default function PricingHeader() {
  return (
    <>
      <section className="bg-bg">
        <div className="container-content px-4 py-10 lg:py-20 flex flex-col lg:flex-row gap-8 lg:gap-24">
          <div className=" w-full lg:w-xl flex flex-col gap-4 lg:gap-6">
            <span className="badge self-start">EFFICIENCY REDEFINED</span>
            <h1 className="text-3xl lg:text-7xl font-black">
              Why Our AI Chatbot is the Most
              <span className="text-primary"> Affordable</span>
            </h1>
            <p className="text-sm lg:text-xl font-semibold text-para">
              Most chatbot solutions are complex and costly to maintain.
              QueryDesk is designed to be simple, efficient, and focused on your
              own website data.
            </p>
            <div className="bg-green-200 p-4 lg:p-8 flex gap-3 lg:gap-6 rounded-2xl">
              <p className="p-4 text-xl lg:text-3xl font-extrabold self-center">
                38%
              </p>
              <div className="flex flex-col">
                <p className="font-semibold text-base lg:text-xl">
                  Better Resource Utilization
                </p>
                <p className="text-xs lg:text-base text-green-900">
                  Deliver quick and reliable answers to your users with an
                  optimized system designed for real-time interaction.
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="bg-white px-4 lg:p-8 rounded-2xl static lg:absolute right-0 top-0 w-full lg:w-xs">
              <div>
                <img src="/quick.svg" alt="quick image" />
              </div>
              <p className="text-base lg:text-xl font-bold mt-6">
                Quick & Easy Setup
              </p>
              <p className="text-xs lg:text-base text-para mt-4">
                Launch your AI chatbot effortlessly by connecting your website
                and adding a simple embed. No complicated setup or technical
                expertise required.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl static lg:absolute z-10 top-68 left-0 w-full lg:w-xs">
              <div>
                <img src="/optimize.svg" alt="optimize image" />
              </div>
              <p className="text-base lg:text-xl font-bold mt-6">
                Optimized Processing
              </p>
              <p className="text-xs lg:text-base text-para mt-4">
                Our system intelligently prepares only the necessary context
                before generating responses, ensuring smooth and efficient
                performance.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl w-full lg:w-xs z-0 static lg:absolute -bottom-30 right-0">
              <div>
                <img src="/smart.svg" alt="smart image" />
              </div>
              <p className="text-base lg:text-xl font-bold mt-6">
                Smart Response System
              </p>
              <p className="text-xs lg:text-base text-para mt-4">
                Our AI automatically routes simple queries to cheaper models
                while reserving complex tasks for high-end reasoning.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
