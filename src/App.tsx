import bgMobile from "@/assets/images/bg-sidebar-mobile.svg";
import iconThankYou from "@/assets/images/icon-thank-you.svg";
import iconArcade from "@/assets/images/icon-arcade.svg";
import iconAdvanced from "@/assets/images/icon-advanced.svg";
import iconPro from "@/assets/images/icon-pro.svg";
import { useState } from "react";
import { type FormData, initialFormData } from "@/schema";

export default function App() {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const [activeTab, setActiveTab] = useState<number>(1);

  return (
    <main className="flex min-h-screen h-full px-5 w-full">
      <section className="bg-[var(--color-white)] h-max my-24 p-5 rounded-xl w-full max-w-[800px] mx-auto shadow-xl shadow-black/5">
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
          <div className={activeTab === 2 ? "flex flex-col gap-3" : "hidden"}>
            <h2 className="text-xl font-bold text-[var(--color-blue-950)]">
              Select your plan
            </h2>
            <p className="text-[var(--color-grey-500)]">
              You have the option of monthly or yearly billing.
            </p>

            <div className="flex flex-col gap-2">
              {/* Arcade Plan */}
              <label className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-[var(--color-blue-600)] has-[:checked]:border-[var(--color-blue-600)] has-[:checked]:bg-[var(--color-grey-100)]">
                <input
                  type="radio"
                  name="plan"
                  value="arcade"
                  className="w-5 h-5 text-[var(--color-blue-600)] opacity-0 absolute"
                  checked={formData.plan.type === "arcade"}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      plan: { ...prev.plan, type: "arcade" },
                    }))
                  }
                />
                <img src={iconArcade} alt="" />
                <div className="flex-1">
                  <h3 className="font-medium text-[var(--color-blue-950)]">
                    Arcade
                  </h3>
                  <p className="text-sm text-[var(--color-grey-500)]">
                    {formData.plan.billing === "monthly" ? "$9/mo" : "$90/yr"}
                  </p>
                  {formData.plan.billing === "yearly" && (
                    <p className="text-[var(--color-blue-950)] text-sm">
                      2 months free
                    </p>
                  )}
                </div>
              </label>

              {/* Advanced Plan */}
              <label className="flex items-center gap-4 p-4 border border-[var(--color-grey-500)] rounded-lg cursor-pointer hover:border-[var(--color-blue-600)] has-[:checked]:border-[var(--color-blue-950)] has-[:checked]:bg-[var(--color-blue-100)]">
                <input
                  type="radio"
                  name="plan"
                  value="advanced"
                  className="w-5 h-5 text-[var(--color-blue-600)] opacity-0 absolute"
                  checked={formData.plan.type === "advanced"}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      plan: { ...prev.plan, type: "advanced" },
                    }))
                  }
                />
                <img src={iconAdvanced} alt="" />
                <div className="flex-1">
                  <h3 className="font-medium text-[var(--color-blue-950)]">
                    Advanced
                  </h3>
                  <p className="text-sm text-[var(--color-grey-500)]">
                    {formData.plan.billing === "monthly" ? "$12/mo" : "$120/yr"}
                  </p>
                  {formData.plan.billing === "yearly" && (
                    <p className="text-[var(--color-blue-950)] text-sm">
                      2 months free
                    </p>
                  )}
                </div>
              </label>

              {/* Pro Plan */}
              <label className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-[var(--color-blue-600)] has-[:checked]:border-[var(--color-blue-600)] has-[:checked]:bg-[var(--color-grey-100)]">
                <input
                  type="radio"
                  name="plan"
                  value="pro"
                  className="w-5 h-5 text-[var(--color-blue-600)] opacity-0 absolute"
                  checked={formData.plan.type === "pro"}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      plan: { ...prev.plan, type: "pro" },
                    }))
                  }
                />
                <img src={iconPro} alt="" />
                <div className="flex-1">
                  <h3 className="font-medium text-[var(--color-blue-950)]">
                    Pro
                  </h3>
                  <p className="text-sm text-[var(--color-grey-500)]">
                    {formData.plan.billing === "monthly" ? "$15/mo" : "$150/yr"}
                  </p>
                  {formData.plan.billing === "yearly" && (
                    <p className="text-[var(--color-blue-950)] text-sm">
                      2 months free
                    </p>
                  )}
                </div>
              </label>
            </div>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 p-4 mt-6 bg-[var(--color-grey-100)] rounded-lg">
              <span
                className={`font-medium ${
                  formData.plan.billing === "monthly"
                    ? "text-[var(--color-blue-950)]"
                    : "text-[var(--color-grey-500)]"
                }`}
              >
                Monthly
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={formData.plan.billing === "yearly"}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      plan: {
                        ...prev.plan,
                        billing:
                          prev.plan.billing === "monthly"
                            ? "yearly"
                            : "monthly",
                      },
                    }))
                  }
                />
                <div className="w-10 h-5 bg-[var(--color-blue-950)] rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
              </label>
              <span
                className={`font-medium ${
                  formData.plan.billing === "yearly"
                    ? "text-[var(--color-blue-950)]"
                    : "text-[var(--color-grey-500)]"
                }`}
              >
                Yearly
              </span>
            </div>
          </div>

          {/* Third Screen */}
          <div className={activeTab === 3 ? "block" : "hidden"}>
            <h2 className="text-xl font-bold text-[var(--color-blue-950)]">
              Pick add-ons
            </h2>
            <p className="text-[var(--color-grey-500)]">
              Add-ons help enhance your gaming experience.
            </p>
            <div className="flex flex-col gap-2">
              {/* Online service */}
              <label className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-[var(--color-blue-600)] has-[:checked]:border-[var(--color-blue-600)] has-[:checked]:bg-[var(--color-grey-100)]">
                <input
                  type="checkbox"
                  name="onlineService"
                  value="onlineService"
                  className="w-5 h-5 text-[var(--color-blue-600)]"
                  checked={formData.addOns.onlineService}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      addOns: {
                        ...prev.addOns,
                        onlineService: !prev.addOns.onlineService,
                      },
                    }))
                  }
                />
                <div className="flex-1">
                  <h3 className="font-medium text-[var(--color-blue-950)]">
                    Online service
                  </h3>
                  <p className="text-sm text-[var(--color-grey-500)]">
                    Access to multiplayer games
                  </p>
                </div>

                <p className="text-[var(--color-blue-950)] text-sm">
                  {formData.plan.billing === "monthly" ? "+$1/mo" : "+$10/yr"}
                </p>
              </label>

              {/* Larger storage */}
              <label className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-[var(--color-blue-600)] has-[:checked]:border-[var(--color-blue-600)] has-[:checked]:bg-[var(--color-grey-100)]">
                <input
                  type="checkbox"
                  name="largerStorage"
                  value="largerStorage"
                  className="w-5 h-5 text-[var(--color-blue-600)]"
                  checked={formData.addOns.largerStorage}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      addOns: {
                        ...prev.addOns,
                        largerStorage: !prev.addOns.largerStorage,
                      },
                    }))
                  }
                />
                <div className="flex-1">
                  <h3 className="font-medium text-[var(--color-blue-950)]">
                    Larger storage
                  </h3>
                  <p className="text-sm text-[var(--color-grey-500)]">
                    Extra 1TB of cloud save
                  </p>
                </div>

                <p className="text-[var(--color-blue-950)] text-sm">
                  {formData.plan.billing === "monthly" ? "+$2/mo" : "+$20/yr"}
                </p>
              </label>

              {/* Customizable profile */}
              <label className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-[var(--color-blue-600)] has-[:checked]:border-[var(--color-blue-600)] has-[:checked]:bg-[var(--color-grey-100)]">
                <input
                  type="checkbox"
                  name="customizableProfile"
                  value="customizableProfile"
                  className="w-5 h-5 text-[var(--color-blue-600)]"
                  checked={formData.addOns.customizableProfile}
                  onChange={() =>
                    setFormData((prev) => ({
                      ...prev,
                      addOns: {
                        ...prev.addOns,
                        customizableProfile: !prev.addOns.customizableProfile,
                      },
                    }))
                  }
                />
                <div className="flex-1">
                  <h3 className="font-medium text-[var(--color-blue-950)]">
                    Customizable profile
                  </h3>
                  <p className="text-sm text-[var(--color-grey-500)]">
                    Custom theme on your profile
                  </p>
                </div>

                <p className="text-[var(--color-blue-950)] text-sm">
                  {formData.plan.billing === "monthly" ? "+$2/mo" : "+$20/yr"}
                </p>
              </label>
            </div>
          </div>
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
        <div className="bg-white p-5 flex justify-between gap-5 fixed bottom-0 left-0 w-full">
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
