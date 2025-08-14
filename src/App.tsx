import bgMobile from "@/assets/images/bg-sidebar-mobile.svg";
import iconThankYou from "@/assets/images/icon-thank-you.svg";
import { useState } from "react";
import { type FormData, initialFormData } from "@/schema";

export default function App() {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const [activeTab, setActiveTab] = useState<number>(1);

  return (
    <main className="flex min-h-screen px-5 w-full">
      <section className="bg-[var(--color-white)] h-max mt-24 p-5 rounded-xl w-full max-w-[800px] mx-auto shadow-xl shadow-black/5">
        {/* Sidebar */}
        <div className="">
          <img
            src={bgMobile}
            alt=""
            className="absolute top-0 left-0 w-full -z-10"
          />
          <div className="flex font-bold text-[var(--color-blue-300)] justify-center gap-5 absolute top-8 left-1/2 -translate-x-1/2 w-full">
            <button
              onClick={() => setActiveTab(1)}
              className={`p-2 w-10 h-10 flex justify-center border border-[var(--color-blue-300)] rounded-full ${
                activeTab === 1
                  ? "bg-[var(--color-blue-300)] text-[var(--color-blue-950)]"
                  : ""
              }`}
            >
              1
            </button>
            <button
              onClick={() => setActiveTab(2)}
              className={`p-2 w-10 h-10 flex justify-center border border-[var(--color-blue-300)] rounded-full ${
                activeTab === 2
                  ? "bg-[var(--color-blue-300)] text-[var(--color-blue-950)]"
                  : ""
              }`}
            >
              2
            </button>
            <button
              onClick={() => setActiveTab(3)}
              className={`p-2 w-10 h-10 flex justify-center border border-[var(--color-blue-300)] rounded-full ${
                activeTab === 3
                  ? "bg-[var(--color-blue-300)] text-[var(--color-blue-950)]"
                  : ""
              }`}
            >
              3
            </button>
            <button
              onClick={() => setActiveTab(4)}
              className={`p-2 w-10 h-10 flex justify-center border border-[var(--color-blue-300)] rounded-full ${
                activeTab === 4
                  ? "bg-[var(--color-blue-300)] text-[var(--color-blue-950)]"
                  : ""
              }`}
            >
              4
            </button>
          </div>
        </div>

        {/* Main content */}
        <form>
          {/* First Screen */}
          <div className={activeTab === 1 ? "flex flex-col gap-3" : "hidden"}>
            <h2 className="text-xl font-bold text-[var(--color-blue-950)]">
              Personal info
            </h2>
            <p className="text-[var(--color-grey-500)]">
              Please provide your name, email address, and phone number.
            </p>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="fullName"
                className="text-[var(--color-blue-950)]"
              >
                Name
              </label>
              <input
                type="text"
                id="fullName"
                placeholder="eg. Stephen King"
                className="border border-[var(--color-grey-500)] rounded p-2"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="emailAddress"
                className="text-[var(--color-blue-950)]"
              >
                Email Address
              </label>
              <input
                type="email"
                id="emailAddress"
                placeholder="eg. stephenking@lorem.com"
                className="border border-[var(--color-grey-500)] rounded p-2"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="phoneNumber"
                className="text-[var(--color-blue-950)]"
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="phoneNumber"
                placeholder="eg. +1 234 567 890"
                className="border border-[var(--color-grey-500)] rounded p-2"
              />
            </div>
          </div>
          {/* Second Screen */}
          <div className={activeTab === 2 ? "block" : "hidden"}></div>
          {/* Third Screen */}
          <div className={activeTab === 3 ? "block" : "hidden"}></div>
          {/* Fourth screen - Thank you */}
          <div
            className={
              activeTab === 4
                ? "flex flex-col items-center gap-5 py-16 text-center"
                : "hidden"
            }
          >
            <img src={iconThankYou} />

            <h2 className="text-xl font-bold text-[var(--color-blue-950)]">
              Thank you!
            </h2>
            <p className="text-[var(--color-grey-500)]">
              Thanks for confirming your subscription! We hope you have fun
              using our platform. If you ever need support, please feel free to
              email us at support@loremgaming.com.
            </p>
          </div>
        </form>

        {/* Prev / Next */}
        <div className="bg-white p-5 flex justify-between gap-5 absolute bottom-0 left-0 w-full">
          <button
            disabled={activeTab === 1}
            onClick={() => setActiveTab(activeTab - 1)}
            className={`${
              activeTab === 1
                ? "opacity-0"
                : activeTab > 3
                ? "hidden"
                : "p-2 w-24 h-10 flex justify-center text-[var(--color-grey-500)]"
            }`}
          >
            Go back
          </button>
          <button
            onClick={() => setActiveTab(activeTab + 1)}
            className={` ${
              activeTab === 4
                ? "hidden"
                : "p-2 w-24 h-10 flex justify-center bg-[var(--color-blue-950)] text-white rounded"
            }`}
          >
            Next Step
          </button>
        </div>
      </section>
    </main>
  );
}
