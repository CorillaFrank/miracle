// src/data/formulas/formula-2.js

export const formula36 = {
  id: 36,
  nombre: 'Teoría General de Sistemas',
  descripcion: 'Promedio simple de 4 notas',
  
  // Configuración de la interfaz
   campos: [
    { id: 'p1', label: 'P1', labelLarga: 'Práctica 1', min: 0, max: 20, default: 10 },
    { id: 'p2', label: 'P2', labelLarga: 'Práctica 2', min: 0, max: 20, default: 13 },
    { id: 'p3', label: 'P3', labelLarga: 'Práctica 3', min: 0, max: 20, default: 16 },
    { id: 'p4', label: 'P4', labelLarga: 'Práctica 4', min: 0, max: 20, default: 16 },
    { id: 'nm', label: 'NM', labelLarga: 'Nota Minima', min: 0, max: 20, default: 16 },
    { id: 'w1', label: 'W1', labelLarga: 'Trabajo Final', min: 0, max: 20, default: 16 },
    { id: 'ep', label: 'EP', labelLarga: 'Examen Parcial', min: 0, max: 20, default: 0 },
    { id: 'ef', label: 'EF', labelLarga: 'Examen Final', min: 0, max: 20, default: 0 }
  ],

  resultados: [
    { id: 'pe', label: 'PE', labelLarga: 'Promedio Practicas' },
    { id: 'prr', label: 'PRR', labelLarga: 'Promedio Evaluaciones' }

  ],

  
  formulas: {
    pe: '(p1 + p2 + p3 + p4  -nm) / 3', 
    prr: '(pe  + w1 )/2', 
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
      subtitulo: '★ Excelente trabajo! ★'
    },
    desaprobado: {
      titulo: '⛩️A SEGUIR ESTUDIANDO⛩️',
      subtitulo: 'La próxima será mejor'
    }
  }
}