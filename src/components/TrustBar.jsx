const items = [
  {
    title: 'Quality Assured',
    text: 'International standard quality control.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="24" cy="24" r="14" />
        <path d="M18 24.5 22 28.5 30 19.5" />
      </svg>
    ),
  },
  {
    title: 'Consistent Taste',
    text: 'Expert blending & quality consistency.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M16 18h16v18H16z" />
        <path d="M20 18v-4h8v4" />
        <path d="M22 26h4" />
      </svg>
    ),
  },
  {
    title: 'On-Time Delivery',
    text: 'Reliable logistics & timely dispatch.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="24" cy="24" r="14" />
        <path d="M24 16v9l6 3.5" />
      </svg>
    ),
  },
  {
    title: 'Business Partner',
    text: 'Long term partnerships you can count on.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="18" cy="20" r="5" />
        <circle cx="30" cy="20" r="5" />
        <path d="M10 34c1.5-5 5-8 8-8s6.5 3 8 8" />
        <path d="M22 34c1.5-5 5-8 8-8s6.5 3 8 8" />
      </svg>
    ),
  },
]

function TrustBar() {
  return (
    <section className="trust-bar">
      <div className="container trust-grid">
        {items.map((item) => (
          <div className="trust-item" key={item.title}>
            <div className="trust-item__icon" aria-hidden="true">
              {item.icon}
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TrustBar
