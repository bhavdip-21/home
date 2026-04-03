export default function Smart() {
  return (
    <section className="container-content px-4 py-10 lg:py-20 flex flex-col md:flex-row gap-8">
      <div className="self-center">
        <img
          src="crawling.svg"
          alt="crawling image"
          className="shadow-xl rounded-xl lg:rounded-3xl"
        />
      </div>
      <div>
        <h2 className="font-black text-xl lg:text-4xl">Smart Crawling</h2>
        <p className="mt-2 lg:mt-4 text-sm lg:text-lg text-para">
          Automatically index your website content to train your AI instantly.
          No more manual data entry.
        </p>
        <div className="flex flex-col gap-1 mt-4">
          <div className="flex gap-2 items-center">
            <img src="/rightsign.svg" alt="rightsign image" />
            <p className="text-sm lg:text-base">
              Auto-detect new pages and updates in real-time.
            </p>
          </div>
          <div className="flex gap-2 items-center">
            <img src="/rightsign.svg" alt="rightsign image" />
            <p className="text-sm lg:text-base">
              Auto-detect new pages and updates in real-time.
            </p>
          </div>
          <div className="flex gap-2 items-center">
            <img src="/rightsign.svg" alt="rightsign image" />
            <p className="text-sm lg:text-base">
              Auto-detect new pages and updates in real-time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
