// pages/DetalleCurso/DetalleCurso.jsx

import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mallaCurricular } from '../../data/mallaCurricular'
import { getSeccionesCurso } from '../../data/seccionesData'
import CalculadoraCyberpunk from '../../components/CalculadoraCyberpunk/CalculadoraCyberpunk'
import './DetalleCurso.css'

export default function DetalleCurso() {
  const { cursoId } = useParams()
  const navigate = useNavigate()
  
  // Estados para los dos sidebars
  const [sidebarIzquierdoOpen, setSidebarIzquierdoOpen] = useState(true)
  const [sidebarDerechoOpen, setSidebarDerechoOpen] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  
  // Estado para la sección activa del sidebar derecho
  const [seccionActiva, setSeccionActiva] = useState('silabo')

  // Obtener todos los cursos
  const todosLosCursos = []
  mallaCurricular.forEach(ciclo => {
    ciclo.cursos.forEach(curso => {
      todosLosCursos.push({ ...curso, ciclo: ciclo.ciclo })
    })
  })

  const cursoActual = todosLosCursos.find(c => c.id === parseInt(cursoId))
  const indiceActual = todosLosCursos.findIndex(c => c.id === parseInt(cursoId))
  const cursoAnterior = indiceActual > 0 ? todosLosCursos[indiceActual - 1] : null
  const cursoSiguiente = indiceActual < todosLosCursos.length - 1 ? todosLosCursos[indiceActual + 1] : null

  // Obtener secciones desde seccionesData.js
  const cursoSecciones = getSeccionesCurso(parseInt(cursoId))
  const secciones = cursoSecciones?.secciones || []

  // 👇 Función para manejar clic en el menú - SOLO cambia la vista
  const handleSeccionClick = (seccion) => {
    setSeccionActiva(seccion.id)
    // ❌ ELIMINADO: ya no abre el enlace automáticamente
    // if (seccion.enlace && seccion.enlace.startsWith('http')) {
    //   window.open(seccion.enlace, '_blank')
    // }
  }

  // Teclas de navegación
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight' && cursoSiguiente) {
        navigate(`/curso/${cursoSiguiente.id}`)
      } else if (e.key === 'ArrowLeft' && cursoAnterior) {
        navigate(`/curso/${cursoAnterior.id}`)
      } else if (e.key === 'Escape') {
        navigate('/malla')
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [cursoAnterior, cursoSiguiente, navigate])

  if (!cursoActual) {
    return <div className="curso-no-encontrado">Curso no encontrado</div>
  }

  const seccionActivaData = secciones.find(s => s.id === seccionActiva)

  return (
    <div className="detalle-curso-container">
      
      {/* ===== SIDEBAR IZQUIERDO - LISTA DE CURSOS ===== */}
      <div className={`detalle-sidebar-izquierdo ${sidebarIzquierdoOpen ? 'open' : 'closed'}`}>
        <div className="detalle-sidebar-izquierdo-content">
          
          <div className="detalle-sidebar-header">
            <h2>📚 Cursos</h2>
            <span className="badge-cursos">{todosLosCursos.length}</span>
          </div>

          <input
            type="text"
            placeholder="🔍 Buscar curso..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="detalle-buscador"
          />

          {mallaCurricular.map((ciclo) => {
            const cursosFiltrados = ciclo.cursos.filter(curso =>
              curso.nombre.toLowerCase().includes(busqueda.toLowerCase())
            )
            if (cursosFiltrados.length === 0 && busqueda) return null

            return (
              <div key={ciclo.ciclo} className="detalle-ciclo">
                <h3 className="detalle-ciclo-titulo">⚡ Ciclo {ciclo.ciclo}</h3>
                {ciclo.cursos.map((curso) => {
                  const isActive = curso.id === cursoActual.id

                  return (
                    <div
                      key={curso.id}
                      className={`detalle-curso-item ${isActive ? 'active' : ''}`}
                      onClick={() => navigate(`/curso/${curso.id}`)}
                    >
                      <div>
                        <div className="detalle-curso-item-header">
                          <span className="detalle-curso-item-nombre">{curso.nombre}</span>
                          {isActive && (
                            <span className="detalle-curso-item-activo">◀</span>
                          )}
                        </div>
                        <div className="detalle-curso-item-profesor">{curso.profesor}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })}

          <div className="detalle-atajos">
            <p>⌨️ ← → Navegar | ESC Salir</p>
          </div>
        </div>
      </div>

      {/* ===== CONTENIDO PRINCIPAL ===== */}
      <div className="detalle-contenido">
        
        <div className="detalle-migas">
          <span onClick={() => navigate('/malla')} className="detalle-migas-link">
            Malla Curricular
          </span>
          <span className="detalle-migas-separador">›</span>
          <span className="detalle-migas-actual">{cursoActual.nombre}</span>
        </div>

        <CalculadoraCyberpunk cursoId={cursoActual.id} />

        <div className="detalle-navegacion">
          <button
            onClick={() => navigate(`/curso/${cursoAnterior?.id}`)}
            disabled={!cursoAnterior}
            className={`detalle-nav-btn detalle-nav-anterior ${
              cursoAnterior ? 'active' : 'disabled'
            }`}
          >
            <div className="detalle-nav-label">◄ ANTERIOR</div>
            <div className="detalle-nav-curso">
              {cursoAnterior?.nombre || '—'}
            </div>
          </button>

          <button
            onClick={() => navigate('/malla')}
            className="detalle-nav-ver-todos"
          >
            <div className="detalle-nav-ver-todos-icono">📋</div>
            <div className="detalle-nav-ver-todos-texto">Ver Todos</div>
          </button>

          <button
            onClick={() => navigate(`/curso/${cursoSiguiente?.id}`)}
            disabled={!cursoSiguiente}
            className={`detalle-nav-btn detalle-nav-siguiente ${
              cursoSiguiente ? 'active' : 'disabled'
            }`}
          >
            <div className="detalle-nav-label">SIGUIENTE ►</div>
            <div className="detalle-nav-curso">
              {cursoSiguiente?.nombre || '—'}
            </div>
          </button>
        </div>

        
      </div>

      {/* ===== SIDEBAR DERECHO - SECCIONES DEL CURSO ===== */}
      <div className={`detalle-sidebar-derecho ${sidebarDerechoOpen ? 'open' : 'closed'}`}>
        <div className="detalle-sidebar-derecho-content">
          
          <div className="detalle-sidebar-derecho-header">
            <h2>📋 {cursoActual.nombre}</h2>
            <button 
              className="detalle-sidebar-close-btn"
              onClick={() => setSidebarDerechoOpen(false)}
            >
              ✕
            </button>
          </div>

          {/* Tabs de secciones - SOLO CAMBIAN LA VISTA */}
          <div className="detalle-secciones-tabs">
            {secciones.map((seccion) => (
              <button
                key={seccion.id}
                className={`detalle-seccion-tab ${seccionActiva === seccion.id ? 'active' : ''}`}
                onClick={() => handleSeccionClick(seccion)} // 👈 Ya no abre enlace
              >
                <span className="tab-icon">{seccion.icon}</span>
                <span className="tab-label">{seccion.label}</span>
                {/* Mostrar un indicador de que tiene enlace, pero sin abrirlo */}
                {seccion.enlace && seccion.enlace.startsWith('http') && (
                  <span className="tab-badge">🔗</span>
                )}
              </button>
            ))}
          </div>

          {/* Contenido de la sección activa - AQUÍ SE MUESTRA EL ENLACE */}
          <div className="detalle-seccion-contenido">
            {seccionActivaData ? (
              <>
                <h3 className="detalle-seccion-titulo">
                  {seccionActivaData.icon} {seccionActivaData.label}
                </h3>
                
                <div className="detalle-seccion-descripcion">
                  {seccionActivaData.descripcion || '📄 Contenido del curso'}
                </div>

                
                {seccionActivaData.enlace && seccionActivaData.enlace !== '#' && (
                  <div className="detalle-seccion-enlace">
                    <a 
                      href={seccionActivaData.enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-enlace-seccion"
                    >
                       Abrir {seccionActivaData.label}
                    </a>
                  </div>
                )}

                {/* Si la sección tiene items adicionales */}
                {seccionActivaData.items && seccionActivaData.items.length > 0 && (
                  <div className="detalle-seccion-items">
                    {seccionActivaData.items.map((item, index) => (
                      <div key={index} className="detalle-seccion-item">
                        <span className="item-icon">📄</span>
                        <span className="item-nombre">{item.titulo || item}</span>
                        <span className="item-fecha">{item.fecha || '2024'}</span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="detalle-seccion-vacio">
                <span>📭 No hay contenido disponible</span>
              </div>
            )}
          </div>

          <div className="detalle-sidebar-derecho-footer">
           
          </div>
        </div>
      </div>

      {/* ===== BOTONES MÓVILES ===== */}
      <button
        onClick={() => setSidebarIzquierdoOpen(!sidebarIzquierdoOpen)}
        className="detalle-mobile-btn izquierdo"
      >
        {sidebarIzquierdoOpen ? '✕' : '📚'}
      </button>

      <button
        onClick={() => setSidebarDerechoOpen(!sidebarDerechoOpen)}
        className="detalle-mobile-btn derecho"
      >
        {sidebarDerechoOpen ? '✕' : '📋'}
      </button>
    </div>
  )
}