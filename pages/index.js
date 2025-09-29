import { useState, useMemo } from 'react'
import CouponCard from '../components/CouponCard'
import couponsData from '../data/coupons.json'

export default function Home() {
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('All')

  const categories = useMemo(() => ['All', ...Array.from(new Set(couponsData.map(c => c.category)))] ,[])

  const filtered = couponsData.filter(c => {
    if (category !== 'All' && c.category !== category) return false
    if (!q) return true
    const s = q.toLowerCase()
    return c.title.toLowerCase().includes(s) || (c.code || '').toLowerCase().includes(s) || c.merchant.toLowerCase().includes(s)
  })

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Deals & Coupons</h1>
        <p className="text-sm text-gray-600 mb-4">Demo Next.js template (English UI).</p>
        <div className="flex gap-3 mb-6">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title, merchant or code" className="flex-1 p-2 border rounded" />
          <select value={category} onChange={e=>setCategory(e.target.value)} className="p-2 border rounded">
            {categories.map(cat=> <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(c => <CouponCard key={c.id} coupon={c} />)}
      </main>
    </div>
  )
}
