import { useState } from "react";

export default function Schedule() {
  const [iframeLoading, setIframeLoading] = useState(true);

  const appointments = [
    {
      duration: "Up to 3 hours",
      title: "Premium Smart Home Setup",
      description: "Best for full setup, cleanup, room scanning, automations, and customer training.",
      link: "https://calendly.com/jonathan-imnext?hide_gdpr_banner=1&utm_source=imnext.us&utm_medium=website&utm_campaign=service_booking&utm_content=IMNEXT+Package&a1=IMNEXT+Package&a2=%24299.00&a3=Up+to+3+hours"
    },
    {
      duration: "60 minutes",
      title: "Camera Setup Appointment",
      description: "Best for smart camera, doorbell, alert, room, and HomeKit Secure Video setup.",
      link: "https://calendly.com/jonathan-imnext?hide_gdpr_banner=1&utm_source=imnext.us&utm_medium=website&utm_campaign=service_booking&utm_content=Homekit+Cameras&a1=Homekit+Cameras&a2=%24100.00&a3=60+minutes"
    },
    {
      duration: "30 minutes",
      title: "HomeKit System Check",
      description: "Best for reviewing an existing Apple Home setup and identifying reliability issues.",
      link: "https://calendly.com/jonathan-imnext?hide_gdpr_banner=1&utm_source=imnext.us&utm_medium=website&utm_campaign=service_booking&utm_content=Homekit+Systems+Check&a1=Homekit+Systems+Check&a2=%2425.00&a3=30+minutes"
    }
  ];

  return (
    <section
      id="schedule"
      className="section-divider px-5 sm:px-[6vw] lg:px-[92px] py-[72px] md:py-[132px]"
      style={{
        background: `
          linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0 10px, rgba(255, 255, 255, 0.04) 10px 17px, transparent 17px 52px),
          linear-gradient(180deg, #ff8a22 0%, #f26716 100%)
        `
      }}
    >
      {/* Heading */}
      <div className="max-w-[860px] mx-auto text-center mb-10 mt-8 md:mt-12">
        <p className="m-0 mb-3.5 text-[0.78rem] font-black tracking-[0.14em] uppercase text-neutral-900/70">
          Start your evolution
        </p>
        <h2 className="m-0 mb-5 font-serif text-[clamp(2.15rem,4.5vw,4.9rem)] font-medium leading-[1.05] tracking-tight text-neutral-900 text-balance">
          Book your IMNEXT smart home consultation.
        </h2>
        <p className="m-0 mx-auto max-w-[620px] text-neutral-900/80 text-[1.08rem] leading-relaxed text-pretty">
          Pick the appointment that matches the service you want, then choose a time on Calendly.
        </p>
      </div>

      {/* Appointment grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 max-w-[1180px] mx-auto mb-10">
        {appointments.map((app, idx) => (
          <article
            key={idx}
            className="relative flex flex-col justify-start min-h-[250px] border border-white/15 rounded-lg bg-gradient-to-b from-neutral-900/90 to-neutral-950/98 p-6 shadow-2xl text-left overflow-hidden group"
          >
            <div className="absolute top-0 inset-x-0 h-[6px] bg-gradient-to-r from-white via-brand-orange to-white opacity-80" />
            
            <span className="text-[0.78rem] font-black tracking-[0.12em] uppercase text-warm-2 mb-4">
              {app.duration}
            </span>
            
            <h3 className="text-white text-lg font-bold mb-3 group-hover:text-warm-2 transition-colors duration-200">
              {app.title}
            </h3>
            
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              {app.description}
            </p>

            <a
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white/95 px-5 py-2.5 text-xs font-black text-neutral-900 hover:bg-white hover:-translate-y-0.5 mt-auto transition-all duration-200"
              href={app.link}
              target="_blank"
              rel="noopener"
            >
              Book {app.title.replace(" Appointment", "")}
            </a>
          </article>
        ))}
      </div>

      {/* Iframe Frame with loading spinner */}
      <div className="relative overflow-hidden border border-white/30 rounded-xl bg-white shadow-2xl max-w-[1180px] mx-auto min-h-[760px]">
        {iframeLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 transition-opacity duration-300">
            {/* Premium Loader */}
            <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-neutral-500 font-bold text-sm">Loading scheduler...</p>
          </div>
        )}
        <iframe
          src="https://calendly.com/jonathan-imnext"
          title="Schedule an IMNEXT Smart Home consultation on Calendly"
          className="w-full min-h-[760px] border-0 bg-white block"
          onLoad={() => setIframeLoading(false)}
          loading="lazy"
        />
      </div>

      <p className="m-0 mt-5 text-center text-white/85 text-sm">
        If the calendar does not load,{" "}
        <a
          href="https://calendly.com/jonathan-imnext"
          target="_blank"
          rel="noopener"
          className="text-neutral-900 font-black underline underline-offset-2 hover:text-white transition-colors"
        >
          open Calendly in a new tab
        </a>
        .
      </p>
    </section>
  );
}
