import { useState, useEffect, useRef } from 'react'
import hat1 from './assets/hat1.jpeg'
import hat2 from './assets/hat2.jpeg'
import hat3 from './assets/hat3.jpeg'
import crown from './assets/crown.png'

const images = [hat3, hat2, hat1]

export default function AppPro() {
  const [current, setCurrent] = useState(0)
  const isHovering = useRef(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!isHovering.current) {
        setCurrent(prev => (prev + 1) % images.length)
      }
    }, 3000)
    return () => clearInterval(intervalRef.current)
  }, [])

  const handleMouseMove = (e) => {
    const { left, width } = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - left
    const third = width / 3
    if (x < third) setCurrent(0)
    else if (x < third * 2) setCurrent(1)
    else setCurrent(2)
  }

  const handleMouseEnter = () => { isHovering.current = true }
  const handleMouseLeave = () => {
    isHovering.current = false
    setCurrent(0)
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F5F5F5', fontFamily: "'Roboto', sans-serif", color: '#111' }}>

      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;800;900&display=swap" rel="stylesheet" />

      {/* NAVBAR */}
      <nav style={{ borderBottom: '1px solid #E0E0E0', backgroundColor: '#F5F5F5' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', height: '56px', position: 'relative' }}>

          {/* Nav Links — centered */}
          <ul style={{ display: 'flex', gap: '64px', listStyle: 'none', margin: 0, padding: 0, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
            {['Inicio', 'Tienda', 'Comunidad', 'Nosotros'].map((item, i) => (
              <li key={item}>
                <a
                  href="#"
                  style={{
                    fontFamily: "'Roboto', sans-serif",
                    fontSize: '16px',
                    fontWeight: 900,
                    textDecoration: 'none',
                    color: i === 0 ? '#000000' : '#555555',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => { if (i !== 0) e.target.style.color = '#000' }}
                  onMouseLeave={e => { if (i !== 0) e.target.style.color = '#555555' }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Nav Icons — right */}
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginLeft: 'auto' }}>
            {/* Cart */}
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: '#000' }}>
              <svg width="24" height="26" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
            </button>
            {/* Search */}
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: '#000' }}>
              <svg width="24" height="26" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>
            {/* User */}
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: '#000' }}>
              <svg width="24" height="26" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '56px 0', display: 'grid', gridTemplateColumns: '560px 1fr', gap: '0', alignItems: 'center' }}>

        {/* IMAGE */}
        <div
          style={{
            width: '560px',
            height: '640px',
            borderRadius: '20px',
            overflow: 'hidden',
            position: 'relative',
            cursor: 'pointer',
            backgroundColor: '#111',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            flexShrink: 0,
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Vista ${i + 1}`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: i === current ? 1 : 0,
                transition: 'opacity 0.5s ease',
              }}
            />
          ))}
        </div>

        {/* INFO */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingLeft: '80px', paddingRight: '48px' }}>

          {/* Crown logo */}
          <img
            src={crown}
            alt="corona"
            style={{ width: '56px', marginBottom: '2px' }}
          />

          {/* Title */}
          <h1 style={{
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 900,
            fontSize: '64px',
            lineHeight: 0.9,
            letterSpacing: '0',
            color: '#1A1A1A',
            margin: '0 0 6px 0',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}>
            CROWN EDITION
          </h1>

          {/* Subtitle */}
          <p style={{
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 500,
            fontSize: '18px',
            letterSpacing: '0.05em',
            color: '#000000',
            margin: '0 0 20px 0',
            textTransform: 'uppercase',
          }}>
            Edición Limitada de gorras
          </p>

          {/* For all haters */}
          <p style={{
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 700,
            fontSize: '16px',
            color: '#000000',
            margin: '0',
            textTransform: 'uppercase',
          }}>
            FOR ALL OUR HATERS
          </p>
          <p style={{
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 700,
            fontSize: '16px',
            color: '#000000',
            margin: '0 0 24px 0',
          }}>
            Dandy x Tombochio
          </p>

          {/* Price */}
          <p style={{
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 700,
            fontSize: '24px',
            color: '#000000',
            margin: '0 0 8px 0',
          }}>
            $4,500 MXN
          </p>

          {/* Details */}
          <p style={{
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 700,
            fontSize: '14px',
            color: '#4F4F4F',
            margin: '0 0 28px 0',
          }}>
            Gamuza Premium · Talla Ajustable · Bordado de Alta Calidad
          </p>

          {/* CTA Button */}
          <button
            onClick={() => alert('¡Gracias por tu compra!')}
            style={{
              width: '400px',
              height: '64px',
              borderRadius: '12px',
              backgroundColor: '#000000',
              border: 'none',
              cursor: 'pointer',
              fontFamily: "'Roboto', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              color: '#F5F5F5',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              boxShadow: '0 4px 10px rgba(0,0,0,0.15), 0 4px 4px rgba(0,0,0,0.25)',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={e => e.target.style.backgroundColor = '#222'}
            onMouseLeave={e => e.target.style.backgroundColor = '#000'}
          >
            COMPRAR AHORA
          </button>

          {/* Delivery note */}
          <p style={{
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 400,
            fontSize: '16px',
            color: '#444444',
            letterSpacing: '0.03em',
            marginTop: '10px',
            marginBottom: '40px',
          }}>
            📦 Entregas personales y envíos garantizados
          </p>

          {/* BADGES — alineados en la columna derecha */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', width: '400px' }}>
            {[
              { label: 'Soporte', emoji: '💬' },
              { label: 'Pago Seguro', emoji: '🔒' },
              { label: 'Calidad', emoji: '⭐' },
            ].map(({ label, emoji }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  backgroundColor: '#D9D9D9',
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.35)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                }}>
                  <span style={{ filter: 'brightness(0) invert(1)' }}>{emoji}</span>
                </div>
                <span style={{
                  fontFamily: "'Roboto', sans-serif",
                  fontWeight: 800,
                  fontSize: '14px',
                  opacity: 0.6,
                  WebkitTextStroke: '1px rgba(0,0,0,0.35)',
                  color: '#000',
                }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COPYRIGHT */}
      <p style={{
        textAlign: 'center',
        fontFamily: "'Roboto', sans-serif",
        fontSize: '11px',
        color: '#BBBBBB',
        paddingBottom: '24px',
        letterSpacing: '0.05em',
      }}>
        © 2026 Crown Edition · @crown.hats
      </p>

    </div>
  )
}
