"use client";
import LinkArrow from "./src/common/linkarrow";

import { useState } from "react";
export default function FandQ() {
  const [count, setdetails] = useState({
    isone: false,
    istwo: false,
    isthree: false,
    isfour: false,
    isfive: false,
  });
  //   const [istwo, setdetailstwo] = useState(false);
  //   const [isthree, setdetailsthree] = useState(false);
  //   const [isfour, setdetailsfour] = useState(false);
  //   const [isfive, setdetailsfive] = useState(false);

  return (
    <section className="bg-bg">
      <div className="container-content px-4 py-10 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-14">
          <div className="w-full lg:w-96">
            <span className="badge">FAQS</span>
            <h2 className=" text-2xl lg:text-5xl font-black mt-4 lg:mt-8">
              Frequently Asked Questions
            </h2>
            <LinkArrow name={"Contact Us"} />
          </div>
          <div className="flex-1 flex flex-col gap-4 lg:gap-8">
            <div className="flex flex-col bg-white border border-slate-300  rounded-2xl transition duration-300 ease-in-out">
              <div className="flex gap-4 p-4 items-center">
                <span className="text-para text-sm">01</span>
                <p className="flex-1 text-base lg:text-xl">
                  What is Querydesk?
                </p>
                <button
                  onClick={() =>
                    setdetails((count) => ({ ...count, isone: !count.isone }))
                  }
                >
                  {/* {!count.isone ? (
                    <img
                      src="/plus.svg"
                      alt="plus image"
                      className="w-6 h-auto"
                    />
                  ) : (
                    <img
                      src="/minus.svg"
                      alt="plus image"
                      className="w-6 h-auto"
                    />
                  )} */}
                  <img
                    src={!count.isone ? "/plus.svg" : "/minus.svg"}
                    alt="plus image"
                    className="w-4 lg:w-6 h-auto"
                  />
                </button>
              </div>
              {count.isone ? (
                <div
                  className={`text-base py-2 px-16 ${count.isone ? "max-h-screen" : "max-h-0"} transition duration-300 ease-in-out`}
                >
                  <p className=" border-l-2 border-l-blue-600/50  px-2 py-2 text-sm lg:text-base">
                    Querydesk is an AI-powered chatbot platform that transforms
                    your website content into intelligent customer
                    conversations.
                  </p>
                </div>
              ) : (
                ""
              )}
            </div>
            <div className="flex flex-col bg-white border border-slate-300  rounded-2xl">
              <div className="flex gap-4 p-4 items-center">
                <span className="text-para text-sm">02</span>
                <p className="flex-1 text-base lg:text-xl">
                  How do I add the chatbot to my website?
                </p>
                <button
                  onClick={() =>
                    setdetails((count) => ({ ...count, istwo: !count.istwo }))
                  }
                >
                  <img
                    src={!count.istwo ? "/plus.svg" : "/minus.svg"}
                    alt="plus image"
                    className="w-4 lg:w-6 h-auto"
                  />
                </button>
              </div>
              {count.istwo ? (
                <div className="text-base py-2 px-16">
                  <p className=" border-l-2 border-l-blue-600/50  px-2 py-2 text-sm lg:text-base">
                    Integrating your chatbot is as simple as copying a two line
                    of code and pasting it into your website’s HTML.
                  </p>
                </div>
              ) : (
                ""
              )}
            </div>
            <div className="flex flex-col bg-white border border-slate-300  rounded-2xl">
              <div className="flex gap-4 p-4 items-center">
                <span className="text-para text-sm">03</span>
                <p className="flex-1 text-base lg:text-xl">
                  Can you embed a chatbot on multiple websites?
                </p>
                <button
                  onClick={() =>
                    setdetails((count) => ({
                      ...count,
                      isthree: !count.isthree,
                    }))
                  }
                >
                  <img
                    src={!count.isthree ? "/plus.svg" : "/minus.svg"}
                    alt="plus image"
                    className="w-4 lg:w-6 h-auto"
                  />
                </button>
              </div>
              {count.isthree ? (
                <div className="text-base py-2 px-16">
                  <p className=" border-l-2 border-l-blue-600/50  px-2 py-2 text-sm lg:text-base">
                    Yes, you can embed your chatbot on as many websites as you
                    like. Whether you have multiple landing pages, a blog, or
                    separate domains, a single line of code allows your
                    intelligent agent to provide consistent support across all
                    your platforms simultaneously
                  </p>
                </div>
              ) : (
                ""
              )}
            </div>
            <div className="flex flex-col bg-white border border-slate-300  rounded-2xl">
              <div className="flex gap-4 p-4 items-center">
                <span className="text-para text-sm">04</span>
                <p className="flex-1 text-base lg:text-xl">
                  Where is my data stored?
                </p>
                <button
                  onClick={() =>
                    setdetails((count) => ({ ...count, isfour: !count.isfour }))
                  }
                >
                  <img
                    src={!count.isfour ? "/plus.svg" : "/minus.svg"}
                    alt="plus image"
                    className="w-4 lg:w-6 h-auto"
                  />
                </button>
              </div>
              {count.isfour ? (
                <div className="text-base py-2 px-16">
                  <p className=" border-l-2 border-l-blue-600/50  px-2 py-2 text-sm lg:text-base">
                    Your data is stored in secure, encrypted cloud servers
                    powered by industry-leading providers like AWS or Google
                    Cloud.
                  </p>
                </div>
              ) : (
                ""
              )}
            </div>
            <div className="flex flex-col bg-white border border-slate-300  rounded-2xl">
              <div className="flex gap-4 p-4 items-center">
                <span className="text-para text-sm">05</span>
                <p className="flex-1 text-base lg:text-xl">
                  Can you embed a chatbot on multiple websites?
                </p>
                <button
                  onClick={() =>
                    setdetails((count) => ({ ...count, isfive: !count.isfive }))
                  }
                >
                  <img
                    src={!count.isfive ? "/plus.svg" : "/minus.svg"}
                    alt="plus image"
                    className="w-4 lg:w-6 h-auto"
                  />
                </button>
              </div>
              {count.isfive ? (
                <div className="text-base py-2 px-16">
                  <p className=" border-l-2 border-l-blue-600/50 px-2 py-2 text-sm lg:text-base">
                    Yes, you can easily embed your chatbot on multiple websites
                    or different domains simultaneously. By simply copying the
                    same integration snippet into the HTML of any site you own,
                    your intelligent agent will go live across all platforms at
                    once
                  </p>
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
