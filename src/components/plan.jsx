export default function Plan({
  start,
  grow,
  pro,
  duration,
  messageone,
  messagetwo,
  messagethree,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-8 mt-8 lg:mt-16">
      <div className="flex-1 flex flex-col self-center md:self-start p-6  bg-white border-2 border-slate-200 rounded-3xl shadow-xl">
        <div className="flex flex-col gap-1 pb-6 border-b border-b-gray-100">
          <h3 className="text-xl font-bold">Starter</h3>
          <p className="text-3xl font-bold text-primary">
            {start} <span className="text-base text-para">{duration}</span>
          </p>
        </div>
        <div className="flex flex-col gap-4 py-6">
          <div className="flex gap-3">
            <div className="self-center  rounded-full bg-blue-100 p-2">
              <img src="/bot.svg" alt="bot svg" className="size-4" />
            </div>
            <div>
              <h4 className="text-para font-bold text-xs">BOT COUNT LIMIT</h4>
              <p className="text-base font-semibold">1 Bots</p>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img
                  src="/search-plan.svg"
                  alt="search svg"
                  className="size-4"
                />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">
                  PAGE CRAWL LIMIT
                </h4>
                <p className="text-base font-semibold">1500 Pages</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/message.svg" alt="message svg" className="size-4" />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">MESSAGES</h4>
                <p className="text-base font-semibold">{messageone}</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex gap-3 items-center">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/custom-plan.svg" alt="custom" className="size-4" />
              </div>

              <h4 className="text-para font-bold text-xs">
                CUSTOM INSTRUCTIONS
              </h4>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/refresh.svg" alt="refresh svg" className="size-4" />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">BOT REFRESH</h4>
                <p className="text-base font-semibold">Manually</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-4 border-t border-t-gray-100 items-center">
            <div>
              <img src="/exclem.svg" alt="exclem mark" className="size-4 " />
            </div>
            <p className="text-xs text-para">
              Bot can be refreshed after every 24 hours
            </p>
          </div>
        </div>
        <div className=" flex justify-center pt-6">
          <button className="bg-primary text-white font-bold text-sm py-2 rounded-3xl px-8 hover:bg-blue-700 transition duration-200">
            Buy
          </button>
        </div>
      </div>

      <div className="flex-1 self-center flex flex-col p-7 bg-white border-2 border-primary rounded-3xl shadow-xl relative overflow-hidden">
        <p className="text-[10px] font-bold text-white px-4 pt-4 pb-1 bg-primary rounded-2xl absolute -top-4 -right-1">
          MOST POPULAR
        </p>
        <div className="flex flex-col gap-1 pb-7 border-b border-b-gray-100 ">
          <h3 className="text-xl font-bold">Growth</h3>
          <p className="text-3xl font-bold text-primary">
            {grow} <span className="text-base text-para">{duration}</span>
          </p>
        </div>
        <div className="flex flex-col gap-4 py-7">
          <div className="flex gap-3">
            <div className="self-center  rounded-full bg-blue-100 p-2">
              <img src="/bot.svg" alt="bot svg" className="size-4" />
            </div>
            <div>
              <h4 className="text-para font-bold text-xs">BOT COUNT LIMIT</h4>
              <p className="text-base font-semibold">3 Bots</p>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img
                  src="/search-plan.svg"
                  alt="search svg"
                  className="size-4"
                />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">
                  PAGE CRAWL LIMIT
                </h4>
                <p className="text-base font-semibold">12000 Pages</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/message.svg" alt="message svg" className="size-4" />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">MESSAGES</h4>
                <p className="text-base font-semibold">{messagetwo}</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex gap-3 items-center">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/custom-plan.svg" alt="custom" className="size-4" />
              </div>

              <h4 className="text-para font-bold text-xs">
                CUSTOM INSTRUCTIONS
              </h4>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/refresh.svg" alt="refresh svg" className="size-4" />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">BOT REFRESH</h4>
                <p className="text-base font-semibold">Manually</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-4 border-t border-t-gray-100 items-center">
            <div>
              <img src="/exclem.svg" alt="exclem mark" className="size-4 " />
            </div>
            <p className="text-xs text-para">
              Bot can be refreshed after every 24 hours
            </p>
          </div>
        </div>
        <div className=" flex justify-center pt-7">
          <button className="bg-primary text-white font-bold text-sm py-2 rounded-3xl px-8 hover:bg-blue-700 transition duration-200">
            Buy
          </button>
        </div>
      </div>
      <div className="flex-1 flex flex-col p-6 self-center md:self-start  bg-white border-2 border-slate-200 rounded-3xl shadow-xl">
        <div className="flex flex-col gap-1 pb-6 border-b border-b-gray-100">
          <h3 className="text-xl font-bold">Pro</h3>
          <p className="text-3xl font-bold text-primary">
            {pro} <span className="text-base text-para">{duration}</span>
          </p>
        </div>
        <div className="flex flex-col gap-4 py-6">
          <div className="flex gap-3">
            <div className="self-center  rounded-full bg-blue-100 p-2">
              <img src="/bot.svg" alt="bot svg" className="size-4" />
            </div>
            <div>
              <h4 className="text-para font-bold text-xs">BOT COUNT LIMIT</h4>
              <p className="text-base font-semibold">10 Bots</p>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img
                  src="/search-plan.svg"
                  alt="search svg"
                  className="size-4"
                />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">
                  PAGE CRAWL LIMIT
                </h4>
                <p className="text-base font-semibold">60000 Pages</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/message.svg" alt="message svg" className="size-4" />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">MESSAGES</h4>
                <p className="text-base font-semibold">{messagethree}</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex gap-3 items-center">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/custom-plan.svg" alt="custom" className="size-4" />
              </div>

              <h4 className="text-para font-bold text-xs">
                CUSTOM INSTRUCTIONS
              </h4>
            </div>
          </div>
          <div>
            <div className="flex gap-3">
              <div className="self-center  rounded-full bg-blue-100 p-2">
                <img src="/refresh.svg" alt="refresh svg" className="size-4" />
              </div>
              <div>
                <h4 className="text-para font-bold text-xs">BOT REFRESH</h4>
                <p className="text-base font-semibold">Manually</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-4 border-t border-t-gray-100 items-center">
            <div>
              <img src="/exclem.svg" alt="exclem mark" className="size-4 " />
            </div>
            <p className="text-xs text-para">
              Bot can be refreshed after every 24 hours
            </p>
          </div>
        </div>
        <div className=" flex justify-center pt-6">
          <button className="bg-primary text-white font-bold text-sm py-2 rounded-3xl px-8 hover:bg-blue-700 transition duration-200">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}
