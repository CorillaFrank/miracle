// src/data/Formulas/formula-3.js

export const formula27 = {
  id: 27,
  nombre: 'Gestión de Procesos',
  descripcion: 'Promedio ponderado: Trabajos 40% + Exámenes 60%',
  
  campos: [
    { id: 'l1', label: 'L1', labelLarga: 'Laboratorio 1', min: 0, max: 20, default: 10 },
    { id: 'l2', label: 'L2', labelLarga: 'Laboratorio 2', min: 0, max: 20, default: 10 },
    { id: 'l3', label: 'L3', labelLarga: 'Laboratorio 3', min: 0, max: 20, default: 10 },
    { id: 'l4', label: 'L4', labelLarga: 'Laboratorio 4', min: 0, max: 20, default: 10 },
    { id: 'p1', label: 'P1', labelLarga: 'Práctica 1', min: 0, max: 20, default: 10 },
    { id: 'p2', label: 'P2', labelLarga: 'Práctica 2', min: 0, max: 20, default: 13 },
    { id: 'p3', label: 'P3', labelLarga: 'Práctica 3', min: 0, max: 20, default: 16 },
    { id: 'p4', label: 'P4', labelLarga: 'Práctica 4', min: 0, max: 20, default: 16 },
    { id: 'nm', label: 'NM', labelLarga: 'Nota Minima', min: 0, max: 20, default: 16 },
    { id: 'w1', label: 'W1', labelLarga: 'Trabajo Final', min: 0, max: 20, default: 16 },
    { id: 'ef', label: 'EF', labelLarga: 'Examen Final', min: 0, max: 20, default: 0 },
    { id: 'ep', label: 'EP', labelLarga: 'Examen Parcial', min: 0, max: 20, default: 0 }
  ],

  resultados: [
    { id: 'pe', label: 'PE', labelLarga: 'Promedio Practicas' },
    { id: 'pl', label: 'PL', labelLarga: 'Promedio Laboratorio' },
    { id: 'prr', label: 'PRR', labelLarga: 'Promedio Evaluaciones' }

  ],
//PF = (2*PE+EP+EF)/4
//PE = ((P1+P2+P3+P4-MN)/3+W1+PL)/3
//PL = (Lb1+Lb2+Lb3+Lb4)/4

  
  formulas: {
    pe: '(p1 + p2 + p3 + p4 - nm) / 3', 
    pl: '(l1 + l2 + l3 + l4)/4',
    prr: '(pe + w1 + pl)/3', 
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