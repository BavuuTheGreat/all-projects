import Image from "next/image"

// The "Today's offer" panel and plates, cut out of the original banner (BG.png)
// with a transparent background, so the text behind it can move.
import Offer from "../../images/hero-offer.webp"

// One phrase of the moving background text, in the banner's colours.
const PHRASE = [
  { text: "Fresh", color: "text-[#f7d2c8]" },
  { text: "Fast", color: "text-[#f7d2c8]" },
  { text: "Delivered!", color: "text-[#dbd7d4]" },
  { text: "·", color: "text-[#f7d2c8]" },
  { text: "Say", color: "text-[#f7d2c8]" },
  { text: "Cheese", color: "text-[#dbd7d4]" },
  { text: "·", color: "text-[#f7d2c8]" },
]
const REPEATS = 3

// Rows alternate direction and start at different points of the phrase so
// the words don't line up in columns.
const ROWS = [
  { reverse: true, offset: 4 },
  { reverse: false, offset: 0 },
  { reverse: true, offset: 4 },
  { reverse: false, offset: 0 },
  { reverse: true, offset: 4 },
]

function MarqueeRow({ reverse, offset }) {
  const phrase = [...PHRASE.slice(offset), ...PHRASE.slice(0, offset)]
  // The words appear twice; the animation slides by exactly one copy.
  const words = Array.from({ length: REPEATS * 2 }, () => phrase).flat()

  return (
    <div
      className={`flex w-max gap-[2cqw] whitespace-nowrap font-display text-[12cqw] leading-[0.85] uppercase ${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      }`}
    >
      {words.map((word, index) => (
        <span key={index} className={word.color}>
          {word.text}
        </span>
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section
      aria-label="Today's offer"
      className="@container relative aspect-[4320/1710] w-full overflow-hidden bg-[#f5f1ea]"
    >
      {/* Moving background text, purely decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[-15%] left-[-20%] flex w-[140%] -rotate-6 flex-col justify-center select-none"
      >
        {ROWS.map((row, index) => (
          <MarqueeRow key={index} {...row} />
        ))}
      </div>

      <Image
        src={Offer}
        alt="Today's offer: Steak Society"
        priority
        fill
        sizes="100vw"
        className="object-cover"
      />
    </section>
  )
}
