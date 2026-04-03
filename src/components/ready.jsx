import Link from "next/link";
export default function Ready() {
  return (
    <section className="bg-bg">
      <div className="container-content px-4 py-10 lg:py-20">
        <div className="p-6 mx-auto w-full max-w-4xl lg:p-20 bg-primary rounded-3xl ">
          <h2 className="text-center text-2xl lg:text-5xl text-white font-black">
            Ready to Add AI chatbot to Your website?
          </h2>
          <p className="text-sm text-white text-center lg:text-xl font-medium mt-4 lg:mt-10">
            Join your businesses With Query Desk to automate your customer
            support and increase conversions.
          </p>
          <div className="flex justify-center mt-6 lg:mt-12">
            <Link
              href="/login"
              className="bg-white px-6 py-2 lg:px-8 lg:py-4 text-sm lg:text-lg text-primary rounded-4xl font-black hover:ring-3 hover:ring-slate-300  transition duration-200 whitespace-nowrap "
            >
              Get Started for Free
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
