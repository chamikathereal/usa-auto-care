import Image from 'next/image';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Phone, MapPin, Clock, Star, Wrench, Droplets, Fan, BatteryCharging, CheckCircle2 } from 'lucide-react';

const services = [
  { title: 'Full Service', desc: '30-point inspection, filters, fluids, brakes, safety check.', img: '/images/full-service.webp', icon: CheckCircle2 },
  { title: 'Body Wash & Detailing', desc: 'Foam wash, interior vacuum, wax, tyre shine.', img: '/images/body-wash.webp', icon: Droplets },
  { title: 'Mechanical Repair', desc: 'Engine, suspension, brakes, clutch & gearbox work.', img: '/images/mechanical.webp', icon: Wrench },
  { title: 'Hybrid Repair', desc: 'Hybrid battery diagnostics, inverter & cooling service.', img: '/images/hybrid.webp', icon: BatteryCharging },
  { title: 'A/C Repair', desc: 'Gas refill, leak test, compressor & cooling performance.', img: '/images/ac-repair.webp', icon: Fan },
  { title: 'Oil Change', desc: 'Genuine oils, filter replacement, quick 20-min service.', img: '/images/oil-change.webp', icon: Droplets },
];

const reviews = [
  { name: 'Nuwan P.', text: 'Very honest service. Fixed my Aqua hybrid battery issue same day.', stars: 5 },
  { name: 'Shanika R.', text: 'Best wash in Alawwa. Car looks brand new.', stars: 5 },
  { name: 'Dilshan', text: 'Fair price for full service. Explained everything clearly.', stars: 4 },
];

export default function Page() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <Image src="/images/hero.webp" alt="U.S.A Auto Care garage" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />
        </div>
        <div className="relative container py-24 md:py-32 text-white">
          <Badge>4.3 ★ (25 reviews)</Badge>
          <h1 className="text-5xl md:text-7xl font-bold mt-4 leading-[0.9]">U.S.A AUTO CARE</h1>
          <p className="mt-4 text-lg text-zinc-200 max-w-xl">Car repair & maintenance on Colombo - Kandy Road, Alawwa. All vehicles — petrol, diesel, hybrid.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+94773995399"><Button size="lg">Call Now</Button></a>
            <a href="https://maps.google.com/?q=Colombo - Kandy Road, Alawwa" target="_blank"><Button variant="outline" size="lg" className="bg-white/10 text-white border-white/30 hover:bg-white/20">Get Directions</Button></a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-300">
            <span className="flex items-center gap-2"><MapPin size={16}/> Colombo - Kandy Rd, Alawwa</span>
            <span className="flex items-center gap-2"><Clock size={16}/> Opens 7 AM Mon–Sat</span>
            <span className="flex items-center gap-2"><Phone size={16}/> 077 399 5399</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Our Services</h2>
            <p className="text-zinc-600 mt2">One stop shop for everything your car needs.</p>
          </div>
          <Badge className="hidden md:inline-flex">All vehicle makes</Badge>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map(s => (
            <Card key={s.title} className="overflow-hidden group">
              <div className="relative h-48">
                <Image src={s.img} alt={s.title} fill className="object-cover group-hover:scale-105 transition" />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <s.icon className="text-brand-blue" size={20}/>
                  <h3 className="font-semibold text-lg">{s.title}</h3>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-600">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-zinc-50 border-y">
        <div className="container py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Welcome to U.S.A Auto Care</h2>
            <p className="text-zinc-700">We are a family-run garage in Alawwa serving drivers on the Colombo-Kandy corridor since 2018. From quick oil changes to complex hybrid diagnostics, our certified technicians use genuine parts and modern tools.</p>
            <ul className="mt-6 space-y-2 text-sm">
              {['Genuine oils & parts','Hybrid & EV aware technicians','Computer diagnostics','Transparent pricing','Same-day service for most jobs'].map(i=>(
                <li key={i} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-brand-red"/>{i}</li>
              ))}
            </ul>
          </div>
          <Card className="p-6">
            <h3 className="font-semibold mb-3">Business Hours</h3>
            <div className="text-sm divide-y">
              {[
                ['Monday','7:00 AM – 7:00 PM'],
                ['Tuesday','7:00 AM – 7:00 PM'],
                ['Wednesday','7:00 AM – 7:00 PM'],
                ['Thursday','7:00 AM – 7:00 PM'],
                ['Friday','7:00 AM – 7:00 PM'],
                ['Saturday','7:00 AM – 5:00 PM'],
                ['Sunday','Closed'],
              ].map(([d,t])=>(
                <div key={d} className="flex justify-between py-2"><span>{d}</span><span className="text-zinc-600">{t}</span></div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="container py-20">
        <h2 className="text-3xl font-bold mb8">What Customers Say</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {reviews.map(r=>(
            <Card key={r.name}>
              <CardContent className="pt-6">
                <div className="flex gap-1 text-amber-500 mb-3">{Array.from({length:r.stars}).map((_,i)=><Star key={i} size={16} fill="currentColor"/>)}</div>
                <p className="text-zinc-700">"{r.text}"</p>
                <p className="text-sm text-zinc-500 mt-3">— {r.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-xs text-zinc-500 mt-4">Rating 4.3 based on 25 Google reviews (mock data).</p>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-brand-blue text-white">
        <div className="container py-16 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold">Visit or Call</h2>
            <p className="mt-3 text-blue-100">Colombo - Kandy Road, Alawwa, Sri Lanka (76RQ+72)</p>
            <div className="mt-6 space-y-3">
              <p className="flex items-center gap-2"><Phone size={18}/> 077 399 5399</p>
              <p className="flex items-center gap-2"><MapPin size={18}/> Near Alawwa town, easy parking</p>
            </div>
            <div className="mt-6 flex gap-3">
              <a href="tel:+94773995399"><Button variant="secondary">Call Workshop</Button></a>
              <a href="https://usaautocare.blogspot.com" target="_blank"><Button variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">Blog</Button></a>
            </div>
          </div>
          <Card className="bg-white text-zinc-900">
            <CardHeader><h3 className="font-semibold">Quick Quote</h3></CardHeader>
            <CardContent>
              <form className="grid gap-3">
                <input placeholder="Name" className="h-11 rounded-xl border px-3" />
                <input placeholder="Vehicle (e.g., Toyota Aqua 2015)" className="h-11 rounded-xl border px-3" />
                <select className="h-11 rounded-xl border px-3 bg-white">
                  <option>Full Service</option>
                  <option>Body Wash</option>
                  <option>Mechanical Repair</option>
                  <option>Hybrid Repair</option>
                  <option>A/C Repair</option>
                  <option>Oil Change</option>
                </select>
                <textarea placeholder="Describe issue" className="rounded-xl border p-3 h-24" />
                <Button>Request Callback</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  )
}
