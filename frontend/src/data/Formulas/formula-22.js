// src/data/Formulas/formula-3.js

export const formula22 = {
  id: 22,
  nombre: 'Algoritmos y Estructura de Datos II',
  descripcion: 'Promedio ponderado: Trabajos 40% + Exámenes 60%',
  
  campos: [
    { id: 'l1', label: 'L1', labelLarga: 'Laboratorio 1', min: 0, max: 20, default: 16 },
    { id: 'l2', label: 'L2', labelLarga: 'Laboratorio 2', min: 0, max: 20, default: 17 },
    { id: 'l3', label: 'L3', labelLarga: 'Laboratorio 3', min: 0, max: 20, default: 17 },
    { id: 'l4', label: 'L4', labelLarga: 'Laboratorio 4', min: 0, max: 20, default: 17 },
    { id: 'p1', label: 'P1', labelLarga: 'Práctica 1', min: 0, max: 20, default: 10 },
    { id: 'p2', label: 'P2', labelLarga: 'Práctica 2', min: 0, max: 20, default: 13 },
    { id: 'w1', label: 'W1', labelLarga: 'Trabajo Final', min: 0, max: 20, default: 17 },
    { id: 'ep', label: 'EP', labelLarga: 'Examen Parcial', min: 0, max: 20, default: 15.5 },
    { id: 'ef', label: 'EF', labelLarga: 'Examen Final', min: 0, max: 20, default: 0 }
  ],

  resultados: [
    { id: 'ppr', label: 'PPR', labelLarga: 'Promedio Prácticas' },
    { id: 'pl', label: 'PL', labelLarga: 'Promedio Laboratorio' },
    { id: 'pe', label: 'PE', labelLarga: 'Promedio Evaluaciones' }
  ],

  
  formulas: {
    ppr: '(p1 + p2 ) / 2',  
    pl: '(l1 + l2 + l3 + l4) /4',
    pe: '(ppr + pl + w1)/3',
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