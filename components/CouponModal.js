import { motion } from 'framer-motion'

export default function CouponModal({ coupon, onClose, onOpenAffiliate }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code || '')
    } catch(e) {}
  }

  const handleGet = () => {
    onOpenAffiliate(coupon.link)
    try { window.focus() } catch(e) {}
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="modal-backdrop absolute inset-0"></div>
      <motion.div initial={{y:50, opacity:0}} animate={{y:0, opacity:1}} className="relative bg-white rounded p-6 z-10 w-11/12 max-w-md">
        <button onClick={onClose} className="absolute right-3 top-3 text-gray-600">×</button>
        <h3 className="text-xl font-semibold mb-2">{coupon.title}</h3>
        <div className="coupon p-3 text-center border-dashed border-2 border-gray-300 rounded mb-3">
          <div className="text-lg font-bold">{coupon.code || 'No code'}</div>
          <div className="text-sm text-gray-500 mt-1">Click code to copy</div>
        </div>
        <div className="flex gap-2">
          <button onClick={copy} className="flex-1 bg-indigo-600 text-white py-2 rounded">Copy</button>
          <button onClick={handleGet} className="flex-1 bg-green-600 text-white py-2 rounded">Go to Merchant</button>
        </div>
      </motion.div>
    </div>
  )
}
