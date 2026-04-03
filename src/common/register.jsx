"use client";
// import OTPDialog from "../components/ui/otpverify";

import { useRef } from "react";
import InputOTPPattern from "../components/otp";
import { useState } from "react";
import { Flag } from "lucide-react";
import { useEffect } from "react";

export default function Register() {
  // const [imagePreview, setImagePreview] = useState(null);
  const [verify, setVerify] = useState(false);
  const [otp, setOtp] = useState(false);
  const [otpValue, setOtpValue] = useState("");

  useEffect(() => {
    if (otpValue.length === 6) {
      setVerify(false);
    } else {
      setVerify(true);
    }
  }, [otpValue]);
  // const [imageUrl, setImageUrl] = useState("");

  // const fileInputRef = useRef(null);
  // let temporaryUrl = "";
  // const handleImageChange = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     const reader = new FileReader();
  //     const url = URL.createObjectURL(file);
  //     setImageUrl(url);

  //     reader.onloadend = () => {
  //       setImagePreview(reader.result);
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };

  const [confirmPass, setConfirmPassword] = useState("");

  const [show, setshow] = useState(false);
  const [password, setpassword] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    password: "",
    email: "",
    confirm_password: " ",
    sameEmail: "",
    otp: "",
  });

  let special_char = ["%", "@", "#", "&", "!", "$"];
  let password_char = false;
  async function verfiyhandler() {
    setOtp(true);
    let email = document.getElementById("email").value;

    try {
      let req = await fetch(
        "http://192.168.10.100:8001/api/v1/register/verify-email",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          mode: "cors",
          body: JSON.stringify({ email: email }),
        },
      );
      if (!req.ok) {
        console.log("Failed to verify email");
      }

      let res = await req.json();
      if (res.message == "The email has already been taken.") {
        setErrors((item) => ({ ...item, sameEmail: "same email not vaild" }));
      } else {
        setErrors((item) => ({ ...item, sameEmail: "" }));
      }
    } catch (e) {
      console.log(e);
    }
  }

  async function Registerhandler(e) {
    e.preventDefault();
    const name = document.getElementById("name");
    const password = document.getElementById("password");
    const email = document.getElementById("email");
    const confirmPassword = document.getElementById("confirm_password");
    console.log("hello");

    if (errors.name || name.value === "") {
      name.focus();
      name.classList.add("ring-1");
      name.classList.add("ring-red-500");
      return;
    }
    if (errors.email || email.value === "") {
      email.focus();
      email.classList.add("ring-1");
      email.classList.add("ring-red-500");
      return;
    }
    if (errors.password || password.value === "") {
      password.focus();
      password.classList.add("ring-1");
      password.classList.add("ring-red-500");
      return;
    }
    if (confirmPassword.value !== password.value) {
      setErrors((item) => ({
        ...item,
        confirm_password: "Passwords do not match",
      }));
      confirmPassword.focus();
      confirmPassword.classList.add("ring-1");
      confirmPassword.classList.add("ring-red-500");
      return;
    } else {
      setErrors((item) => ({
        ...item,
        confirm_password: "",
      }));
    }

    // if (imagePreview === null) {
    //   alert("please set profile photo");
    //   return;
    // }
    let data = {
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: confirmPassword.value,
      otp: otpValue,

      // image: imageUrl,
    };
    console.log(data);
    try {
      let res = await fetch("http://192.168.10.100:8001/api/v1/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(data),
        mode: "cors",
      });
      if (!res.ok) {
        console.log(res.status);
        let cheakOtp = await res.json();

        console.log(cheakOtp.message);
        setErrors((item) => ({
          ...item,
          otp: "Invalid OTP. Please try again.",
        }));

        throw new Error("Failed to register");
      }

      setErrors((item) => ({ ...item, otp: "" }));

      alert("registar sucussfully");
      name.value = "";
      password.value = "";
      email.value = "";
      confirmPassword.value = "";
      setOtp(false);
      setOtpValue("");
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <section className="bg-bg px-4 flex justify-center py-10">
      <form
        onSubmit={Registerhandler}
        action="/dashboard"
        method="post"
        className="bg-white p-6 rounded-3xl w-full md:w-96 border border-gray-300"
      >
        <h1 className="text-2xl font-bold">Create Your Account</h1>
        <p className="text-sm text-para mt-2">
          Join thousands of builders creating AI experiences.
        </p>
        <div className="flex flex-col gap-2 mt-4">
          {/* <div
            onClick={() => fileInputRef.current.click()}
            className="flex justify-center cursor-pointer"
          >
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="size-16 self-center rounded-full"
                title="click for change"
              />
            ) : (
              <div className="relative w-fit mx-auto flex justify-center flex-col">
                <img
                  src="/profile.svg"
                  alt="proflie image"
                  className="size-16 self-center"
                  title="set profile photo"
                />
                <img
                  src="/plus-image.svg"
                  alt="plus image"
                  className=" rounded-full p-1 bg-primary absolute size-7 right-5 bottom-6"
                />
                <p className="mt-2 text-sm font-bold text-center">
                  Set profile photo
                </p>
              </div>
            )}

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              className="hidden"
            />
          </div> */}
          <div className="flex flex-col gap-1">
            <label htmlFor="Name" className="font-bold">
              Name
            </label>
            <input
              type="text"
              name="Name"
              id="name"
              className={`border border-gray-200 rounded-3xl outline-none px-4 py-2 ${!errors.name ? "ring-0" : ""}`}
              onChange={(e) => {
                let value = e.target.value;

                if (value.length < 3) {
                  setErrors((item) => ({
                    ...item,
                    name: "name at least 3 charater",
                  }));
                } else {
                  setErrors((item) => ({ ...item, name: "" }));
                }
              }}
            />
            {errors.name ? (
              <div className={"text-xs text-red-500 font-medium"}>
                {errors.name}
              </div>
            ) : (
              ""
            )}
          </div>
          <div className="flex flex-col gap-1 relative">
            <label htmlFor="Email" className="font-bold">
              Email
            </label>
            <input
              type="mail"
              name="Email"
              id="email"
              className={`border border-gray-200 rounded-3xl outline-none px-4 py-2 ${errors.email ? "" : "ring-0"}`}
              onInput={(e) => {
                setErrors((item) => ({ ...item, sameEmail: "" }));
                const emailRegex =
                  /^[a-z0-9._%+-]{3,21}@[a-z0-9.-]+\.[a-z]{2,5}$/;
                if (
                  !emailRegex.test(e.target.value.trim().toLocaleLowerCase())
                ) {
                  setVerify(false);
                  setOtp(false);
                  setErrors((item) => ({
                    ...item,
                    email: "invalid email address",
                  }));
                } else {
                  setErrors((item) => ({ ...item, email: "" }));
                  setVerify(true);
                }
              }}
            />

            {errors.email ? (
              <div className={"text-xs text-red-500 font-medium"}>
                {errors.email}
              </div>
            ) : (
              ""
            )}
            {errors.sameEmail ? (
              <div className={"text-xs text-red-500 font-medium"}>
                {errors.sameEmail}
              </div>
            ) : (
              ""
            )}
            {otp && (
              <div className="mt-4  flex flex-col gap-1 items-center">
                <p className="text-sm font-bold">
                  Enter the 6-digit code sent to your email
                </p>
                <InputOTPPattern value={otpValue} onChange={setOtpValue} />
                {errors.otp ? (
                  <p className="text-red-500 font-medium text-xs">
                    {errors.otp}
                  </p>
                ) : (
                  ""
                )}
              </div>
            )}
          </div>
          <div className="relative">
            <label htmlFor="Password" className="font-bold">
              Password
            </label>
            <input
              type={show ? "text" : "password"}
              name="Password"
              id="password"
              className={`border w-full border-gray-200 rounded-3xl outline-none pl-4  pr-12 py-2 ${errors.password ? "" : "ring-0"}`}
              onInput={(e) => {
                let value = e.target.value;
                setpassword(value);

                if (value.length <= 7) {
                  setErrors((item) => ({
                    ...item,
                    password: "password at least 8 letter",
                  }));
                }
                if (value.length >= 8) {
                  password_char = special_char.some((char) =>
                    value.includes(char),
                  );

                  if (!password_char) {
                    setErrors((item) => ({
                      ...item,
                      password: "at least 1 special charater",
                    }));
                  } else {
                    if (!/[A-Z]/.test(value)) {
                      setErrors((item) => ({
                        ...item,
                        password: "at least 1 uppercase letter",
                      }));
                    } else {
                      setErrors((item) => ({
                        ...item,
                        password: "",
                      }));
                    }
                  }
                }
              }}
            />
            <button
              className="absolute right-4 bottom-2"
              onClick={() => setshow(!show)}
              type="button"
            >
              <img src="/eye.svg" alt="eye image" className="size-6" />
            </button>
          </div>
          {errors.password ? (
            <div className="text-red-500 text-xs font-medium -mt-2">
              {errors.password}
            </div>
          ) : (
            ""
          )}
          <div className="flex flex-col gap-1">
            <label htmlFor="confirm_password" className="font-bold">
              Confirm Password
            </label>
            <input
              type="text"
              name="confirm_password"
              id="confirm_password"
              onInput={(e) => {
                let value = e.target.value;
                setConfirmPassword(value);
                if (password === value) {
                  setErrors((item) => ({ ...item, confirm_password: "" }));
                } else {
                  setErrors((item) => ({
                    ...item,
                    confirm_password: "Passwords do not match",
                  }));
                }
              }}
              // onFocus={(e) => {
              //   let value = e.target.value;
              //   console.log(value);
              //   if (document.getElementById("password").value !== value) {
              //     setErrors((item) => ({
              //       ...item,
              //       confirm_password: "Passwords do not match",
              //     }));
              //   }
              // }}
              className={`border border-gray-200 rounded-3xl outline-none px-4 py-2 ${errors.confirm_password ? "" : "ring-0"}`}
            />
            {errors.confirm_password && (
              <div className="text-red-500 text-xs font-medium">
                {errors.confirm_password}
              </div>
            )}
          </div>
          {verify ? (
            <button
              className="primary-link py-2 font-bold"
              id="verifty"
              type="button"
              onClick={verfiyhandler}
            >
              Verify Email
            </button>
          ) : (
            <button
              className="primary-link py-2 font-bold"
              id="submit"
              type="submit"
            >
              Create Account
            </button>
          )}
        </div>

        <div className="mt-8 flex gap-1 items-center">
          <p className="flex-1 h-0.5 bg-bg"></p>
          <p className=" text-center text-para text-sm">OR CONTIUNE WITH</p>
          <p className="flex-1 h-0.5 bg-bg"></p>
        </div>
        <button className="flex w-full justify-center py-2 gap-1 mt-4 border border-gray-200 rounded-3xl">
          <img src="/google.svg" alt="google image" />
          <span className="font-bold">Google</span>
        </button>
        <p className="text-para text-xs text-center mt-4">
          By signing up, you agree to our
          <span className="text-primary"> Terms of Service </span>an
          <span className="text-primary"> Privacy Policy</span>
        </p>
      </form>
    </section>
  );
}
