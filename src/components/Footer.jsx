export default function Footer() {
  return (
    <footer
      className="flex flex-col sm:flex-row justify-between gap-[18px] px-5 sm:px-[6vw] lg:px-[92px] py-7 text-white/50 text-[0.85rem] text-left sm:text-center"
      style={{
        background: `
          linear-gradient(135deg, rgba(242, 103, 22, 0.22) 0 10px, rgba(255, 255, 255, 0.12) 10px 16px, transparent 16px 52px),
          #141414
        `
      }}
    >
      <span>&copy; {new Date().getFullYear()} IMNEXT Smart Home LLC</span>
      <span className="font-semibold tracking-wider hover:text-white/80 transition-colors">
        imnext.us
      </span>
    </footer>
  );
}
