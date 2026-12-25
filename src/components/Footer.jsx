export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500">
        <p className="font-medium text-slate-700">Step by Step — Sarajevo Accessibility Map</p>
        <p>
          Final project for CS412 Web Application Development · Team: Dejan Sučić, Ozan Yavuz
          Kuyucak, Isa Tahlović
        </p>
        <p className="mt-2">
          Map data © OpenStreetMap contributors. Accessibility information is community-provided —
          please verify before relying on it.
        </p>
      </div>
    </footer>
  )
}