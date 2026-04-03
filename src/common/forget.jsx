export default function ForgetPassword() {
  return (
    <section className="bg-bg flex justify-center min-h-screen items-center">
      <div className=" px-4 py-8 bg-white border border-gray-300 rounded-3xl w-full lg:w-96 mx-auto ">
        <form action="/login" method="POST">
          <h1 className="text-xl font-bold mb-4">Forget Password</h1>
          <div className="flex flex-col gap-4">
            <div className="flex gap-1 flex-col">
              <label htmlFor="email" className=" font-bold">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="border border-gray-200 rounded-3xl outline-none px-4 py-2"
                required
              />
            </div>
            <button type="submit" className="primary-link py-2 font-bold">
              Send OTP
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
