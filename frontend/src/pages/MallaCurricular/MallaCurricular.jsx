import React from 'react'
import { useNavigate } from 'react-router-dom'
import { mallaCurricular } from '../../data/mallaCurricular'
import './MallaCurricular.css'

export default function MallaCurricular() {
  const navigate = useNavigate()

  return (
    <div className="malla-container">
      <h1 className="malla-titulo">PLAN DE ESTUDIOS - INGENIERÍA DE COMPUTACIÓN Y SISTEMAS</h1>

      <div className="malla-grid-principal">  
        {mallaCurricular.map((ciclo) => (
          <div key={ciclo.ciclo} className="malla-ciclo">
            <h2 className="malla-ciclo-titulo">{ciclo.nombre}</h2>
            
            <div className="malla-cursos-grid">
              {ciclo.cursos.map((curso) => (
                <div
                  key={curso.id}
                  onClick={() => navigate(`/curso/${curso.id}`)}
                  className="malla-curso-card"
                >
                  {/* ===== IMAGEN DEL PROFESOR ===== */}
                  {curso.imagen && (  // ← Solo muestra si existe imagen
                    <div className="malla-curso-imagen-container">
                      <img 
                        src={curso.imagen} 
                        alt={curso.profesor}
                        className="malla-curso-imagen"
                      />
                    </div>
                  )}

                  {/* ===== INFORMACIÓN DEL CURSO ===== */}
                  <div className="malla-curso-info-container">
                    <h3 className="malla-curso-nombre">{curso.nombre}</h3>
                    <p className="malla-curso-info">📚 {curso.creditos} Créditos</p>
                    <p className="malla-curso-info">👨‍🏫 {curso.profesor}</p>
                    <div className="malla-curso-ver">Ver detalle →</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}