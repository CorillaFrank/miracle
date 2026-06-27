// src/data/Formulas/formula-3.js

export const formula24 = {
  id: 24,
  nombre: 'Estadística y Probabilidades II',
  descripcion: 'Promedio ponderado: Trabajos 40% + Exámenes 60%',
  
  campos: [
    { id: 'p1', label: 'P1', labelLarga: 'Práctica 1', min: 0, max: 20, default: 10 },
    { id: 'p2', label: 'P2', labelLarga: 'Práctica 2', min: 0, max: 20, default: 13 },
    { id: 'p3', label: 'P3', labelLarga: 'Práctica 3', min: 0, max: 20, default: 16 },
    { id: 'p4', label: 'P4', labelLarga: 'Práctica 4', min: 0, max: 20, default: 16 },
    { id: 'p4', label: 'P4', labelLarga: 'Práctica 4', min: 0, max: 20, default: 16 },
    { id: 'nm', label: 'NM', labelLarga: 'Nota Minima', min: 0, max: 20, default: 16 },
    { id: 'w1', label: 'W1', labelLarga: 'Trabajo Final', min: 0, max: 20, default: 16 },
    { id: 'ef', label: 'EF', labelLarga: 'Examen Final', min: 0, max: 20, default: 0 }
  ],

  resultados: [
    { id: 'pe', label: 'PE', labelLarga: 'Promedio Practicas' },
    { id: 'prr', label: 'PRR', labelLarga: 'Promedio Evaluaciones' }

  ],

  
  formulas: {
    pe: '(p1 + p2 + p3 + p4 + p4 -nm) / 4', 
    prr: '(4 * pe  + w1 )/5', 
    pf: '(2*prr  + ef) / 3'
  },

  umbralAprobacion: 10.5,

  gifs: {
    aprobado: '/src/components/CalculadoraCyberpunk/gifs/13.gif',
    desaprobado: '/src/components/CalculadoraCyberpunk/gifs/12.gif'
  },

  mensajes: {
    aprobado: {
      titulo: '⛩️¡FELICITACIONES!⛩️',
      subtitulo: '★ Excelente en Filosofía! ★'
    },
    desaprobado: {
      titulo: '⛩️A SEGUIR ESTUDIANDO⛩️',
      subtitulo: 'La reflexión filosófica requiere práctica'
    }
  }
}