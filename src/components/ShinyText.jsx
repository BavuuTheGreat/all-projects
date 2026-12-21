// From React Bits (reactbits.dev) — ShinyText.
export default function ShinyText({ text, speed = 3, className = "" }) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent animate-shine ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(120deg, #111 40%, #a3a3a3 50%, #111 60%)",
        backgroundSize: "200% 100%",
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  )
}
