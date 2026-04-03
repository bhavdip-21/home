export default function Work() {
  return (
    <section className="container-content flex flex-col gap-2 lg:gap-6 px-4 py-10 lg:py-20">
      <h2 className=" text-2xl lg:text-5xl font-black text-center">
        How It Works
      </h2>
      <p className=" text-sm lg:text-xl text-center mx-auto text-para font-medium  w-full lg:w-xl">
        Transform your website into a 24/7 intelligent agent in three simple
        steps
      </p>

      <div className="flex flex-col md:flex-row items-center gap-4 lg:gap-12">
        <div className="border border-slate-200 rounded-xl lg:rounded-3xl p-8 lg:p-12 ">
          <div className="flex justify-center">
            <img src="/url.svg" alt="url image" className="size-16" />
          </div>

          <div className="mt-4 flex gap-2 justify-center items-center">
            <img src="/one.svg" alt="one image" className="size-6" />
            <h3 className="text-lg lg:text-2xl font-black">Add URL</h3>
          </div>
          <p className="text-xs lg:text-base text-center text-para font-medium mt-4">
            Paste your website link or upload documentation to train the AI
            instantly.
          </p>
        </div>
        <div className="border border-slate-200 rounded-xl lg:rounded-3xl p-8 lg:p-12 ">
          <div className="flex justify-center">
            <img src="/Customize.svg" alt="url image" className="size-16" />
          </div>

          <div className="mt-4 flex gap-2 justify-center items-center">
            <img src="/two.svg" alt="one image" className="size-6" />
            <h3 className="text-lg lg:text-2xl font-black">Customize</h3>
          </div>
          <p className="text-xs lg:text-base text-center text-para font-medium mt-4">
            Set your chatbot name and upload a logo or image to match your brand
            identity.
          </p>
        </div>
        <div className="border border-slate-200 rounded-xl lg:rounded-3xl p-8  lg:p-12 ">
          <div className="flex justify-center">
            <img src="/go-live.svg" alt="url image" className="size-16" />
          </div>

          <div className="mt-4 flex gap-2 justify-center items-center">
            <img src="/three.svg" alt="one image" className="size-6" />

            <h3 className="text-lg lg:text-2xl font-black"> Go Live</h3>
          </div>
          <p className="text-xs lg:text-base text-center text-para font-medium mt-4">
            Embed a single line of code and start engaging with your visitors in
            seconds.
          </p>
        </div>
      </div>
    </section>
  );
}
