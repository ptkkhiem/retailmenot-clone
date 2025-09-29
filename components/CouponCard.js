import { useState } from 'react'
import CouponModal from './CouponModal'

export default function CouponCard({ coupon }) {
  const [open, setOpen] = useState(false)
  const openAffiliate = (link) => {
    const w = window.open(link, '_blank')
    try { window.focus() } catch(e) {}
    return w
  }

  return (
    <div className="bg-white p-4 rounded shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <img src={coupon.logo} alt={coupon.merchant} className="w-12 h-12 object-contain" />
          <div>
            <div className="font-semibold">{coupon.title}</div>
            <div className="text-sm text-gray-500">{coupon.merchant} • {coupon.category}</div>
          </div>
        </div>
        <p className="text-sm text-gray-700 mb-2">{coupon.description}</p>
        <div className="text-xs text-gray-500">Expires: {coupon.expires}</div>
      </div>

      <div className="mt-4 flex gap-2">
        <button className="flex-1 bg-indigo-600 text-white py-2 rounded" onClick={()=> setOpen(true)}>Get Code</button>
        <button className="px-3 bg-gray-100 border rounded" onClick={()=> openAffiliate(coupon.link)}>Visit</button>
      </div>

      {open && <CouponModal coupon={coupon} onClose={()=>setOpen(false)} onOpenAffiliate={(link)=>openAffiliate(link)} />}
    </div>
  )
}
