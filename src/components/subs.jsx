"use client";
import Plan from "./plan";
import Switch from "./ui/switch";
import { useState } from "react";
export default function Subscription() {
  const [isOn, setIsOn] = useState(false);

  return (
    <section className="bg-bg">
      <div className="container-content px-4 py-10 lg:py-20">
        <h2 className=" text-3xl lg:text-5xl font-black mx-auto text-center w-full lg:w-xl">
          Simple, Transparent Pricing
        </h2>
        <p className="text-para text-base lg:text-xl font-semibold mx-auto text-center mt-4 lg:mt-6 w-full lg:w-xl">
          Scaling your AI strategy shouldn't be complicated. Choose a plan that
          grows with your business needs.
        </p>

        <div className="flex gap-4 items-center justify-center mt-8 lg:mt-16 relative">
          <label htmlFor="month" className="text-2xl font-bold">
            Monthly
          </label>
          <Switch
            className="translate-y-1"
            checked={isOn}
            onCheckedChange={(checked) => setIsOn(checked)}
          />
          <label htmlFor="year" className="text-2xl font-bold">
            Yearly
          </label>

          {/* <img
          src="/wav-arrow.svg"
          alt="wav svg"
          className="w-20 h-auto absolute top-0 -translate-y-12 right-3/12 lg:right-4/12"
        />
        <p className="text-xl font-bold absolute top-0 -translate-y-6  right-3/19 lg:right-5/19 text-primary">
          40 % off
        </p> */}
        </div>
        {!isOn ? (
          <Plan
            start="$39"
            grow="$79"
            pro="$199"
            duration="/month"
            messageone="4,500"
            messagetwo="20,000"
            messagethree="70,000"
          />
        ) : (
          <Plan
            start="$278"
            grow="$662"
            pro="$1910"
            duration="/year"
            messageone="54,000"
            messagetwo="2,40,000"
            messagethree="8,40,000"
          />
        )}
        <div className="mt-8 mx-auto w-fit p-8 bg-white rounded-3xl shadow-xl">
          <h4 className="text-xl font-bold">Top-up</h4>
          <p className="text-primary font-bold text-3xl mt-1">$10</p>
          <p className="text-lg font-semibold text-para mt-1">
            2000 Messages, valid till current plan
          </p>
          <button className="bg-primary mt-6 mx-auto block text-white font-bold text-sm py-2 rounded-3xl px-8 hover:bg-blue-700 transition duration-200">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
}
