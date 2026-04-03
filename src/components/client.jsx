export default function Client() {
  return (
    <section className="container-content px-4 py-10 lg:py-20">
      <h2 className=" text-center text-2xl lg:text-5xl font-black">
        Who Can Use Our AI Chatbot
      </h2>
      <p className="text-para  text-center mt-2 lg:mt-8  text-xs lg:text-xl ">
        Designed to support businesses across multiple industries.
      </p>
      <div className=" mt-4 lg:mt-16 grid justify-items-center grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-8">
        <div className="client">
          <img src="/E-commerce.svg" alt="E commerce image" />
          <h4 className="text-sm lg:text-lg font-bold">E-commerce</h4>
        </div>
        <div className="client">
          <img src="/SaaS.svg" alt="Saas image" />
          <h4 className="text-sm lg:text-lg font-bold">SaaS</h4>
        </div>
        <div className="client">
          <img src="/Agencies.svg" alt="Agencies" />
          <h4 className="text-sm lg:text-lg font-bold">Agencies</h4>
        </div>
        <div className="client">
          <img src="/Startups.svg" alt="Startups image" />
          <h4 className="text-sm lg:text-lg font-bold">Startups</h4>
        </div>
        <div className="client">
          <img src="/Education.svg" alt=" education image" />
          <h4 className="text-sm lg:text-lg font-bold">Education</h4>
        </div>
      </div>
    </section>
  );
}
