// src/components/CalculadoraCyberpunk/CalculadoraCyberpunk.jsx

import React, { useState, useEffect, useRef } from 'react'
import { getFormula } from '../../data/Formulas'
import './CalculadoraCyberpunk.css'

// Importar GIFs (opcional - también se puede usar ruta directa)
import gifAprobado from './gifs/13.gif'
import gifDesaprobado from './gifs/12.gif'

export default function CalculadoraCyberpunk({ cursoId }) {
  const [values, setValues] = useState({})
  const [resultados, setResultados] = useState({})
  const [pf, setPf] = useState(null)
  const [estado, setEstado] = useState(null)
  const [showMensaje, setShowMensaje] = useState(false)
  const [mensajeData, setMensajeData] = useState({})
  const [gifActual, setGifActual] = useState('')
  const [confetti, setConfetti] = useState([])
  
  const mensajeTimeout = useRef(null)
  const formula = getFormula(Number(cursoId))

  if (!formula) {
    return (
      <div className="cyber-error">
        ⚠️ No se encontró fórmula para el curso ID: {cursoId}
      </div>
    )
  }

  // Inicializar valores
  useEffect(() => {
    const initialValues = {}
    formula.campos.forEach(campo => {
      initialValues[campo.id] = campo.default ?? ''
    })
    setValues(initialValues)
    setResultados({})
    setPf(null)
    setEstado(null)
  },  [cursoId])

  // Manejar cambio de input
  const handleChange = (id, valor) => {
    const num = valor === '' ? '' : Math.min(formula.campos.find(c => c.id === id)?.max || 20, 
                                             Math.max(formula.campos.find(c => c.id === id)?.min || 0, 
                                                     Number(valor)))
    setValues({ ...values, [id]: num })
  }

  // Evaluar fórmula de forma segura
  const evaluarFormula = (formulaStr, vars) => {
    let expresion = formulaStr
    const keys = Object.keys(vars)
    
    keys.forEach(key => {
      const valor = vars[key]
      if (valor !== '' && !isNaN(valor)) {
        expresion = expresion.replace(new RegExp(`\\b${key}\\b`, 'g'), `(${valor})`)
      }
    })

    try {
      const resultado = Function(`"use strict"; return (${expresion})`)()
      return Math.round(resultado * 100) / 100
    } catch (e) {
      return null
    }
  }

  // Calcular todo
  const calcular = () => {
    // Verificar que todos los campos tengan valor
    const todosLlenos = formula.campos.every(campo => {
      const val = values[campo.id]
      return val !== '' && !isNaN(val) && val >= campo.min && val <= campo.max
    })

    if (!todosLlenos) {
      alert('⚠️ Completa todas las notas correctamente (0-20)')
      return
    }

    // Calcular resultados intermedios
    const nuevosResultados = {}
    const vars = { ...values }

    formula.resultados.forEach(res => {
      if (formula.formulas[res.id]) {
        const resultado = evaluarFormula(formula.formulas[res.id], vars)
        if (resultado !== null) {
          nuevosResultados[res.id] = resultado
          vars[res.id] = resultado
        }
      }
    })

    setResultados(nuevosResultados)

    // Calcular promedio final
    if (formula.formulas.pf) {
      const pfResultado = evaluarFormula(formula.formulas.pf, vars)
      if (pfResultado !== null) {
        setPf(pfResultado)
        const aprobado = pfResultado >= formula.umbralAprobacion
        setEstado({
          aprobado,
          texto: aprobado ? '✅ APROBADO' : '❌ DESAPROBADO',
          clase: aprobado ? 'estado-aprobado' : 'estado-desaprobado'
        })
        mostrarMensaje(aprobado, pfResultado)
      }
    }
  }

  // Mostrar mensaje flotante
  const mostrarMensaje = (aprobado, nota) => {
    if (mensajeTimeout.current) {
      clearTimeout(mensajeTimeout.current)
    }

    const data = aprobado ? formula.mensajes.aprobado : formula.mensajes.desaprobado
    const gif = aprobado ? gifAprobado : gifDesaprobado

    setGifActual(gif)
    setMensajeData({
      ...data,
      nota: nota.toFixed(2)
    })
    setShowMensaje(true)

    // Crear confetti si es aprobado
    if (aprobado) {
      generarConfetti()
    }

    mensajeTimeout.current = setTimeout(() => {
      setShowMensaje(false)
      limpiarConfetti()
    }, 5000)
  }

  // Generar confetti
  const generarConfetti = () => {
    const colores = ['#ff0040', '#00ffcc', '#ffffff', '#ff6600', '#ffcc00', '#ff00ff', '#00ff66']
    const nuevosConfetti = []
    for (let i = 0; i < 60; i++) {
      nuevosConfetti.push({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 8 + 4,
        color: colores[Math.floor(Math.random() * colores.length)],
        duracion: Math.random() * 2 + 1.5,
        delay: Math.random() * 1.5,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px'
      })
    }
    setConfetti(nuevosConfetti)
  }

  const limpiarConfetti = () => {
    setConfetti([])
  }

  // Limpiar todo
  const limpiar = () => {
    const cleanValues = {}
    formula.campos.forEach(campo => {
      cleanValues[campo.id] = ''
    })
    setValues(cleanValues)
    setResultados({})
    setPf(null)
    setEstado(null)
    setShowMensaje(false)
    limpiarConfetti()
    if (mensajeTimeout.current) {
      clearTimeout(mensajeTimeout.current)
    }
  }

  // Cargar ejemplo
  const cargarEjemplo = () => {
    const exampleValues = {}
    formula.campos.forEach(campo => {
      exampleValues[campo.id] = campo.default ?? 0
    })
    setValues(exampleValues)
    // Calcular automáticamente después de un pequeño delay
    setTimeout(calcular, 100)
  }

  return (
    <div className="cyber-container">
      {/* CONFETTI */}
      {confetti.length > 0 && (
        <div className="confetti-container">
          {confetti.map(c => (
            <div
              key={c.id}
              className="confetti"
              style={{
                left: c.left + '%',
                width: c.size + 'px',
                height: c.size + 'px',
                background: c.color,
                animationDuration: c.duracion + 's',
                animationDelay: c.delay + 's',
                borderRadius: c.borderRadius
              }}
            />
          ))}
        </div>
      )}

      {/* MENSAJE FLOTANTE */}
      {showMensaje && (
        <div className={`mensaje-flotante show ${estado?.aprobado ? 'mensaje-aprobado' : 'mensaje-desaprobado'}`}>
          <div className={`gif-container ${estado?.aprobado ? 'aprobado' : 'desaprobado'}`}>
            <img src={gifActual} alt="GIF" />
          </div>
          <span className="titulo">{mensajeData.titulo}</span>
          <span className="sub">{mensajeData.subtitulo}</span>
          <span className="nota-mensaje">Nota: {mensajeData.nota}</span>
        </div>
      )}

      {/* HEADER */}
      <div className="cyber-header">
        <h1>⬡ {formula.nombre}</h1>
        <span className="subtitle">// {formula.descripcion}</span>
      </div>

      {/* MAIN GRID */}
      <div className="cyber-grid">
        {/* CAMPOS DE ENTRADA */}
        <div className="cyber-seccion">
          <h3>📝 EVALUACIONES <span className="badge">{formula.campos.length}</span></h3>
          {formula.campos.map((campo) => (
            <div key={campo.id} className="cyber-campo">
              <label>{campo.label}</label>
              <input
                type="number"
                min={campo.min}
                max={campo.max}
                step="0.5"
                value={values[campo.id] ?? ''}
                onChange={(e) => handleChange(campo.id, e.target.value)}
                placeholder={`${campo.min}-${campo.max}`}
              />
              <span className="hint">{campo.labelLarga}</span>
            </div>
          ))}
        </div>

        {/* RESULTADOS INTERMEDIOS */}
        {formula.resultados.length > 0 && (
          <div className="cyber-seccion">
            <h3>📊 RESULTADOS <span className="badge">{formula.resultados.length}</span></h3>
            {formula.resultados.map((res) => (
              <div key={res.id} className="cyber-campo">
                <label>{res.label}</label>
                <input
                  type="text"
                  value={resultados[res.id] !== undefined ? resultados[res.id].toFixed(2) : ''}
                  readOnly
                  className="resultado-input"
                />
                <span className="hint">{res.labelLarga}</span>
              </div>
            ))}
          </div>
        )}

        {/* FINAL */}
        <div className="cyber-seccion">
          <h3>🎯 PROMEDIO FINAL</h3>
          <div className="cyber-campo">
            <label>PF</label>
            <input
              type="text"
              value={pf !== null ? pf.toFixed(2) : ''}
              readOnly
              className="resultado-input pf-input"
              style={{ color: pf !== null && pf >= formula.umbralAprobacion ? '#00ffcc' : '#ff0040' }}
            />
            <span className="hint">Nota Final</span>
          </div>
        </div>
      </div>

      {/* BOTONES */}
      <div className="cyber-botones">
        <button className="btn btn-primary" onClick={calcular}>⟳ CALCULAR</button>
        <button className="btn btn-success" onClick={cargarEjemplo}>⬡ EJEMPLO</button>
        <button className="btn btn-danger" onClick={limpiar}>✕ LIMPIAR</button>
      </div>

      {/* ESTADO FINAL */}
      {estado && (
        <div className={`cyber-resultado ${estado.clase}`}>
          <span className="label-final">▸ RESULTADO</span>
          <span className="nota">{pf?.toFixed(2)}</span>
          <span className="estado">{estado.texto}</span>
        </div>
      )}

      <div className="cyber-footer">⚡ CYBERPROM v2.0 // {formula.nombre}</div>
    </div>
  )
}