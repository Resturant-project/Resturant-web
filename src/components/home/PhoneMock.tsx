const dishes = [
  { name: 'Truffle burrata', note: 'Toasted sourdough, basil oil', price: '$18', tone: 'from-[#5c3a24] to-[#2a1810]' },
  { name: 'Cedar salmon', note: 'Charred lemon, fennel, dill', price: '$32', tone: 'from-[#7a3b28] to-[#2b1610]' },
  { name: 'Charred cauliflower', note: 'Tahini, pomegranate, mint', price: '$16', tone: 'from-[#3d4a2f] to-[#1c2416]' },
]

export function PhoneMock() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px]">
      <div className="absolute -left-16 top-16 hidden rounded-2xl border border-white/10 bg-espresso/90 px-4 py-3 text-xs text-cream shadow-2xl sm:block">
        <p className="text-gold-soft">Table 12</p>
        <p>Order placed · 00:42</p>
      </div>
      <div className="absolute -right-14 bottom-24 hidden rounded-2xl border border-gold/20 bg-ink px-4 py-3 text-xs text-cream shadow-2xl sm:block">
        <p className="text-gold">Waiter called</p>
        <p>Staff acknowledged</p>
      </div>

      <div className="rounded-[2.4rem] border border-white/10 bg-black p-2 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.65)]">
        <div className="overflow-hidden rounded-[2rem] bg-espresso">
          <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-gold-soft uppercase">The Cedar Room</p>
              <p className="font-display text-lg text-cream">Table 12</p>
            </div>
            <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[10px] text-gold-soft">Live</span>
          </div>
          <div className="flex gap-2 overflow-hidden px-5 pb-4">
            {['Starters', 'Mains', 'Sides', 'Sweets'].map((item, index) => (
              <span
                key={item}
                className={`rounded-full px-3 py-1 text-[11px] ${index === 1 ? 'bg-gold text-ink' : 'bg-white/5 text-cream/70'}`}
              >
                {item}
              </span>
            ))}
          </div>
          <div className="space-y-3 px-4 pb-4">
            {dishes.map((dish) => (
              <div key={dish.name} className="flex gap-3 rounded-2xl bg-white/5 p-2.5">
                <div className={`h-14 w-14 shrink-0 rounded-xl bg-linear-to-br ${dish.tone}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate text-sm text-cream">{dish.name}</p>
                    <p className="text-sm text-gold-soft">{dish.price}</p>
                  </div>
                  <p className="truncate text-[11px] text-cream/50">{dish.note}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between bg-ink px-5 py-4">
            <div>
              <p className="text-[10px] text-cream/50">Cart · 3 items</p>
              <p className="font-display text-cream">$66.00</p>
            </div>
            <span className="rounded-full bg-gold px-4 py-2 text-xs font-medium text-ink">Call waiter</span>
          </div>
        </div>
      </div>
    </div>
  )
}
