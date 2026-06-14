import './globals.css';

export const metadata = {
  title: 'U.S.A Auto Care — Alawwa',
  description: 'Car repair and maintenance on Colombo-Kandy Road, Alawwa. Full service, hybrid, AC, oil change.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
          <div className="container h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-brand-blue grid place-items-center text-white font-bold">US</div>
              <div>
                <div className="font-semibold leading-none">U.S.A AUTO CARE</div>
                <div className="text-xs text-zinc-500">Alawwa • Colombo-Kandy Rd</div>
              </div>
            </div>
            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#services" className="hover:text-brand-blue">Services</a>
              <a href="#about" className="hover:text-brand-blue">About</a>
              <a href="#reviews" className="hover:text-brand-blue">Reviews</a>
              <a href="#contact" className="hover:text-brand-blue">Contact</a>
            </nav>
            <a href="tel:+94773995399" className="text-sm font-medium text-brand-red">077 399 5399</a>
          </div>
        </header>
        {children}
        <footer className="border-t mt-20">
          <div className="container py-10 text-sm text-zinc-600 flex flex-col md:flex-row justify-between gap-4">
            <p>© {new Date().getFullYear()} U.S.A Auto Care, Alawwa. All rights reserved.</p>
            <p>76RQ+72 Alawwa • <a className="underline" href="https://usaautocare.blogspot.com" target="_blank">usaautocare.blogspot.com</a></p>
          </div>
        </footer>
      </body>
    </html>
  )
}
