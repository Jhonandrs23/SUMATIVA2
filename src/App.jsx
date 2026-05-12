import { useState } from 'react'

function App() {

  const [incidencias, setIncidencias] = useState([])

  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')

  const agregarIncidencia = () => {

    if(titulo === '' || descripcion === ''){
      alert('Complete todos los campos')
      return
    }

    const nuevaIncidencia = {
      id: Date.now(),
      titulo,
      descripcion
    }

    setIncidencias([...incidencias, nuevaIncidencia])

    setTitulo('')
    setDescripcion('')
  }

  return (
    <div style={{padding:'20px'}}>

      <h1>Gestor de Incidencias</h1>

      <hr />

      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e)=>setTitulo(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Descripción"
        value={descripcion}
        onChange={(e)=>setDescripcion(e.target.value)}
      />

      <br /><br />

      <button onClick={agregarIncidencia}>
        Agregar
      </button>

      <hr />

      {
        incidencias.map((incidencia)=>(
          <div key={incidencia.id}>

            <h3>{incidencia.titulo}</h3>

            <p>{incidencia.descripcion}</p>

            <hr />

          </div>
        ))
      }

    </div>
  )
}

export default App