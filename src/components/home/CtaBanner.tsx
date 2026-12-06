import { Button } from '../ui/Button'

export function CtaBanner() {
  return (
    <section className="bg-paper px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink px-8 py-14 text-center text-cream sm:px-16">
        <p className="text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase">For restaurant teams</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl sm:text-5xl">
          Stand up your tables. Guests will already know what to do.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-cream/60 sm:text-base">
          Create a workspace, add your menu, print QR codes, and put a live floor in the guest’s browser.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/signup" size="lg">
            Create restaurant account
          </Button>
          <Button to="/contact" variant="ghost" size="lg" className="border border-white/10">
            Talk to us
          </Button>
        </div>
      </div>
    </section>
  )
}
