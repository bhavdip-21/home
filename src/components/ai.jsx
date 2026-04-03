export default function Aicon() {
  return (
    <section className="container-content px-4 py-10 lg:py-20 ">
      <h2 className=" text-2xl lg:text-4xl font-black text-center">
        AI Conversations
      </h2>
      <p className=" text-sm lg:text-xl text-center mx-auto text-para font-medium mt-2 lg:mt-4">
        Advanced capabilities to make your chatbot feel human and provide
        precise answers.
      </p>
      <div className="flex flex-col md:flex-row justify-between gap-4 lg:gap-10 mt-4 lg:mt-16">
        <div className="border flex-1 border-slate-200 rounded-xl lg:rounded-3xl p-6 lg:p-8">
          <img src="/awarence.svg" alt="awarence image" />
          <h3 className="text-base lg:text-xl font-bold mt-4 lg:mt-8 ">
            Context-aware
          </h3>
          <p className="text-sm text-para mt-2 lg:mt-4">
            Understand the nuances of user queries with memory-driven
            interactions.
          </p>
        </div>
        <div className="flex-1 border border-slate-200 rounded-xl lg:rounded-3xl p-6 lg:p-8">
          <img src="/setting.svg" alt="setting image" />
          <h3 className="text-base lg:text-xl font-bold mt-4 lg:mt-8 ">
            Setting
          </h3>
          <p className="text-sm text-para  mt-2 lg:mt-4">
            Create your custom FAQs in the dashboard, and our AI will instantly
            learn the answers.
          </p>
        </div>
        <div className="flex-1 border border-slate-200 rounded-xl lg:rounded-3xl p-6 lg:p-8">
          <img src="/fast.svg" alt="fast image" />
          <h3 className="text-base lg:text-xl font-bold mt-4 lg:mt-8 ">
            Instant Response
          </h3>
          <p className="text-sm text-para  mt-2 lg:mt-4">
            Optimized streaming for real- time processing and near-zero latency.
          </p>
        </div>
      </div>
    </section>
  );
}
