import { useEffect, useMemo, useState } from 'react'

type Listing = {
  id: string
  title: string
  area: string
  city: string
  price: number
  purpose: 'sale' | 'rent'
  type: 'Duplex' | 'Bungalow' | 'Flat' | 'Terrace' | 'Land'
  beds: number
  baths: number
  sizeSqm: number
  gradient: string
  emoji: string
  features: string[]
  description: string
  agent: string
}

const listings: Listing[] = [
  { id: 'l1', title: '4-bedroom duplex with BQ', area: 'Nassarawa GRA', city: 'Kano', price: 145000000, purpose: 'sale', type: 'Duplex', beds: 4, baths: 5, sizeSqm: 600, gradient: 'from-amber-300 to-orange-500', emoji: '🏡', features: ['Boys quarters', 'Fitted kitchen', 'Solar inverter', 'CCTV', 'Tarred road'], description: 'A solid family duplex on a quiet GRA street, five minutes from Audu Bako Secretariat. All rooms en-suite, with a spacious compound and a separate boys quarters.', agent: 'Hauwa Ibrahim' },
  { id: 'l2', title: '3-bedroom flat, serviced block', area: 'Sharada', city: 'Kano', price: 1800000, purpose: 'rent', type: 'Flat', beds: 3, baths: 3, sizeSqm: 140, gradient: 'from-sky-300 to-blue-500', emoji: '🏢', features: ['24/7 security', 'Generator house', 'Water treatment', 'Parking for 2'], description: 'Bright third-floor flat in a serviced block with reliable water and security. Ideal for a young family or professionals working in Sharada.', agent: 'Musa Abdullahi' },
  { id: 'l3', title: '5-bedroom smart duplex', area: 'Maitama', city: 'Abuja', price: 650000000, purpose: 'sale', type: 'Duplex', beds: 5, baths: 6, sizeSqm: 850, gradient: 'from-violet-400 to-purple-600', emoji: '🏰', features: ['Home cinema', 'Smart lighting', 'Swimming pool', 'Gym', '2-room BQ'], description: 'Contemporary smart home in Maitama with a pool, cinema room, and full home automation. Title is a clean C of O.', agent: 'Adaeze Nwosu' },
  { id: 'l4', title: '2-bedroom terrace', area: 'Lekki Phase 1', city: 'Lagos', price: 4500000, purpose: 'rent', type: 'Terrace', beds: 2, baths: 3, sizeSqm: 120, gradient: 'from-teal-300 to-emerald-500', emoji: '🏘️', features: ['Fitted wardrobes', 'Inverter included', 'Estate gym', 'Gated estate'], description: 'Neat terrace in a gated Lekki estate, close to Admiralty Way. Comes with an inverter so NEPA surprises stay outside.', agent: 'Tunde Bakare' },
  { id: 'l5', title: '3-bedroom bungalow on a full plot', area: 'Tarauni', city: 'Kano', price: 68000000, purpose: 'sale', type: 'Bungalow', beds: 3, baths: 3, sizeSqm: 900, gradient: 'from-lime-300 to-green-500', emoji: '🏠', features: ['Full plot', 'Borehole', 'Fruit trees', 'Room to extend'], description: 'A well-kept bungalow on a full plot with mature mango trees and space to build more. A good first family home or rental investment.', agent: 'Hauwa Ibrahim' },
  { id: 'l6', title: '4-bedroom terrace with rooftop', area: 'Wuse 2', city: 'Abuja', price: 12000000, purpose: 'rent', type: 'Terrace', beds: 4, baths: 5, sizeSqm: 320, gradient: 'from-rose-300 to-pink-500', emoji: '🌇', features: ['Rooftop terrace', 'Fitted kitchen', 'Study room', 'Serviced'], description: 'Serviced terrace in the heart of Wuse 2 with a rooftop for evenings. Walking distance to restaurants and offices.', agent: 'Adaeze Nwosu' },
  { id: 'l7', title: 'Residential plot, 1000sqm', area: 'Kumbotso', city: 'Kano', price: 25000000, purpose: 'sale', type: 'Land', beds: 0, baths: 0, sizeSqm: 1000, gradient: 'from-yellow-300 to-amber-500', emoji: '🌍', features: ['C of O', 'Dry land', 'Developing area', 'Good road access'], description: 'Dry, fenced plot in a fast-developing layout near the new bypass. Verified title, ready for immediate building.', agent: 'Musa Abdullahi' },
  { id: 'l8', title: '1-bedroom studio flat', area: 'Yaba', city: 'Lagos', price: 1200000, purpose: 'rent', type: 'Flat', beds: 1, baths: 1, sizeSqm: 55, gradient: 'from-indigo-300 to-blue-600', emoji: '🛋️', features: ['Open-plan kitchen', 'Prepaid meter', 'Close to tech hub'], description: 'Compact studio for a young professional, minutes from Yaba tech hub and the train station. Prepaid meter, no service-charge surprises.', agent: 'Tunde Bakare' },
  { id: 'l9', title: '6-bedroom mansion with guest wing', area: 'Bompai', city: 'Kano', price: 320000000, purpose: 'sale', type: 'Duplex', beds: 6, baths: 7, sizeSqm: 1500, gradient: 'from-fuchsia-400 to-purple-600', emoji: '👑', features: ['Guest wing', 'Pool', 'Prayer room', '4-car garage', 'Staff quarters'], description: 'A landmark Bompai residence with a guest wing, pool, and mature gardens. For buyers who want space, privacy, and presence.', agent: 'Hauwa Ibrahim' },
]

const naira = (amount: number) =>
  amount >= 1000000 ? '₦' + (amount / 1000000).toLocaleString('en-NG', { maximumFractionDigits: 1 }) + 'm' : '₦' + amount.toLocaleString('en-NG')

const cities = ['All cities', 'Kano', 'Abuja', 'Lagos']
const types = ['All types', 'Duplex', 'Bungalow', 'Flat', 'Terrace', 'Land']

export default function App() {
  const [query, setQuery] = useState('')
  const [purpose, setPurpose] = useState<'all' | 'sale' | 'rent'>('all')
  const [city, setCity] = useState('All cities')
  const [type, setType] = useState('All types')
  const [minBeds, setMinBeds] = useState(0)
  const [maxPrice, setMaxPrice] = useState(0) // 0 = any
  const [sort, setSort] = useState<'new' | 'low' | 'high'>('new')
  const [favorites, setFavorites] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('sahara-favorites') ?? '[]') as string[] } catch { return [] }
  })
  const [showFavorites, setShowFavorites] = useState(false)
  const [selected, setSelected] = useState<Listing | null>(null)
  const [depositPct, setDepositPct] = useState(30)
  const [years, setYears] = useState(15)

  useEffect(() => {
    localStorage.setItem('sahara-favorites', JSON.stringify(favorites))
  }, [favorites])

  const results = useMemo(() => {
    const filtered = listings.filter((l) => {
      if (showFavorites && !favorites.includes(l.id)) return false
      if (purpose !== 'all' && l.purpose !== purpose) return false
      if (city !== 'All cities' && l.city !== city) return false
      if (type !== 'All types' && l.type !== type) return false
      if (l.beds < minBeds) return false
      if (maxPrice > 0 && l.price > maxPrice) return false
      const q = query.toLowerCase().trim()
      if (q && !`${l.title} ${l.area} ${l.city} ${l.type}`.toLowerCase().includes(q)) return false
      return true
    })
    if (sort === 'low') return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === 'high') return [...filtered].sort((a, b) => b.price - a.price)
    return filtered
  }, [query, purpose, city, type, minBeds, maxPrice, sort, favorites, showFavorites])

  const toggleFavorite = (id: string) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))

  const monthlyPayment = (price: number) => {
    const principal = price * (1 - depositPct / 100)
    const monthlyRate = 0.18 / 12 // illustrative 18% annual
    const payments = years * 12
    return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -payments))
  }

  const selectClass =
    'rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-amber-900'

  return (
    <div className="min-h-screen bg-amber-50/60 text-slate-700 dark:bg-slate-950 dark:text-slate-300">
      <header className="sticky top-0 z-40 border-b border-amber-100 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <p className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-lg shadow-orange-500/25">⌂</span>
            Sahara Homes
          </p>
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            aria-pressed={showFavorites}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${showFavorites ? 'bg-rose-500 text-white' : 'border border-slate-300 bg-white text-slate-700 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}
          >
            ♥ Saved{favorites.length > 0 ? ` (${favorites.length})` : ''}
          </button>
        </div>
      </header>

      {/* Hero + search */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 text-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Find a home that fits your life, not just your budget.</h1>
          <p className="mt-3 max-w-xl text-slate-300">Verified listings in Kano, Abuja, and Lagos — with honest prices, real photos on request, and agents who answer on WhatsApp.</p>
          <div className="mt-8 flex max-w-xl gap-2 rounded-full bg-white p-1.5 shadow-xl">
            <label className="sr-only" htmlFor="search">Search by area, city, or type</label>
            <input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search area, city, or type — try “GRA” or “duplex”"
              className="min-w-0 flex-1 rounded-full px-4 py-2.5 text-sm text-slate-900 outline-none"
            />
            <span className="grid shrink-0 place-items-center rounded-full bg-amber-500 px-5 text-sm font-bold text-white">Search</span>
          </div>
          <div className="mt-6 flex gap-2">
            {([['all', 'All'], ['sale', 'For sale'], ['rent', 'For rent']] as const).map(([value, label]) => (
              <button
                key={value}
                onClick={() => setPurpose(value)}
                aria-pressed={purpose === value}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${purpose === value ? 'bg-amber-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="city">City</label>
          <select id="city" value={city} onChange={(e) => setCity(e.target.value)} className={selectClass}>
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>
          <label className="sr-only" htmlFor="type">Property type</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value)} className={selectClass}>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
          <label className="sr-only" htmlFor="beds">Minimum bedrooms</label>
          <select id="beds" value={minBeds} onChange={(e) => setMinBeds(Number(e.target.value))} className={selectClass}>
            <option value={0}>Any bedrooms</option>
            {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+ bedrooms</option>)}
          </select>
          <label className="sr-only" htmlFor="price">Maximum price</label>
          <select id="price" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className={selectClass}>
            <option value={0}>Any price</option>
            <option value={2000000}>Up to ₦2m</option>
            <option value={10000000}>Up to ₦10m</option>
            <option value={50000000}>Up to ₦50m</option>
            <option value={150000000}>Up to ₦150m</option>
            <option value={700000000}>Up to ₦700m</option>
          </select>
          <label className="sr-only" htmlFor="sort">Sort</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className={selectClass}>
            <option value="new">Sort: featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
          <p className="ml-auto text-sm font-semibold text-slate-500 dark:text-slate-400">
            {results.length} {results.length === 1 ? 'home' : 'homes'} found
          </p>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-4xl" aria-hidden="true">🔍</p>
            <h2 className="mt-3 font-extrabold text-slate-900 dark:text-white">No homes match those filters</h2>
            <p className="mx-auto mt-2 max-w-md text-sm">Try widening the price range or clearing the search. New listings arrive every week — tell an agent what you want and we will watch for it.</p>
            <button
              onClick={() => { setQuery(''); setPurpose('all'); setCity('All cities'); setType('All types'); setMinBeds(0); setMaxPrice(0); setShowFavorites(false) }}
              className="mt-5 rounded-full bg-amber-500 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-amber-400"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <article key={l.id} className="overflow-hidden rounded-3xl border border-amber-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10 dark:border-slate-800 dark:bg-slate-900">
                <div className={`relative grid h-44 place-items-center bg-gradient-to-br ${l.gradient}`}>
                  <span className="text-7xl drop-shadow-lg" aria-hidden="true">{l.emoji}</span>
                  <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white ${l.purpose === 'sale' ? 'bg-emerald-600' : 'bg-sky-600'}`}>
                    For {l.purpose}
                  </span>
                  <button
                    onClick={() => toggleFavorite(l.id)}
                    aria-label={favorites.includes(l.id) ? 'Remove from saved' : 'Save this home'}
                    aria-pressed={favorites.includes(l.id)}
                    className={`absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full shadow transition ${favorites.includes(l.id) ? 'bg-rose-500 text-white' : 'bg-white/90 text-slate-500 hover:text-rose-500'}`}
                  >
                    ♥
                  </button>
                </div>
                <div className="p-5">
                  <p className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {naira(l.price)}{l.purpose === 'rent' && <span className="text-sm font-semibold text-slate-500"> / year</span>}
                  </p>
                  <h2 className="mt-1 font-bold text-slate-900 dark:text-white">{l.title}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">📍 {l.area}, {l.city}</p>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {l.beds > 0 && <span>🛏️ {l.beds} bed</span>}
                    {l.baths > 0 && <span>🛁 {l.baths} bath</span>}
                    <span>📐 {l.sizeSqm.toLocaleString()} sqm</span>
                    <span>{l.type}</span>
                  </p>
                  <button
                    onClick={() => setSelected(l)}
                    className="mt-4 w-full rounded-full bg-slate-900 py-2.5 text-sm font-bold text-white transition hover:bg-amber-600 dark:bg-white dark:text-slate-900 dark:hover:bg-amber-400"
                  >
                    View details
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <footer className="mt-16 border-t border-amber-100 pt-6 text-center text-xs text-slate-500 dark:border-slate-800">
          Sahara Homes · Kano · Abuja · Lagos · A demo listings site by MercuReal Tech Solutions
        </footer>
      </section>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-black/50 p-0 sm:place-items-center sm:p-5" role="dialog" aria-modal="true" aria-label={selected.title}>
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl dark:bg-slate-900 sm:rounded-[2rem]">
            <div className={`relative grid h-56 place-items-center bg-gradient-to-br ${selected.gradient}`}>
              <span className="text-8xl drop-shadow-lg" aria-hidden="true">{selected.emoji}</span>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 font-bold text-slate-700 shadow transition hover:bg-white"
              >
                ✕
              </button>
              <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white ${selected.purpose === 'sale' ? 'bg-emerald-600' : 'bg-sky-600'}`}>
                For {selected.purpose}
              </span>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{selected.title}</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">📍 {selected.area}, {selected.city} · Agent: {selected.agent}</p>
                </div>
                <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                  {naira(selected.price)}{selected.purpose === 'rent' && <span className="text-sm font-semibold text-slate-500"> / year</span>}
                </p>
              </div>

              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
                {selected.beds > 0 && <span>🛏️ {selected.beds} bedrooms</span>}
                {selected.baths > 0 && <span>🛁 {selected.baths} bathrooms</span>}
                <span>📐 {selected.sizeSqm.toLocaleString()} sqm</span>
                <span>🏷️ {selected.type}</span>
              </p>

              <p className="mt-4 leading-relaxed">{selected.description}</p>

              <h3 className="mt-6 font-extrabold text-slate-900 dark:text-white">Features</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {selected.features.map((feature) => (
                  <li key={feature} className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">✓ {feature}</li>
                ))}
              </ul>

              {selected.purpose === 'sale' && (
                <div className="mt-7 rounded-3xl bg-slate-50 p-5 dark:bg-slate-800">
                  <h3 className="font-extrabold text-slate-900 dark:text-white">Mortgage estimate</h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-medium">
                      Deposit: {depositPct}% ({naira(selected.price * depositPct / 100)})
                      <input type="range" min={10} max={80} step={5} value={depositPct} onChange={(e) => setDepositPct(Number(e.target.value))} className="mt-2 w-full accent-amber-500" />
                    </label>
                    <label className="text-sm font-medium">
                      Term: {years} years
                      <input type="range" min={5} max={25} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-2 w-full accent-amber-500" />
                    </label>
                  </div>
                  <p className="mt-3 text-sm">
                    Estimated payment: <strong className="text-lg text-slate-900 dark:text-white">{naira(Math.round(monthlyPayment(selected.price)))}/month</strong>
                    <span className="block text-xs text-slate-500">Illustrative only, at 18% annual interest. Talk to your bank for a real offer.</span>
                  </p>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/2347083947529?text=${encodeURIComponent(`Hello ${selected.agent}, I am interested in the ${selected.title} in ${selected.area}, ${selected.city} listed at ${naira(selected.price)}${selected.purpose === 'rent' ? ' per year' : ''}. Is it still available?`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-full bg-[#25d366] px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-[#1fb857]"
                >
                  Chat with agent on WhatsApp
                </a>
                <button
                  onClick={() => toggleFavorite(selected.id)}
                  aria-pressed={favorites.includes(selected.id)}
                  className={`rounded-full px-6 py-3 text-sm font-bold transition ${favorites.includes(selected.id) ? 'bg-rose-500 text-white' : 'border border-slate-300 dark:border-slate-700'}`}
                >
                  ♥ {favorites.includes(selected.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
