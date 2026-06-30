export default function Contact() {
  return (
    <section
      id="contact"
      className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-7 items-end px-5 sm:px-[6vw] lg:px-[92px] py-[72px] md:py-[124px] text-left text-white"
      style={{
        background: `
          linear-gradient(135deg, rgba(242, 103, 22, 0.34) 0 12px, rgba(255, 255, 255, 0.16) 12px 20px, transparent 20px 62px),
          #141414
        `
      }}
    >
      <div>
        <img
          className="rounded-xl object-cover w-[64px] h-[64px] mb-6 border border-white/10 shadow-lg"
          src="/logo.jpg"
          alt="IMNEXT Smart Home logo"
        />
        <p className="m-0 mb-3.5 text-[0.78rem] font-black tracking-[0.14em] uppercase text-white/60">
          IMNEXT Smart Home LLC
        </p>
        <h2 className="m-0 font-serif text-[clamp(2.15rem,4vw,4rem)] font-medium leading-tight max-w-[780px]">
          Premium smart home integration for calm, connected living.
        </h2>
      </div>

      <div className="flex flex-wrap gap-3 mt-6 lg:mt-0 lg:justify-end">
        <a
          href="#schedule"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white/95 px-6 py-3 text-sm font-extrabold text-neutral-900 shadow-md hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
        >
          Schedule on Calendly
        </a>
        <a
          href="mailto:jonathan@imnext.us?subject=Smart%20Home%20Consultation"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-neutral-900 border border-white/10 px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-neutral-800 hover:-translate-y-0.5 transition-all duration-200"
        >
          Email jonathan@imnext.us
        </a>
      </div>
    </section>
  );
}
