// components/Navbar/Navbar.jsx

import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  // 👈 REFERENCIA PARA DETECTAR CLICK FUERA
  const navbarRef = useRef(null)

  // 👈 CERRAR MENÚ AL HACER CLICK FUERA
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Si el clic fue dentro del navbar, NO hacer nada
      if (navbarRef.current && navbarRef.current.contains(event.target)) {
        return
      }
      
      // Cerrar todos los menús
      setOpenMenu(null)
      setIsMobileMenuOpen(false)
    }

    // Agregar el listener
    document.addEventListener('mousedown', handleClickOutside)
    
    // Limpiar el listener
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // 👈 CERRAR CON TECLA ESC
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscKey)
    return () => {
      document.removeEventListener('keydown', handleEscKey)
    }
  }, [])

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu)
  }

  const menuItems = [
    {
      id: 'inicio',
      label: 'INICIO',
      link: '/'
    },
    {
      id: 'malla',
      label: 'MALLA',
      submenus: [
        { 
          id: 'sistemas',
          label: 'SISTEMAS', 
          link: '/malla' 
        }
      ]
    },
    {
      id: 'servicios',
      label: 'SERVICIOS',
      submenus: [
        { id: 'diseno-web', label: 'DISEÑO WEB', link: '/servicios/diseno-web' },
        { id: 'desarrollo-app', label: 'DESARROLLO APP', link: '/servicios/desarrollo-app' },
        { id: 'marketing', label: 'MARKETING', link: '/servicios/marketing' },
        { id: 'consultoria', label: 'CONSULTORÍA', link: '/servicios/consultoria' }
      ]
    },
    {
      id: 'productos',
      label: 'PRODUCTOS',
      submenus: [
        { id: 'software', label: 'SOFTWARE', link: '/productos/software' },
        { id: 'hardware', label: 'HARDWARE', link: '/productos/hardware' },
        { id: 'accesorios', label: 'ACCESORIOS', link: '/productos/accesorios' }
      ]
    },
    {
      id: 'blog',
      label: 'BLOG',
      submenus: [
        { id: 'tutoriales', label: 'TUTORIALES', link: '/blog/tutoriales' },
        { id: 'noticias', label: 'NOTICIAS', link: '/blog/noticias' },
        { id: 'reviews', label: 'REVIEWS', link: '/blog/reviews' }
      ]
    },
    {
      id: 'contacto',
      label: 'CONTACTO',
      link: '/contacto'
    }
  ]

  return (
    <nav className="punk-navbar" ref={navbarRef}>  {/* 👈 REFERENCIA AQUÍ */}
      <div className="punk-container">
        <div className="punk-logo">
          <Link to="/" onClick={() => {
            setOpenMenu(null)
            setIsMobileMenuOpen(false)
          }}>
            <span className="logo-text">かわさき</span>
            <span className="logo-sub">kawasaki</span>
          </Link>
        </div>

        {/* Menú Desktop */}
        <div className="punk-menu-desktop">
          {menuItems.map((item) => (
            <div key={item.id} className="punk-menu-item">
              {item.submenus ? (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()  // 👈 Evita que el clic se propague
                      toggleMenu(item.id)
                    }}
                    className={`punk-menu-btn ${openMenu === item.id ? 'active' : ''}`}
                  >
                    {item.label}
                    <span className={`punk-arrow ${openMenu === item.id ? 'rotate' : ''}`}>▼</span>
                  </button>
                  {openMenu === item.id && (
                    <div className="punk-submenu">
                      {item.submenus.map((sub) => (
                        <Link 
                          key={sub.id} 
                          to={sub.link} 
                          className="punk-submenu-item"
                          onClick={() => {
                            setOpenMenu(null)
                            setIsMobileMenuOpen(false)
                          }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link 
                  to={item.link} 
                  className="punk-menu-link"
                  onClick={() => {
                    setOpenMenu(null)
                    setIsMobileMenuOpen(false)
                  }}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Botón Mobile */}
        <button
          className="punk-mobile-btn"
          onClick={(e) => {
            e.stopPropagation()
            setIsMobileMenuOpen(!isMobileMenuOpen)
            setOpenMenu(null)
          }}
        >
          <span className={`punk-hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Menú Mobile */}
      <div className={`punk-menu-mobile ${isMobileMenuOpen ? 'open' : ''}`}>
        {menuItems.map((item) => (
          <div key={item.id} className="punk-mobile-item">
            {item.submenus ? (
              <>
                <button
                  onClick={() => toggleMenu(item.id)}
                  className="punk-mobile-btn-menu"
                >
                  {item.label}
                  <span className={`punk-arrow ${openMenu === item.id ? 'rotate' : ''}`}>▼</span>
                </button>
                <div className={`punk-mobile-sub ${openMenu === item.id ? 'open' : ''}`}>
                  {item.submenus.map((sub) => (
                    <Link
                      key={sub.id}
                      to={sub.link}
                      className="punk-mobile-sub-item"
                      onClick={() => {
                        setOpenMenu(null)
                        setIsMobileMenuOpen(false)
                      }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <Link
                to={item.link}
                className="punk-mobile-link"
                onClick={() => {
                  setOpenMenu(null)
                  setIsMobileMenuOpen(false)
                }}
              >
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </nav>
  )
}