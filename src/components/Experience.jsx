export default function Experience() {
  const pills = [
    "Apple Home",
    "Siri",
    "HomeKit Secure Video",
    "Matter Ready",
    "Stripe Payments",
  ];

  return (
    <section
      id="experience"
      className="section-divider relative grid min-h-[58vh] align-content-center justify-items-center text-center px-5 sm:px-[6vw] lg:px-[92px] py-[72px] md:py-[132px]"
      aria-label="Certified specialist approach"
    >
      <div className="max-w-[900px] w-full mt-8 md:mt-12">
        <p className="m-0 mb-3.5 text-[0.78rem] font-black tracking-[0.14em] uppercase text-neutral-900/70">
          Certified specialist approach
        </p>
        
        <h2 className="m-0 mb-6 font-serif text-[clamp(2.15rem,4.5vw,4.9rem)] font-medium leading-[1.05] tracking-tight text-neutral-900 text-balance">
          Native Apple Home integration, designed around the way you live.
        </h2>
        
        <div className="flex flex-wrap justify-center gap-2.5 mt-8" aria-label="Smart home platform capabilities">
          {pills.map((pill, idx) => (
            <span
              key={idx}
              className="px-4 py-3 text-sm font-extrabold text-neutral-700 bg-white/90 border border-neutral-900/10 rounded-lg shadow-sm hover:bg-neutral-900 hover:text-white hover:border-transparent hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 cursor-default"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
