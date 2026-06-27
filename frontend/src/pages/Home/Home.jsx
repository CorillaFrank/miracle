// pages/Home/Home.jsx

import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { homeData } from '../../data/homeData'
import './Home.css'

export default function Home() {
  const [comentarios, setComentarios] = useState([])
  const [nuevoComentario, setNuevoComentario] = useState('')
  const [nombreUsuario, setNombreUsuario] = useState('')
  const [calificacion, setCalificacion] = useState(0)
  const [calificacionHover, setCalificacionHover] = useState(0)
  const [visitas, setVisitas] = useState(0)
  const [calificacionPromedio, setCalificacionPromedio] = useState(0)
  const [totalCalificaciones, setTotalCalificaciones] = useState(0)

  // 👈 REFERENCIA PARA EVITAR DOBLE CONTEO
  const contadorInicializado = useRef(false)

  // Cargar datos al inicio
  useEffect(() => {
    // 👈 CONTROLAR DOBLE CONTEO
    if (contadorInicializado.current) return
    contadorInicializado.current = true

    // ---- CONTADOR DE VISITAS ----
    const sesionContada = sessionStorage.getItem('visitaContada')
    
    if (!sesionContada) {
      sessionStorage.setItem('visitaContada', 'true')
      
      const visitasGuardadas = localStorage.getItem('visitasPagina')
      if (visitasGuardadas) {
        const nuevasVisitas = parseInt(visitasGuardadas) + 1
        setVisitas(nuevasVisitas)
        localStorage.setItem('visitasPagina', nuevasVisitas.toString())
      } else {
        setVisitas(1)
        localStorage.setItem('visitasPagina', '1')
      }
    } else {
      const visitasGuardadas = localStorage.getItem('visitasPagina')
      if (visitasGuardadas) {
        setVisitas(parseInt(visitasGuardadas))
      }
    }

    // ---- CARGAR COMENTARIOS ----
    const comentariosGuardados = localStorage.getItem('comentariosPagina')
    if (comentariosGuardados) {
      try {
        const parsed = JSON.parse(comentariosGuardados)
        setComentarios(Array.isArray(parsed) ? parsed : [])
      } catch (e) {
        setComentarios([])
      }
    } else {
      setComentarios([]) // 👈 INICIALIZAR COMO ARRAY VACÍO
    }

    // ---- CARGAR CALIFICACIONES ----
    const calificacionesGuardadas = localStorage.getItem('calificacionPagina')
    if (calificacionesGuardadas) {
      try {
        const data = JSON.parse(calificacionesGuardadas)
        setCalificacionPromedio(data.promedio || 0)
        setTotalCalificaciones(data.total || 0)
      } catch (e) {
        setCalificacionPromedio(0)
        setTotalCalificaciones(0)
      }
    }

    // Limpiar sessionStorage al cerrar
    const handleBeforeUnload = () => {
      sessionStorage.removeItem('visitaContada')
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [])

  // 👈 GUARDAR COMENTARIOS SIEMPRE (incluso si está vacío)
  useEffect(() => {
    // Guardar comentarios en localStorage
    localStorage.setItem('comentariosPagina', JSON.stringify(comentarios))
  }, [comentarios])

  // Agregar comentario
  const agregarComentario = () => {
    if (nuevoComentario.trim() === '' || nombreUsuario.trim() === '') {
      alert('Por favor, ingresa tu nombre y un comentario')
      return
    }

    const nuevo = {
      id: Date.now(),
      usuario: nombreUsuario,
      comentario: nuevoComentario,
      fecha: new Date().toLocaleDateString('es-PE'),
      hora: new Date().toLocaleTimeString('es-PE'),
      calificacion: calificacion
    }

    // 👈 ACTUALIZAR COMENTARIOS
    const nuevosComentarios = [nuevo, ...comentarios]
    setComentarios(nuevosComentarios)
    setNuevoComentario('')
    setNombreUsuario('')
    setCalificacion(0)

    // Actualizar calificación promedio
    if (calificacion > 0) {
      const todasCalificaciones = nuevosComentarios.filter(c => c.calificacion > 0)
      const total = todasCalificaciones.length
      const suma = todasCalificaciones.reduce((acc, c) => acc + c.calificacion, 0)
      const promedio = total > 0 ? Math.round((suma / total) * 10) / 10 : 0
      
      setCalificacionPromedio(promedio)
      setTotalCalificaciones(total)
      localStorage.setItem('calificacionPagina', JSON.stringify({ promedio, total }))
    }
  }

  // Eliminar comentario
  const eliminarComentario = (id) => {
    const nuevosComentarios = comentarios.filter(c => c.id !== id)
    setComentarios(nuevosComentarios)
    // 👈 SE GUARDA AUTOMÁTICAMENTE POR EL useEffect
  }

  // Renderizar estrellas
  const renderEstrellas = (puntuacion, interactivo = false) => {
    return (
      <div className="estrellas-container">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`estrella ${star <= (interactivo ? calificacionHover || calificacion : puntuacion) ? 'activa' : ''}`}
            onMouseEnter={() => interactivo && setCalificacionHover(star)}
            onMouseLeave={() => interactivo && setCalificacionHover(0)}
            onClick={() => interactivo && setCalificacion(star)}
          >
            ★
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="home-container">
      
      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-titulo">
            {homeData.hero.titulo}
            <span className="hero-badge">🎓 Acreditado</span>
          </h1>
          <p className="hero-subtitulo">{homeData.hero.subtitulo}</p>
          <p className="hero-descripcion">{homeData.hero.descripcion}</p>
          
          <div className="hero-buttons">
            <Link to="/malla" className="btn-hero-primary">
              📚 Ver Plan de Estudios
            </Link>
            <Link to="/cursos" className="btn-hero-secondary">
              🔍 Explorar Cursos
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">{homeData.hero.stats.estudiantes}+</span>
            <span className="stat-label">Estudiantes</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{homeData.hero.stats.docentes}+</span>
            <span className="stat-label">Docentes</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{homeData.hero.stats.egresados}+</span>
            <span className="stat-label">Egresados</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{homeData.hero.stats.años}</span>
            <span className="stat-label">Años de Trayectoria</span>
          </div>
        </div>
      </section>

      {/* ===== PLAN DE ESTUDIOS ===== */}
      <section className="plan-estudios-section">
        <h2 className="section-titulo">
          📚 {homeData.malla.titulo}
        </h2>
        
        <div className="ciclos-grid">
          {homeData.malla.ciclos.map((ciclo) => (
            <div key={ciclo.id} className="ciclo-card">
              <h3 className="ciclo-titulo">⚡ {ciclo.nombre}</h3>
              <div className="ciclo-cursos">
                {ciclo.cursos.map((curso, index) => (
                  <div key={index} className="curso-item">
                    <div className="curso-info">
                      <span className="curso-nombre">{curso.nombre}</span>
                      <span className="curso-creditos">{curso.creditos} Créditos</span>
                    </div>
                    <span className="curso-profesor">{curso.profesor}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CALIFICACIÓN Y ESTADÍSTICAS ===== */}
      <section className="estadisticas-section">
        <div className="estadisticas-grid">
          <div className="estadistica-card">
            <h4>👁️ Visitas</h4>
            <span className="estadistica-numero">{visitas.toLocaleString()}</span>
            <span className="estadistica-label">Visitas totales</span>
          </div>
          <div className="estadistica-card">
            <h4>⭐ Calificación</h4>
            <div className="calificacion-promedio">
              <span className="calificacion-numero">{calificacionPromedio || 0}</span>
              <div className="calificacion-estrellas">
                {renderEstrellas(Math.round(calificacionPromedio || 0))}
              </div>
              <span className="calificacion-total">{totalCalificaciones || 0} calificaciones</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CHAT DE COMENTARIOS ===== */}
      <section className="comentarios-section">
        <h2 className="section-titulo">💬 Comentarios y Opiniones</h2>
        
        {/* Formulario de comentario */}
        <div className="comentario-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Tu nombre..."
              value={nombreUsuario}
              onChange={(e) => setNombreUsuario(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <div className="calificacion-input">
              <span>Tu calificación:</span>
              {renderEstrellas(0, true)}
            </div>
          </div>
          <div className="form-group">
            <textarea
              placeholder="Escribe tu comentario sobre la página..."
              value={nuevoComentario}
              onChange={(e) => setNuevoComentario(e.target.value)}
              className="form-textarea"
              rows="3"
            />
          </div>
          <button onClick={agregarComentario} className="btn-comentar">
            📤 Publicar Comentario
          </button>
        </div>

        {/* Lista de comentarios */}
        <div className="comentarios-lista">
          {comentarios.length === 0 ? (
            <div className="no-comentarios">
              <span>💭</span>
              <p>No hay comentarios aún. ¡Sé el primero en opinar!</p>
            </div>
          ) : (
            comentarios.map((c) => (
              <div key={c.id} className="comentario-item">
                <div className="comentario-header">
                  <span className="comentario-usuario">👤 {c.usuario}</span>
                  <span className="comentario-fecha">{c.fecha} - {c.hora}</span>
                  {c.calificacion > 0 && (
                    <span className="comentario-calificacion">
                      {renderEstrellas(c.calificacion)}
                    </span>
                  )}
                  <button 
                    onClick={() => eliminarComentario(c.id)}
                    className="btn-eliminar"
                  >
                    ✕
                  </button>
                </div>
                <p className="comentario-texto">{c.comentario}</p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="home-footer">
        <p>⚡ Ingeniería de Computación y Sistemas - {new Date().getFullYear()}</p>
        <p className="footer-sub">Formando profesionales líderes en tecnología</p>
      </footer>
    </div>
  )
}