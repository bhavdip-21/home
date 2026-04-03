export default function BuildDev() {
  return (
    <section className="bg-bg">
      <div className="container-content px-4 py-10 lg:py-10 flex flex-col lg:flex-row gap-8 lg:gap-16">
        <div className="flex flex-col gap-4 lg:gap-6">
          <h2 className=" text-xl lg:text-3xl font-black">
            Built for Developers
          </h2>
          <p className=" text-sm lg:text-lg text-para font-semibold">
            Need a custom solution? Our robust API allows you to send and
            receive data from any custom application or legacy system.
          </p>

          <div className="flex gap-6">
            <div>
              <img src="/rest.svg" alt="rest image " />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-sm lg:text-base font-bold">RESTful API</h3>
              <p className="text-para text-xs lg:text-sm">
                Standardized endpoints for seamless integration.
              </p>
            </div>
          </div>
          <div>
            <div className="flex gap-6">
              <div>
                <img src="/webhook.svg" alt="web hook image" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm lg:text-base font-bold">Webhooks</h3>
                <p className="text-para text-xs lg:text-sm">
                  Real-time notifications for every chatbot event.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="self-center">
          <img
            src="/integration.png"
            alt="integration image"
            className="w-full rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
