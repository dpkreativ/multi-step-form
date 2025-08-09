import bgMobile from "@/assets/images/bg-sidebar-mobile.svg";
import iconThankYou from "@/assets/images/icon-thank-you.svg";

export default function App() {
  return (
    <main className="flex min-h-screen w-full px-5 py-24">
      <section className="bg-[var(--color-white)] h-max p-5 rounded-xl w-full max-w-[800px] mx-auto shadow-xl shadow-black/5">
        {/* Sidebar */}
        <div className="absolute top-0 left-0 w-full -z-10">
          <img src={bgMobile} alt="" />
          <div className="flex justify-center gap-10 absolute top-1/3 -translate-y-1/3 left-1/2 -translate-x-1/2 w-full">
            <div>1</div>
            <div>2</div>
            <div>3</div>
            <div>4</div>
          </div>
        </div>

        {/* Main content */}
        <div>
          {/* Fourth screen - Thank you */}
          <img src={iconThankYou} />

          <h2>Thank you!</h2>
          <p>
            Thanks for confirming your subscription! We hope you have fun using
            our platform. If you ever need support, please feel free to email us
            at support@loremgaming.com.
          </p>
        </div>

        {/* Prev / Next */}
        <div></div>
      </section>
    </main>
  );
}
