export default function HeroSection({ monthName, year }) {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: '280px' }}>
      <img
        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80"
        alt="Mountain scenery"
        className="w-full h-full object-cover"
      />

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 400 280"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon points="0,280 0,160 200,280" fill="#0ea5e9" opacity="0.93" />
        <polygon points="200,280 120,210 260,280" fill="#0284c7" opacity="0.85" />
        <polygon points="260,280 400,200 400,280" fill="#0369a1" opacity="0.80" />
      </svg>

      <div className="absolute bottom-5 right-5 text-white text-right z-10">
        <p className="text-xs tracking-[0.2em] font-medium opacity-90">{year}</p>
        <p
          className="text-2xl font-bold tracking-widest leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {monthName}
        </p>
      </div>

      <div className="absolute top-0 left-0 right-0 flex justify-center pt-2 z-10">
        <div
          className="h-4 w-56 rounded-sm opacity-70"
          style={{
            background:
              'repeating-linear-gradient(90deg, #9ca3af 0px, #9ca3af 5px, #d1d5db 5px, #d1d5db 13px)',
          }}
        />
      </div>
    </div>
  )
}
