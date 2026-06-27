// src/data/seccionesData.js

export const seccionesData = {
  cursos: {
    1: { // Matemáticas Discreta
      id: 1,
      nombre: "Matemáticas Discreta",
      secciones: [
        {
          id: 'silabo',
          icon: '📋',
          label: 'Sílabo',
          enlace: 'https://drive.google.com/drive/folders/1uVJllb0PQkIXfaWtfOK9ScDhOOyHOMJf?usp=sharing',
          descripcion: '📄 Plan de estudios 2024-1'
        },
        {
          id: 'examenes',
          icon: '📝',
          label: 'Exámenes',
          enlace: '#',
          descripcion: '📝 Evaluaciones del curso',
          items: ['Examen Parcial 1', 'Examen Parcial 2', 'Examen Final']
        },
        {
          id: 'materiales',
          icon: '📖',
          label: 'Materiales',
          enlace: '',
          descripcion: '📚 Material de estudio'
        },
        {
          id: 'videos',
          icon: '🎬',
          label: 'Videos',
          enlace: '#',
          descripcion: '🎥 Clases grabadas'
        },
        {
          id: 'documentos',
          icon: '📄',
          label: 'Documentos',
          enlace: '#',
          descripcion: '📄 Guías y proyectos'
        },
        {
          id: 'notas',
          icon: '📊',
          label: 'Notas',
          enlace: '#',
          descripcion: '📊 Calificaciones'
        }
      ]
    },
    2: { // Geometría Analítica
      id: 2,
      nombre: "Geometría Analítica",
      secciones: [
        {
          id: 'silabo',
          icon: '📋',
          label: 'Sílabo',
          enlace: 'https://drive.google.com/drive/folders/TU_ENLACE_AQUI',
          descripcion: '📄 Plan de estudios 2024-1'
        },
        // ... más secciones
      ]
    }
    // ... más cursos
  }
}

// Función para obtener las secciones de un curso específico
export const getSeccionesCurso = (cursoId) => {
  const curso = seccionesData.cursos[cursoId]
  if (!curso) return null
  return {
    nombre: curso.nombre,
    secciones: curso.secciones
  }
}

// Función para obtener una sección específica
export const getSeccionCurso = (cursoId, seccionId) => {
  const curso = seccionesData.cursos[cursoId]
  if (!curso) return null
  return curso.secciones.find(s => s.id === seccionId) || null
}