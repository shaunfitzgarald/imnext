export default function Hero() {
  return (
    <section className="relative grid min-h-[92vh] items-end overflow-hidden px-5 sm:px-[6vw] lg:px-[92px] pt-[140px] pb-[72px] md:pb-[120px]" aria-label="Premium smart home hero">
      {/* Hero Background overlay and Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center -z-10 transition-transform duration-1000 ease-out scale-100 hover:scale-102"
        style={{
          backgroundImage: `
            linear-gradient(180deg, rgba(242, 103, 22, 0.02) 0%, rgba(242, 103, 22, 0.45) 64%, #f26716 100%),
            linear-gradient(90deg, rgba(255, 138, 34, 0.94) 0%, rgba(242, 103, 22, 0.68) 44%, rgba(20, 20, 20, 0.08) 100%),
            url("/background.jpg")
          `
        }}
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative max-w-[760px] text-left animate-fade-in duration-700">
        <p className="m-0 mb-3.5 text-[0.78rem] font-black tracking-[0.14em] uppercase text-neutral-900/75 animate-slide-up [animation-delay:100ms]">
          The anticipatory home
        </p>
        
        <h1 className="m-0 mb-5 font-serif text-[clamp(2.8rem,7.5vw,6.5rem)] font-medium leading-[0.94] tracking-tight text-neutral-900 animate-slide-up [animation-delay:200ms] text-balance">
          Technology you feel before you notice.
        </h1>
        
        <p className="m-0 mb-7 max-w-[560px] text-neutral-900/80 text-[clamp(1.08rem,1.8vw,1.28rem)] font-normal leading-relaxed animate-slide-up [animation-delay:300ms] text-pretty">
          IMNEXT architects calm, Apple-native smart homes where lighting, security, comfort, and daily routines work quietly in the background.
        </p>
        
        <div className="flex flex-wrap gap-3.5 animate-slide-up [animation-delay:400ms]">
          <a
            href="#schedule"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-neutral-900 border border-transparent px-5 sm:px-7 py-3 text-sm font-extrabold text-white shadow-lg hover:bg-neutral-800 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
          >
            Start Your Setup
          </a>
          <a
            href="#experience"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white/90 border border-white/20 px-5 sm:px-7 py-3 text-sm font-extrabold text-neutral-900 shadow-md hover:bg-white hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
          >
            Explore Experience
          </a>
        </div>
      </div>
    </section>
  );
}
