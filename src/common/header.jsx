"use client";
import Link from "next/link";
import Navlink from "./navlink";
import { use, useState } from "react";

export default function Header() {
  const [issidenav, setsidenav] = useState(false);
  return (
    <header className="bg-white w-full sticky top-0 z-50 shadow-xs">
      <div className="container-full flex justify-between pr-10 p-4 md:px-4 items-center h-15 lg:h-20 relative">
        <button
          className="md:hidden block absolute right-1 top-1/2 -translate-y-2.5"
          onClick={() => setsidenav(!issidenav)}
        >
          <img src="/menu.svg" alt="menu image " className="size-5.5" />
        </button>

        <div className="flex gap-2 items-center">
          <img src="/Icon.svg" alt="icon" className="size-6" />
          <p className="text-xl font-bold">QueryDesk</p>
        </div>
        <nav className="gap-8 text-sm hidden md:flex">
          <Navlink />
        </nav>
        <div className="flex gap-2.5 items-center">
          <Link
            href="/login"
            className="link font-semibold text-sm px-3 py-1.5"
          >
            Login
          </Link>

          <Link href="/login" className="primary-link hidden md:block">
            Get Started
          </Link>
        </div>
      </div>

      <div
        className={`flex flex-col gap-4 fixed top-0 right-0 w-3/5 p-4 bg-white h-full shadow-2xl z-50 
    transition-transform duration-500 ease-in-out 
    ${issidenav ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          className="block self-end p-2"
          onClick={() => setsidenav(false)}
        >
          <img src="/close.svg" alt="close icon" className="size-6" />
        </button>
        <Navlink />
      </div>
    </header>
  );
}
