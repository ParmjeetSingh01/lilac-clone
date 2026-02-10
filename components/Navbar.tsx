export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container flex items-center justify-between py-5">
        <h1 className="font-semibold text-lg tracking-wide">
          Maya Reynolds
        </h1>

        <nav className="hidden md:flex gap-10 text-sm">
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">FAQ</a>
          <a href="#">Contact</a>
        </nav>

        <button className="btn-primary">Book a Session</button>
      </div>
    </header>
  );
}
