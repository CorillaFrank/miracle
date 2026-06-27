// src/data/Formulas/formula-3.js

export const formula13 = {
  id: 13,
  nombre: 'Fundamentos de Diseño Web',
  descripcion: 'Promedio ponderado: Trabajos 40% + Exámenes 60%',
  
  campos: [
    { id: 'p1', label: 'P1', labelLarga: 'Práctica 1', min: 0, max: 20, default: 10 },
    { id: 'p2', label: 'P2', labelLarga: 'Práctica 2', min: 0, max: 20, default: 13 },
    { id: 'p3', label: 'P3', labelLarga: 'Práctica 3', min: 0, max: 20, default: 16 },
    { id: 'p4', label: 'P4', labelLarga: 'Práctica 4', min: 0, max: 20, default: 17 },
    { id: 'mn', label: 'MN', labelLarga: 'Nota Mínima', min: 0, max: 20, default: 10 },
    { id: 'w1', label: 'W1', labelLarga: 'Trabajo 1', min: 0, max: 20, default: 11 },
    { id: 'ep', label: 'EP', labelLarga: 'Examen Parcial', min: 0, max: 20, default: 15.5 },
    { id: 'ef', label: 'EF', labelLarga: 'Examen Final', min: 0, max: 20, default: 0 }
  ],

  resultados: [
    { id: 'pp', label: 'PP', labelLarga: 'Promedio Prácticas' },
    { id: 'pe', label: 'PE', labelLarga: 'Promedio Evaluaciones' }
  ],

  
  formulas: {
    pp: '(p1 + p2 + p3 + p4 - mn) / 3',  
    pe: '(w1 + pp) / 2',
    pf: '(2 * pe + ep + ef) / 4'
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