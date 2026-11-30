export function Footer() {
  return (
    <footer className="bg-espresso text-cream/70 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-light text-lg tracking-widest text-cream">AWESOME</span>
        <p className="text-sm">Specialty Coffee</p>
        <p className="text-xs">&copy; {new Date().getFullYear()} Awesome Cafe</p>
      </div>
    </footer>
  )
}
