export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-16">
      <div className="container grid md:grid-cols-3 gap-10 text-sm">
        <div>
          <h5 className="mb-3 font-medium">Maya Reynolds, PsyD</h5>
          <p>Private Therapy Practice</p>
        </div>

        <div>
          <p>© {new Date().getFullYear()}</p>
        </div>

        <div className="text-right">
          <p>Book a Consultation</p>
        </div>
      </div>
    </footer>
  );
}
