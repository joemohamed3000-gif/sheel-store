import Head from 'next/head'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [lang, setLang] = useState('ar')
  const t = (ar,en)=> lang==='ar'?ar:en
  return (
    <>
      <Head>
        <title>شيل ستور • Sheel Store</title>
        <meta name="description" content="Sheel Store - mediator shop (preview)" />
      </Head>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-md p-4">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="font-extrabold text-xl">شيل ستور</h1>
            <div className="flex gap-3">
              <button onClick={()=>setLang(lang==='ar'?'en':'ar')} className="bg-white/20 rounded px-3 py-1">{lang==='ar'?'EN':'ع'}</button>
              <Link href="/products"><a className="bg-white text-yellow-500 px-3 py-1 rounded"> {t('تسوّق','Shop')}</a></Link>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto p-6">
          <section className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-3xl font-extrabold">{t('تسوّق بسهولة مع شيل ستور','Shop easy with Sheel Store')}</h2>
              <p className="mt-3 text-gray-700">{t('منتجات موثوقة من موردين داخل مصر — توصيل سريع وآمن','Trusted products from Egyptian suppliers — fast & secure delivery')}</p>
              <div className="mt-4">
                <Link href="/products"><a className="bg-yellow-500 text-white px-4 py-2 rounded-2xl">{t('تسوّق الآن','Start Shopping')}</a></Link>
              </div>
            </div>
            <div>
              <img src="/hero-shopping.png" alt="hero" className="w-full max-w-sm mx-auto" />
            </div>
          </section>
        </main>

        <footer className="bg-yellow-500 text-white py-6 text-center">
          © 2025 Sheel Store
        </footer>
      </div>
    </>
  )
}
