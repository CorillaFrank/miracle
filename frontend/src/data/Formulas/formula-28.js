// src/data/Formulas/formula-3.js

export const formula28 = {
  id: 28,
  nombre: 'Teoría y Diseño de Bases de Datos',
  descripcion: 'Promedio ponderado: Trabajos 40% + Exámenes 60%',
  
  campos: [
    { id: 'l1', label: 'L1', labelLarga: 'Laboratorio 1', min: 0, max: 20, default: 16 },
    { id: 'l2', label: 'L2', labelLarga: 'Laboratorio 2', min: 0, max: 20, default: 17 },
    { id: 'l3', label: 'L3', labelLarga: 'Laboratorio 3', min: 0, max: 20, default: 17 },
    { id: 'l4', label: 'L4', labelLarga: 'Laboratorio 4', min: 0, max: 20, default: 17 },
    { id: 'l5', label: 'L5', labelLarga: 'Laboratorio 5', min: 0, max: 20, default: 17 },
    { id: 'l6', label: 'L6', labelLarga: 'Laboratorio 6', min: 0, max: 20, default: 17 },
    { id: 'efl', label: 'EFL', labelLarga: 'Examen Final Laboratorio', min: 0, max: 20, default: 17 },
    { id: 'p1', label: 'P1', labelLarga: 'Práctica 1', min: 0, max: 20, default: 10 },
    { id: 'p2', label: 'P2', labelLarga: 'Práctica 2', min: 0, max: 20, default: 13 },
    { id: 'w1', label: 'W1', labelLarga: 'Trabajo Final', min: 0, max: 20, default: 16 },
    { id: 'ep', label: 'EP', labelLarga: 'Examen Parcial', min: 0, max: 20, default: 0 },
    { id: 'ef', label: 'EF', labelLarga: 'Examen Final', min: 0, max: 20, default: 0 }
  ],

  resultados: [
    { id: 'pl', label: 'PL', labelLarga: 'Promedio Laboratorio' },
    { id: 'pe', label: 'PE', labelLarga: 'Promedio Practicas' },
    { id: 'prr', label: 'PRR', labelLarga: 'Promedio Evaluaciones' }

  ],

//PF = (2*PE+EP+EF) / 4  
//PE = (PPR+W1+PL) /3
//PPR = (P1+P2) /2
//PL = ((Lb1+Lb2+Lb3+Lb4+Lb5+Lb6) /6+EO) /2
  formulas: {
    pe: '(p1 + p2 ) / 2', 
    pl: '((l1 + l2 + l3 + l4 + l5 + l6) /6 + efl)/2',
    prr: '(pe + w1 +pl )/3', 
    pf: '(2*prr + ep + ef) / 4'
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