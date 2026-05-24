function Marquee() {
  const logos = ["🔥", "⚡", "🚀", "💻", "🌐"]

  return (
    <div className="marquee">
      <div className="track">
        {logos.map((logo, index) => (
          <span key={index} className="logo">
            {logo}
          </span>
        ))}

        {/* duplicate for infinite effect */}
        {logos.map((logo, index) => (
          <span key={"dup-" + index} className="logo">
            {logo}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee