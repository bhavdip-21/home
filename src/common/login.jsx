"use client";
import Link from "next/link";
import { useState } from "react";
export default function Login() {
  const [show, setshow] = useState(false);
  return (
    <section className="bg-bg flex justify-center min-h-screen items-center px-4 py-10">
      <form
        action="/login"
        method="post"
        className="bg-white p-8 rounded-3xl w-full lg:w-96 border border-gray-300"
      >
        <h1 className="text-xl font-bold">Sign in to QueryDesk</h1>
        <p className="text-sm text-para mt-2">
          Enter your credentials to access your workspace.
        </p>
        <div className="flex flex-col gap-2 mt-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="Email" className="font-bold text-sm">
              Email
            </label>
            <input
              type="mail"
              name="Email"
              id="email"
              className="border border-gray-200 rounded-3xl outline-none px-4 py-2"
            />
          </div>
          <div className="flex flex-col gap-1 relative">
            <div className="flex justify-between">
              <label htmlFor="Password" className="font-bold text-sm">
                Password
              </label>
              <Link
                className=" text-sm cursor-pointer font-bold text-primary hover:underline"
                href="/forget-password"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type={show ? "text" : "password"}
              name="Password"
              id="password"
              className="border border-gray-200 rounded-3xl outline-none pl-4  pr-12 py-2"
            />
            <button
              className="absolute right-4 bottom-2"
              onClick={() => setshow(!show)}
              type="button"
            >
              <img src="/eye.svg" alt="eye image" className="size-6" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="remeber"
              id="remeber"
              className="size-2.5"
            />
            <p className="text-para text-sm">Remember me for 30 days</p>
          </div>
          <button className="primary-link py-2 font-bold">Sign In</button>
        </div>

        <div className="mt-4 flex gap-1 items-center">
          <p className="flex-1 h-0.5 bg-bg"></p>
          <p className=" text-center text-para text-sm">OR CONTIUNE WITH</p>
          <p className="flex-1 h-0.5 bg-bg"></p>
        </div>
        <button className="flex w-full justify-center py-2 gap-1 mt-4 border border-gray-200 rounded-3xl">
          <img src="/google.svg" alt="google image" />
          <span className="font-bold">Google</span>
        </button>
        <Link
          href="/register"
          className="block text-primary hover:underline mt-4 text-center"
        >
          Don't have an account?
        </Link>
      </form>
    </section>
  );
}
