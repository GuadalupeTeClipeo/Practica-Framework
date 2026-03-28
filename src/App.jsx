import { useState } from 'react'
import hat1 from './assets/hat1.jpeg'
import hat2 from './assets/hat2.jpeg'
import hat3 from './assets/hat3.jpeg'
import crown from './assets/crown.png'
const images = [hat3, hat2, hat1]

export default function App() {
  const [current, setCurrent] = useState(0)

  const handleMouseMove = (e) => {
    const { left, width } = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - left
    const third = width / 3
    if (x < third) setCurrent(0)
    else if (x < third * 2) setCurrent(1)
    else setCurrent(2)
  }

  return (
    <div className="min-h-screen bg-[#f5f5f3] font-sans text-[#111]">

      {/* NAVBAR */}
      <nav className="border-b border-gray-200 bg-[#f5f5f3]">
        <div className="w-full flex items-center relative px-8 h-[52px]">
          <ul className="flex gap-28 list-none m-0 p-0 absolute left-1/2 -translate-x-1/2">
            {['Inicio','Tienda','Comunidad','Nosotros'].map((item, i) => (
              <li key={item}>
                <a href="#" className={`text-[11px] font-semibold tracking-widest uppercase no-underline transition-colors ${i === 0 ? 'text-[#111]' : 'text-[#888] hover:text-[#111]'}`}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-20 items-center" style={{marginLeft: 'auto', paddingRight: '0px'}}>
            <button className="bg-transparent border-0 cursor-pointer p-1 text-[#111]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            </button>
            <button className="bg-transparent border-0 cursor-pointer p-1 text-[#111]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
            <button className="bg-transparent border-0 cursor-pointer p-1 text-[#111]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-8 py-14 grid grid-cols-2 gap-20 items-center">

        {/* Imagen con hover */}
        <div
          className="bg-[#111] rounded-2xl overflow-hidden aspect-[3/4] relative cursor-pointer"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setCurrent(0)}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Vista ${i + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${i === current ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>

        {/* Info — centrada horizontalmente en su columna */}
        <div className="flex flex-col items-center text-center pr-0" style={{gap: '0'}}>

          {/* Corona SVG igual a la imagen */}
          <img src={crown} alt="corona" className="w-16" style={{marginBottom: '1px', alignSelf: 'flex-start', marginLeft: '104px'}} />

          <h1
  className="font-black leading-none mb-2 mt-0 tracking-widest uppercase"
  style={{fontFamily: "'Bebas Neue', sans-serif", fontSize: '64px', letterSpacing: '0.05em'}}
>
  CROWN<br/>EDITION
</h1>

          <p className="text-[12px] font-medium text-[#888] tracking-widest uppercase mb-6">
            Edicion Limitada de gorras
          </p>

          <p className="text-[11px] font-bold tracking-widest uppercase mb-1">FOR ALL OUR HATERS</p>
          <p className="text-[13px] text-[#888] mb-8">Dandy x Tombochio</p>

          <p className="font-bold mb-2" style={{fontSize:'30px'}}>$4,500 MXN</p>
          <p className="text-[11px] text-[#888] tracking-wide mb-8">
            Gamuza Premium · Talla Ajustable · Bordado de Alta Densidad.
          </p>

          <button
            onClick={() => alert('¡Gracias por tu compra!')}
            className="w-full bg-[#111] text-white py-4 rounded-lg text-[13px] font-bold tracking-widest uppercase hover:bg-[#333] transition-all duration-200 cursor-pointer"
          >
            COMPRAR AHORA
          </button>

          <p className="text-[11.5px] text-[#888] text-center mt-3">
            🧡 Entregas personales y envíos garantizados
          </p>
        </div>

      </section>

      {/* FOOTER BADGES */}
      <div className="max-w-6xl mx-auto px-8 py-6 flex justify-center gap-24">
        {[
          { label: 'Soporte',     icon: <path d="M18 20V10M12 20V4M6 20v-6"/> },
          { label: 'Pago Seguro', icon: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></> },
          { label: 'Calidad',     icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/> },
        ].map(({ label, icon }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-[#e8e8e4] rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="1.8" className="w-5 h-5">{icon}</svg>
            </div>
            <span className="text-[11px] font-medium text-[#888] tracking-wide">{label}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-[10px] text-[#bbb] pb-6 tracking-wide">
        © 2026 Crown Edition · @crown.hats
      </p>

    </div>
  )
}