import { useEffect, useState } from 'react'
export default function Products() {
  const [products,setProducts]=useState([])
  useEffect(()=>{ fetch('/api/products').then(r=>r.json()).then(setProducts).catch(()=>setProducts([])) },[])
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">المنتجات</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p=>(
            <div key={p.id} className="bg-white rounded shadow p-4">
              <img src={p.img} className="w-full h-44 object-contain mb-3" alt={p.title_ar}/>
              <div className="font-bold">{p.title_ar}</div>
              <div className="font-extrabold mt-2">EGP {p.price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
