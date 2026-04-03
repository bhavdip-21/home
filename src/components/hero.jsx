"use client";

export default function Hero() {
  return (
    <section className="bg-bg">
      <div className="container-content flex gap-8 flex-col md:flex-row lg:gap-20 px-4 py-10 lg:py-20">
        <div className="flex-1 flex flex-col gap-4 lg:gap-10 w-full lg:w-xl">
          <h1 className=" text-3xl lg:text-7xl font-black ">
            Build AI Chatbots for Your Website{" "}
            <span className="text-primary">in Minutes</span>
          </h1>
          <p className=" text-sm lg:text-xl font-medium text-para">
            Empower your site with intelligent, automated customer support.
            Train on your own data and go live instantly.
          </p>
          <div className="relative">
            <input
              type="text"
              className="w-full h-15 border border-slate-200 outline-none text-base py-2 lg:py-4 pl-10 pr-8 lg:pr-40 shadow-xl rounded-4xl"
              placeholder="Enter your website URL"
            />

            <img
              src="/search-Icon.svg"
              alt="search-icon"
              className="absolute gap-2 top-6.5 left-4"
            />

            <button className="hidden lg:block primary-link absolute right-2 top-3.5">
              Create My Chatbot
            </button>
            <button className="block lg:hidden absolute right-3 top-4.5">
              <img src="plus.svg" alt="plus icon" className="size-6" />
            </button>
          </div>
        </div>
        <div className="self-center flex-1  flex justify-center lg:justify-end">
          <img
            src="/hero-image.png"
            alt="hero image"
            className=" w-4/5 lg:w-full h-auto  rounded-4xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
