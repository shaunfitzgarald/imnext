export default function Process() {
  const steps = [
    {
      num: "01",
      kicker: "We listen first.",
      title: "Consultation",
      description: "We map your rooms, routines, devices, priorities, and budget before touching the setup.",
    },
    {
      num: "02",
      kicker: "The invisible foundation.",
      title: "Network + Hub Plan",
      description: "We review Wi-Fi, Matter, Thread, HomePod, and Apple TV placement so automations stay dependable.",
    },
    {
      num: "03",
      kicker: "Simple control everywhere.",
      title: "Install + Organize",
      description: "Devices, rooms, scenes, cameras, and routines are connected, tested, named, and documented clearly.",
    },
    {
      num: "04",
      kicker: "Clean handoff.",
      title: "Support + Payment",
      description: "Schedule follow-ups through Calendly and use Stripe for deposits, invoices, and service payments.",
    },
  ];

  return (
    <section
      id="process"
      className="section-divider px-5 sm:px-[6vw] lg:px-[92px] py-[72px] md:py-[132px]"
      style={{
        background: `
          linear-gradient(135deg, rgba(255, 255, 255, 0.16) 0 8px, rgba(20, 20, 20, 0.08) 8px 50px),
          #de5109
        `
      }}
    >
      {/* Heading */}
      <div className="max-w-[860px] text-left mb-10 mt-8 md:mt-12">
        <p className="m-0 mb-3.5 text-[0.78rem] font-black tracking-[0.14em] uppercase text-neutral-900/70">
          The installation journey
        </p>
        <h2 className="m-0 mb-5 font-serif text-[clamp(2.15rem,4.5vw,4.9rem)] font-medium leading-[1.05] tracking-tight text-neutral-900 text-balance">
          From walkthrough to a home that responds without friction.
        </h2>
      </div>

      {/* Steps List */}
      <ol className="divide-y divide-white/20 border-y border-white/20 bg-transparent max-w-[1180px] mx-auto text-left">
        {steps.map((step, idx) => (
          <li
            key={idx}
            className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-6 md:gap-[72px] items-start py-8 md:py-12 px-2 hover:bg-white/5 transition-colors duration-300 group"
          >
            <span className="font-serif text-[2.5rem] md:text-[3.2rem] leading-none text-white font-medium group-hover:scale-105 group-hover:text-warm-2 origin-left transition-all duration-300">
              {step.num}
            </span>
            <div className="max-w-[860px]">
              <p className="m-0 mb-1.5 text-neutral-900 text-[0.84rem] font-black tracking-[0.12em] uppercase">
                {step.kicker}
              </p>
              <h3 className="m-0 mb-3 text-white text-xl md:text-2xl font-bold tracking-tight">
                {step.title}
              </h3>
              <p className="m-0 text-white/80 text-sm md:text-base leading-relaxed text-pretty">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
