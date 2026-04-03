import Navlink from "./navlink";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="container-full px-4 lg:px-6  pt-10 lg:pt-20 pb-10 ">
      <div className="flex flex-col  gap-8 lg:gap-20">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          <div className="flex-1">
            <div className="flex gap-2 items-center">
              <img src="/Icon.svg" alt="icon" className="size-6" />
              <p className="text-xl font-bold">QueryDesk</p>
            </div>
            <p className="text-sm lg:text-base mt-4 lg:mt-8 w-full lg:w-xs text-para">
              Build, train, and deploy intelligent AI chatbots trained on your
              website content in minutes.
            </p>
            <p className="text-sm lg:text-base w-full lg:w-xs text-para">
              Automate customer supportand grow your business effortlessly
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-25">
            <div className="flex flex-col gap-2 lg:gap-8">
              <p className="text-xs text-para font-bold px-2 py-1">PRODUCT</p>
              <div className="flex flex-col gap-1 lg:gap-4">
                <Navlink />
              </div>
            </div>
            <div className="flex flex-col gap-2 lg:gap-8">
              <p className="text-xs text-para font-bold px-2 py-1">COMPANY</p>
              <div className="flex flex-col gap-1 lg:gap-4">
                <Link href="/about-us" className="link">
                  About Us
                </Link>
                <Link href="/careers" className="link">
                  Careers
                </Link>
                <Link href="/press-kit" className="link">
                  Press Kit
                </Link>
                <Link href="/contact" className="link">
                  Contact
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-1 lg:gap-8">
              <p className="text-xs text-para font-bold  px-2 py-1">LEGAL</p>
              <div className="flex flex-col gap-1 lg:gap-4">
                <Link href="/privacy" className="link">
                  Privacy
                </Link>
                <Link href="/terms" className="link">
                  Terms
                </Link>
                <Link href="/cookie-policy" className="link">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-4 pt-8 lg:pt-14 border-t border-t-slate-100">
          <p className="text-xs text-para text-center">
            © 2026 QueryDesk Inc. All rights reserved. Professional SaaS
            Solution.
          </p>
          <div className="flex gap-8 self-center">
            <img src="/country.svg" alt="country image" />
            <img src="/search.svg" alt="search image" />
            <img src="/wifi.svg" alt="wifi image" />
          </div>
        </div>
      </div>
    </footer>
  );
}
