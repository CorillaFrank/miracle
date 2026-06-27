// src/data/Formulas/formula-3.js

export const formula25 = {
  id: 25,
  nombre: 'Microeconomía',
  descripcion: 'Promedio ponderado: Trabajos 40% + Exámenes 60%',
  
  campos: [
    { id: 'p1', label: 'P1', labelLarga: 'Práctica 1', min: 0, max: 20, default: 10 },
    { id: 'p2', label: 'P2', labelLarga: 'Práctica 2', min: 0, max: 20, default: 13 },
    { id: 'p3', label: 'P3', labelLarga: 'Práctica 3', min: 0, max: 20, default: 16 },
    { id: 'p4', label: 'P4', labelLarga: 'Práctica 4', min: 0, max: 20, default: 16 },
    { id: 'ep', label: 'EP', labelLarga: 'Examen Parcial', min: 0, max: 20, default: 16 },
    { id: 'ef', label: 'EF', labelLarga: 'Examen Final', min: 0, max: 20, default: 0 }
  ],

  resultados: [
    { id: 'pe', label: 'PE', labelLarga: 'Promedio Practicas' }

  ],

  //PF= 0.3*PE +0.3*EP +0.4*EF
  formulas: {
    pe: '(p1 + p2 + p3 + p4 ) / 4', 
    pf: '(0.3 * pe + 0.3 * ep + 0.4* ef)'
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