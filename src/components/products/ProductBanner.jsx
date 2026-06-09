/**
 * ProductBanner.jsx — Full-width dark Xbox hero section
 *
 * Mobile: image on top, text below
 * Desktop: image left with callout labels, copy right
 */
const callouts = [
  { label: "12 TERAFLOPS", side: "left", pos: "top-[6%]" },
  { label: "TRUE 4K GAMING & 8K GAMING", side: "left", pos: "bottom-[18%]" },
  { label: "1TB SPACE SSD", side: "right", pos: "top-[10%]" },
  { label: "UPTO 120 FPS GAMING", side: "right", pos: "top-[42%]" },
  { label: "SMOOTH JOYSTICK SILENT", side: "right", pos: "bottom-[22%]" },
];

const ProductBanner = () => (
  <section className="xbox-banner w-screen relative left-1/2 -translate-x-1/2 mb-2xl">
    <div className="max-w-[1600px] mx-auto px-md sm:px-lg lg:px-xl py-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
        <div className="xbox-banner__visual relative mx-auto w-full max-w-md lg:max-w-none">
          <img
            src="https://pngimg.com/uploads/xbox/xbox_PNG101377.png"
            alt="Xbox Series X"
            className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[440px] mx-auto object-contain"
          />
          {callouts.map(({ label, side, pos }) => (
            <div key={label} className={`xbox-callout xbox-callout--${side} ${pos} hidden sm:flex`}>
              {side === "left" && <span className="xbox-callout__line" />}
              <span className="xbox-callout__label">{label}</span>
              {side === "right" && <span className="xbox-callout__line" />}
            </div>
          ))}
        </div>

        <div className="text-center lg:text-left">
          <h2 className="heading-lg text-white uppercase">
            Play <span className="text-primary">More</span> and Wait Less
          </h2>
          <p className="mt-lg text-small text-gray-300 uppercase max-w-lg mx-auto lg:mx-0">
            Experience gaming like never before with Xbox&apos;s cutting-edge technology.
            With lightning-fast load times and seamless performance, you&apos;ll spend less
            time waiting and more time immersed in your favorite games battling opponents.
          </p>
          <div className="mt-xl flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-md">
            <button type="button" className="btn-primary uppercase">Shop Now</button>
            <button type="button" className="btn-ghost text-white uppercase">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ProductBanner;
