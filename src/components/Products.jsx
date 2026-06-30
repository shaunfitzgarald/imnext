export default function Products() {
  const products = [
    {
      category: "Home Hubs",
      title: "HomePod, HomePod mini, Apple TV 4K",
      description: "The foundation for remote access, automations, Matter support, Siri control, Intercom, scenes, and secure home sharing.",
    },
    {
      category: "Smart Lighting",
      title: "Nanoleaf, Philips Hue, GE Cync",
      description: "Bulbs, lightstrips, lamps, switches, scenes, adaptive routines, and voice-controlled ambience for each room.",
    },
    {
      category: "Cameras",
      title: "Logitech Circle View, Eve Cam",
      description: "HomeKit-enabled cameras, doorbells, live views, activity notifications, and privacy-focused room monitoring.",
    },
    {
      category: "Locks & Entry",
      title: "Level Lock, Aqara, Home Key",
      description: "Door locks, entry access, guest permissions, garage routines, arrival scenes, and bedtime lock automations.",
    },
    {
      category: "Climate",
      title: "ecobee, Eve Weather, Air Quality",
      description: "Thermostats, temperature sensors, air quality monitors, humidity readings, and comfort automations.",
    },
    {
      category: "Power",
      title: "Eve Energy, Outlets, Smart Plugs",
      description: "Smart outlets, outdoor plugs, energy tracking, appliance control, and Siri-triggered routines.",
    },
    {
      category: "Sensors",
      title: "Presence, Motion, Contact, Water",
      description: "Presence sensors, motion sensors, contact sensors, leak detection, and room-based automation triggers.",
    },
    {
      category: "Automations",
      title: "Blinds, Vacuums, Fans, Garage Doors",
      description: "Apple Home scenes and automations for daily routines like closing blinds, starting fans, or shutting the garage.",
    },
  ];

  return (
    <section
      id="products"
      className="section-divider px-5 sm:px-[6vw] lg:px-[92px] py-[72px] md:py-[132px]"
      style={{
        background: `
          linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0 10px, rgba(255, 255, 255, 0.04) 10px 17px, transparent 17px 52px),
          linear-gradient(180deg, #ff8a22 0%, #f26716 100%)
        `
      }}
    >
      {/* Heading */}
      <div className="max-w-[860px] text-left mb-[34px] mt-8 md:mt-12">
        <p className="m-0 mb-3.5 text-[0.78rem] font-black tracking-[0.14em] uppercase text-neutral-900/70">
          Apple Home product ecosystem
        </p>
        
        <h2 className="m-0 mb-5 font-serif text-[clamp(2.15rem,4.5vw,4.9rem)] font-medium leading-[1.05] tracking-tight text-neutral-900 text-balance">
          Smart home products selected around Apple Home, Matter, privacy, and reliable daily control.
        </h2>
        
        <p className="m-0 max-w-[620px] text-neutral-900/80 text-[1.08rem] leading-relaxed text-pretty">
          IMNEXT helps plan, organize, and install Apple Home-compatible product categories like hubs, lighting, locks, cameras, sensors, plugs, thermostats, and automations.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {products.map((p, idx) => (
          <article
            key={idx}
            className="relative flex flex-col justify-end min-h-[300px] border border-white/10 rounded-lg bg-gradient-to-b from-neutral-900/85 to-neutral-950/95 p-6 shadow-2xl text-left overflow-hidden transition-all duration-300 hover:-translate-y-1 group"
          >
            {/* Colored top gradient stripe */}
            <div className="absolute top-0 inset-x-0 h-[5px] bg-gradient-to-r from-white via-brand-orange to-white opacity-80 group-hover:opacity-100 transition-opacity duration-200" />
            
            <span className="mb-auto text-[0.78rem] font-black tracking-[0.12em] uppercase text-warm-2">
              {p.category}
            </span>
            
            <h3 className="text-white text-lg font-bold mt-12 mb-2 group-hover:text-warm-2 transition-colors duration-200">
              {p.title}
            </h3>
            
            <p className="text-neutral-400 text-sm leading-relaxed">
              {p.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
